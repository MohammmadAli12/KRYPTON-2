const pool = require('../config/db');

/**
 * POST /api/project-request
 * Stores a full project intake form submission and creates a high-score lead.
 */
const submitProjectRequest = async (req, res) => {
  console.log('\n[Backend] Received POST /api/project-request');
  console.log('[Backend] Payload:', req.body);

  const {
    business_name, owner_name, phone, email,
    business_location, business_type,
    project_types, required_features,
    budget_range, timeline, additional_notes,
  } = req.body;

  const ip_address = req.ip || req.connection.remoteAddress;

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Insert project request
    const projectResult = await client.query(
      `INSERT INTO project_requests
         (business_name, owner_name, phone, email, business_location, business_type,
          project_types, required_features, budget_range, timeline, additional_notes, ip_address)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       RETURNING id, created_at`,
      [
        business_name, owner_name, phone, email,
        business_location || null, business_type || null,
        project_types, required_features || [],
        budget_range || null, timeline || null,
        additional_notes || null, ip_address,
      ]
    );
    const projectId = projectResult.rows[0].id;

    // 2. Calculate lead score based on budget & features selected
    let score = 60; // base score for a project request
    if (budget_range && budget_range.includes('1L')) score += 25;
    else if (budget_range && budget_range.includes('50k')) score += 15;
    else if (budget_range && budget_range.includes('25k')) score += 10;
    if (required_features && required_features.length > 5) score += 10;
    if (timeline === 'Urgent') score += 5;
    score = Math.min(score, 100);

    // 3. Upsert into leads
    const existingLead = await client.query(
      `SELECT id FROM leads WHERE email = $1 LIMIT 1`,
      [email]
    );

    if (existingLead.rowCount === 0) {
      await client.query(
        `INSERT INTO leads (name, email, phone, source, source_id, score, status)
         VALUES ($1, $2, $3, 'project_form', $4, $5, 'qualified')`,
        [owner_name, email, phone, projectId, score]
      );
    } else {
      // Upgrade existing lead score and status
      await client.query(
        `UPDATE leads SET score = GREATEST(score, $1), status = 'qualified', updated_at = NOW()
         WHERE email = $2`,
        [score, email]
      );
    }

    await client.query('COMMIT');
    console.log('[Backend] Project request saved to PostgreSQL. ID:', projectId);

    return res.status(201).json({
      success: true,
      message: "Your project request has been received! We'll send you a custom quote within 24 hours.",
      data: { id: projectId, created_at: projectResult.rows[0].created_at },
    });

  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ submitProjectRequest error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again later.',
    });
  } finally {
    client.release();
  }
};

/**
 * GET /api/project-requests
 * Returns all project requests, newest first.
 */
const getProjectRequests = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, business_name, owner_name, email, phone,
              project_types, budget_range, timeline, status, created_at
       FROM project_requests
       ORDER BY created_at DESC
       LIMIT 200`
    );
    return res.status(200).json({
      success: true,
      count: result.rowCount,
      data: result.rows,
    });
  } catch (err) {
    console.error('❌ getProjectRequests error:', err.message);
    return res.status(500).json({ success: false, message: 'Failed to fetch project requests.' });
  }
};

module.exports = { submitProjectRequest, getProjectRequests };
