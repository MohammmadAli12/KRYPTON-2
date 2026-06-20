const pool = require('../config/db');

/**
 * POST /api/contact
 * Stores a contact form submission and creates a lead record.
 */
const submitContact = async (req, res) => {
  console.log('\n[Backend] Received POST /api/contact');
  console.log('[Backend] Payload:', req.body);

  const { name, email, phone, subject, message } = req.body;
  const ip_address = req.ip || req.connection.remoteAddress;

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Insert into contact_requests
    const contactResult = await client.query(
      `INSERT INTO contact_requests (name, email, phone, subject, message, ip_address)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, created_at`,
      [name, email, phone || null, subject || null, message, ip_address]
    );
    const contactId = contactResult.rows[0].id;

    // 2. Upsert into leads (avoid duplicate lead for same email)
    const existingLead = await client.query(
      `SELECT id FROM leads WHERE email = $1 LIMIT 1`,
      [email]
    );

    if (existingLead.rowCount === 0) {
      await client.query(
        `INSERT INTO leads (name, email, phone, source, source_id, score)
         VALUES ($1, $2, $3, 'contact_form', $4, 30)`,
        [name, email, phone || null, contactId]
      );
    }

    await client.query('COMMIT');
    console.log('[Backend] Contact saved to PostgreSQL, Lead auto-created. ID:', contactId);

    return res.status(201).json({
      success: true,
      message: "Thank you! We've received your message and will get back to you within 24 hours.",
      data: { id: contactId, created_at: contactResult.rows[0].created_at },
    });

  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ submitContact error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong on our end. Please try again later.',
    });
  } finally {
    client.release();
  }
};

/**
 * GET /api/leads
 * Returns all leads, newest first.
 */
const getLeads = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, email, phone, source, score, status, created_at
       FROM leads
       ORDER BY created_at DESC
       LIMIT 200`
    );
    return res.status(200).json({
      success: true,
      count: result.rowCount,
      data: result.rows,
    });
  } catch (err) {
    console.error('❌ getLeads error:', err.message);
    return res.status(500).json({ success: false, message: 'Failed to fetch leads.' });
  }
};

module.exports = { submitContact, getLeads };
