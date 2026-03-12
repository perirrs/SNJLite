const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../db');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();

// POST /api/applications/jobs/:jobId - candidate applies to a job
router.post(
  '/jobs/:jobId',
  authenticate,
  requireRole('candidate'),
  [body('cover_letter').optional().trim()],
  async (req, res) => {
    try {
      const { cover_letter, cv_url } = req.body;
      const { jobId } = req.params;

      const job = await db.query(`SELECT id, status FROM jobs WHERE id = $1`, [jobId]);
      if (!job.rows[0]) return res.status(404).json({ error: 'Job not found' });
      if (job.rows[0].status !== 'active') return res.status(400).json({ error: 'Job is no longer accepting applications' });

      const existing = await db.query(
        'SELECT id FROM applications WHERE job_id = $1 AND candidate_id = $2',
        [jobId, req.user.id]
      );
      if (existing.rows.length > 0) return res.status(409).json({ error: 'You have already applied to this job' });

      // Use profile CV URL if not provided
      let finalCvUrl = cv_url;
      if (!finalCvUrl) {
        const profile = await db.query('SELECT cv_url FROM profiles WHERE user_id = $1', [req.user.id]);
        finalCvUrl = profile.rows[0]?.cv_url || null;
      }

      const result = await db.query(
        `INSERT INTO applications (job_id, candidate_id, cover_letter, cv_url)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [jobId, req.user.id, cover_letter || null, finalCvUrl]
      );

      res.status(201).json({ application: result.rows[0] });
    } catch (err) {
      console.error('Apply error:', err);
      res.status(500).json({ error: 'Application failed' });
    }
  }
);

// GET /api/applications/mine - candidate's own applications
router.get('/mine', authenticate, requireRole('candidate'), async (req, res) => {
  try {
    const result = await db.query(
      `SELECT a.*, j.title as job_title, j.job_type, j.location, j.is_remote,
        j.salary_min, j.salary_max, j.salary_currency, j.modules, j.experience_level,
        u.name as employer_name, u.company_name
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       JOIN users u ON j.employer_id = u.id
       WHERE a.candidate_id = $1
       ORDER BY a.created_at DESC`,
      [req.user.id]
    );
    res.json({ applications: result.rows });
  } catch (err) {
    console.error('Get my applications error:', err);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// GET /api/applications/jobs/:jobId - employer views applicants for a job
router.get('/jobs/:jobId', authenticate, requireRole('employer'), async (req, res) => {
  try {
    // Verify employer owns this job
    const job = await db.query('SELECT * FROM jobs WHERE id = $1 AND employer_id = $2', [req.params.jobId, req.user.id]);
    if (!job.rows[0]) return res.status(404).json({ error: 'Job not found' });

    const result = await db.query(
      `SELECT a.*, u.name as candidate_name, u.email as candidate_email,
        p.headline, p.location as candidate_location, p.skills, p.certifications,
        p.modules_experienced, p.years_of_experience, p.linkedin_url, p.cv_url as profile_cv_url,
        p.availability
       FROM applications a
       JOIN users u ON a.candidate_id = u.id
       LEFT JOIN profiles p ON u.id = p.user_id
       WHERE a.job_id = $1
       ORDER BY a.created_at DESC`,
      [req.params.jobId]
    );

    // Mark as viewed if status is 'applied'
    await db.query(
      `UPDATE applications SET status = 'viewed', updated_at = NOW()
       WHERE job_id = $1 AND status = 'applied'`,
      [req.params.jobId]
    );

    res.json({ applications: result.rows, job: job.rows[0] });
  } catch (err) {
    console.error('Get job applications error:', err);
    res.status(500).json({ error: 'Failed to fetch applicants' });
  }
});

// PUT /api/applications/:id/status - employer updates application status
router.put('/:id/status', authenticate, requireRole('employer'), async (req, res) => {
  const validStatuses = ['viewed', 'shortlisted', 'interview', 'offer', 'rejected'];
  const { status, employer_notes } = req.body;

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  try {
    const result = await db.query(
      `UPDATE applications a SET status = $1, employer_notes = COALESCE($2, a.employer_notes), updated_at = NOW()
       FROM jobs j WHERE a.id = $3 AND a.job_id = j.id AND j.employer_id = $4
       RETURNING a.*`,
      [status, employer_notes || null, req.params.id, req.user.id]
    );

    if (!result.rows[0]) return res.status(404).json({ error: 'Application not found' });
    res.json({ application: result.rows[0] });
  } catch (err) {
    console.error('Update application status error:', err);
    res.status(500).json({ error: 'Failed to update status' });
  }
});

// PUT /api/applications/:id/withdraw - candidate withdraws application
router.put('/:id/withdraw', authenticate, requireRole('candidate'), async (req, res) => {
  try {
    const result = await db.query(
      `UPDATE applications SET status = 'withdrawn', updated_at = NOW()
       WHERE id = $1 AND candidate_id = $2
       RETURNING *`,
      [req.params.id, req.user.id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'Application not found' });
    res.json({ application: result.rows[0] });
  } catch (err) {
    console.error('Withdraw application error:', err);
    res.status(500).json({ error: 'Failed to withdraw application' });
  }
});

module.exports = router;
