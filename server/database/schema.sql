-- ═══════════════════════════════════════════════════════════════
--  KryptonIX Database Schema
--  Run this file against PostgreSQL to set up all required tables.
--  Usage: psql -U postgres -d kryptonix_db -f schema.sql
-- ═══════════════════════════════════════════════════════════════

-- ─── Extensions ───────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── TABLE: contact_requests ──────────────────────────────────
-- Stores submissions from the Contact Us form
CREATE TABLE IF NOT EXISTS contact_requests (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        VARCHAR(120) NOT NULL,
    email       VARCHAR(255) NOT NULL,
    phone       VARCHAR(30),
    subject     VARCHAR(200),
    message     TEXT NOT NULL,
    ip_address  VARCHAR(45),
    status      VARCHAR(20) NOT NULL DEFAULT 'new'
                    CHECK (status IN ('new', 'read', 'replied', 'archived')),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_email      ON contact_requests(email);
CREATE INDEX IF NOT EXISTS idx_contact_status     ON contact_requests(status);
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON contact_requests(created_at DESC);

-- ─── TABLE: project_requests ──────────────────────────────────
-- Stores full project intake form submissions
CREATE TABLE IF NOT EXISTS project_requests (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Business Info
    business_name       VARCHAR(200) NOT NULL,
    owner_name          VARCHAR(120) NOT NULL,
    phone               VARCHAR(30)  NOT NULL,
    email               VARCHAR(255) NOT NULL,
    business_location   VARCHAR(200),
    business_type       VARCHAR(200),

    -- Project Details (stored as arrays / text)
    project_types       TEXT[]       NOT NULL DEFAULT '{}',
    required_features   TEXT[]       NOT NULL DEFAULT '{}',
    budget_range        VARCHAR(50),
    timeline            VARCHAR(50),
    additional_notes    TEXT,

    -- Meta
    ip_address          VARCHAR(45),
    status              VARCHAR(20) NOT NULL DEFAULT 'new'
                            CHECK (status IN ('new', 'contacted', 'quoted', 'won', 'lost', 'archived')),
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_email      ON project_requests(email);
CREATE INDEX IF NOT EXISTS idx_project_status     ON project_requests(status);
CREATE INDEX IF NOT EXISTS idx_project_created_at ON project_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_project_budget     ON project_requests(budget_range);

-- ─── TABLE: leads ─────────────────────────────────────────────
-- Unified lead tracking view across all contact channels
CREATE TABLE IF NOT EXISTS leads (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        VARCHAR(120) NOT NULL,
    email       VARCHAR(255) NOT NULL,
    phone       VARCHAR(30),
    source      VARCHAR(50) NOT NULL
                    CHECK (source IN ('contact_form', 'project_form', 'newsletter', 'other')),
    source_id   UUID,           -- FK to the originating table row
    score       INTEGER NOT NULL DEFAULT 0 CHECK (score >= 0 AND score <= 100),
    status      VARCHAR(30) NOT NULL DEFAULT 'new'
                    CHECK (status IN ('new', 'qualified', 'nurturing', 'converted', 'lost')),
    notes       TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_leads_email      ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_status     ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_source     ON leads(source);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);

-- ─── Trigger: auto-update updated_at ──────────────────────────
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER trg_contact_updated_at
    BEFORE UPDATE ON contact_requests
    FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE OR REPLACE TRIGGER trg_project_updated_at
    BEFORE UPDATE ON project_requests
    FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE OR REPLACE TRIGGER trg_leads_updated_at
    BEFORE UPDATE ON leads
    FOR EACH ROW EXECUTE FUNCTION update_timestamp();
