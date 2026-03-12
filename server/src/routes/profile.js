const express = require('express');
const db = require('../db');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/profile - get current user's profile (candidate)
router.get('/', authenticate, requireRole('candidate'), async (req, res) => {
  try {
    const result = await db.query(
      `SELECT p.*, u.name, u.email FROM profiles p
       JOIN users u ON p.user_id = u.id
       WHERE p.user_id = $1`,
      [req.user.id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'Profile not found' });
    res.json({ profile: result.rows[0] });
  } catch (err) {
    console.error('Get profile error:', err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// PUT /api/profile - update candidate profile
router.put('/', authenticate, requireRole('candidate'), async (req, res) => {
  const {
    headline, summary, phone, location, linkedin_url, cv_url,
    skills, certifications, modules_experienced, years_of_experience,
    availability,
  } = req.body;

  try {
    const result = await db.query(
      `UPDATE profiles SET
        headline = $1, summary = $2, phone = $3, location = $4,
        linkedin_url = $5, cv_url = $6, skills = $7, certifications = $8,
        modules_experienced = $9, years_of_experience = $10, availability = $11,
        updated_at = NOW()
       WHERE user_id = $12
       RETURNING *`,
      [
        headline, summary, phone, location, linkedin_url, cv_url,
        skills || [], certifications || [], modules_experienced || [],
        years_of_experience || null, availability || null, req.user.id,
      ]
    );

    // Also update user name if provided
    if (req.body.name) {
      await db.query('UPDATE users SET name = $1, updated_at = NOW() WHERE id = $2', [req.body.name, req.user.id]);
    }

    res.json({ profile: result.rows[0] });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// GET /api/profile/employer - get employer profile/company info
router.get('/employer', authenticate, requireRole('employer'), async (req, res) => {
  res.json({ user: req.user });
});

// PUT /api/profile/employer - update employer profile
router.put('/employer', authenticate, requireRole('employer'), async (req, res) => {
  const { name, company_name } = req.body;
  try {
    const result = await db.query(
      'UPDATE users SET name = $1, company_name = $2, updated_at = NOW() WHERE id = $3 RETURNING id, email, role, name, company_name',
      [name, company_name, req.user.id]
    );
    res.json({ user: result.rows[0] });
  } catch (err) {
    console.error('Update employer profile error:', err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

module.exports = router;
