const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../db');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/jobs/employer/mine  ← MUST be before /:id to avoid param conflict
router.get('/employer/mine', authenticate, requireRole('employer'), async (req, res) => {
  try {
    const result = await db.query(
      `SELECT j.*,
        (SELECT COUNT(*) FROM applications a WHERE a.job_id = j.id)::int as application_count,
        (SELECT COUNT(*) FROM applications a WHERE a.job_id = j.id AND a.status = 'applied')::int as new_applications
       FROM jobs j WHERE j.employer_id = $1 ORDER BY j.created_at DESC`,
      [req.user.id]
    );
    res.json({ jobs: result.rows });
  } catch (err) {
    console.error('Get employer jobs error:', err);
    res.status(500).json({ error: 'Failed to fetch your jobs' });
  }
});

// GET /api/jobs - public job listings with filters
router.get('/', async (req, res) => {
  const { search, module, job_type, experience_level, location, remote, page = 1, limit = 20 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  let conditions = [`j.status = 'active'`];
  let params = [];
  let idx = 1;

  if (search) {
    conditions.push(`(j.title ILIKE $${idx} OR j.description ILIKE $${idx})`);
    params.push(`%${search}%`);
    idx++;
  }
  if (module) {
    conditions.push(`$${idx} = ANY(j.modules)`);
    params.push(module);
    idx++;
  }
  if (job_type) {
    conditions.push(`j.job_type = $${idx}`);
    params.push(job_type);
    idx++;
  }
  if (experience_level) {
    conditions.push(`j.experience_level = $${idx}`);
    params.push(experience_level);
    idx++;
  }
  if (location) {
    conditions.push(`j.location ILIKE $${idx}`);
    params.push(`%${location}%`);
    idx++;
  }
  if (remote === 'true') {
    conditions.push(`j.is_remote = true`);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  try {
    const countResult = await db.query(
      `SELECT COUNT(*) FROM jobs j ${where}`,
      params
    );
    const total = parseInt(countResult.rows[0].count);

    const result = await db.query(
      `SELECT j.*, u.name as employer_name, u.company_name,
        (SELECT COUNT(*) FROM applications a WHERE a.job_id = j.id)::int as application_count
       FROM jobs j
       JOIN users u ON j.employer_id = u.id
       ${where}
       ORDER BY j.created_at DESC
       LIMIT $${idx} OFFSET $${idx + 1}`,
      [...params, parseInt(limit), offset]
    );

    res.json({
      jobs: result.rows,
      pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) },
    });
  } catch (err) {
    console.error('Get jobs error:', err);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// GET /api/jobs/:id - single job detail
router.get('/:id', async (req, res) => {
  try {
    const result = await db.query(
      `SELECT j.*, u.name as employer_name, u.company_name,
        (SELECT COUNT(*) FROM applications a WHERE a.job_id = j.id)::int as application_count
       FROM jobs j JOIN users u ON j.employer_id = u.id
       WHERE j.id = $1`,
      [req.params.id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'Job not found' });

    await db.query('UPDATE jobs SET views = views + 1 WHERE id = $1', [req.params.id]);

    res.json({ job: result.rows[0] });
  } catch (err) {
    console.error('Get job error:', err);
    res.status(500).json({ error: 'Failed to fetch job' });
  }
});

// POST /api/jobs - create job (employer only)
router.post(
  '/',
  authenticate,
  requireRole('employer'),
  [
    body('title').trim().notEmpty().withMessage('Job title is required'),
    body('description').trim().isLength({ min: 50 }).withMessage('Description must be at least 50 characters'),
    body('job_type').isIn(['full-time', 'contract', 'part-time', 'freelance']),
    body('location').trim().notEmpty(),
    body('experience_level').isIn(['junior', 'mid', 'senior', 'lead', 'architect']),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const {
      title, description, job_type, location, is_remote,
      salary_min, salary_max, salary_currency,
      experience_level, modules, certifications_required,
    } = req.body;

    try {
      const result = await db.query(
        `INSERT INTO jobs (employer_id, title, description, job_type, location, is_remote,
          salary_min, salary_max, salary_currency, experience_level, modules, certifications_required)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
         RETURNING *`,
        [
          req.user.id, title, description, job_type, location, is_remote || false,
          salary_min || null, salary_max || null, salary_currency || 'GBP',
          experience_level, modules || [], certifications_required || [],
        ]
      );
      res.status(201).json({ job: result.rows[0] });
    } catch (err) {
      console.error('Create job error:', err);
      res.status(500).json({ error: 'Failed to create job' });
    }
  }
);

// PUT /api/jobs/:id - update job (employer, owner only)
router.put('/:id', authenticate, requireRole('employer'), async (req, res) => {
  try {
    const existing = await db.query('SELECT * FROM jobs WHERE id = $1 AND employer_id = $2', [req.params.id, req.user.id]);
    if (!existing.rows[0]) return res.status(404).json({ error: 'Job not found' });

    const {
      title, description, job_type, location, is_remote,
      salary_min, salary_max, salary_currency, experience_level,
      modules, certifications_required, status,
    } = req.body;

    const result = await db.query(
      `UPDATE jobs SET title=$1, description=$2, job_type=$3, location=$4, is_remote=$5,
        salary_min=$6, salary_max=$7, salary_currency=$8, experience_level=$9,
        modules=$10, certifications_required=$11, status=$12, updated_at=NOW()
       WHERE id=$13 AND employer_id=$14 RETURNING *`,
      [
        title, description, job_type, location, is_remote,
        salary_min || null, salary_max || null, salary_currency || 'GBP', experience_level,
        modules || [], certifications_required || [], status || 'active',
        req.params.id, req.user.id,
      ]
    );
    res.json({ job: result.rows[0] });
  } catch (err) {
    console.error('Update job error:', err);
    res.status(500).json({ error: 'Failed to update job' });
  }
});

// DELETE /api/jobs/:id
router.delete('/:id', authenticate, requireRole('employer'), async (req, res) => {
  try {
    const result = await db.query(
      'DELETE FROM jobs WHERE id = $1 AND employer_id = $2 RETURNING id',
      [req.params.id, req.user.id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'Job not found' });
    res.json({ message: 'Job deleted' });
  } catch (err) {
    console.error('Delete job error:', err);
    res.status(500).json({ error: 'Failed to delete job' });
  }
});

module.exports = router;
