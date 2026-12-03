-- GRIYALAJU PostgreSQL 16 schema
-- Source of truth: griyalaju_data_reference.md
-- Grain: listings=1 row/listing; transactions=1 row/transaction;
-- inquiries=1 row/inquiry; agents=1 row/agent; agencies=1 row/agency.

CREATE TABLE agencies (
    agency_id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    founded_year INTEGER NOT NULL,
    total_agents INTEGER NOT NULL,
    type TEXT NOT NULL
);

CREATE TABLE agents (
    agent_id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    agency_id TEXT NOT NULL REFERENCES agencies(agency_id),
    city TEXT NOT NULL,
    experience_years INTEGER NOT NULL,
    active_listings INTEGER NOT NULL,
    avg_rating NUMERIC(3,2) NOT NULL,
    joined_date DATE NOT NULL
);

CREATE TABLE listings (
    listing_id TEXT PRIMARY KEY,
    agent_id TEXT NOT NULL REFERENCES agents(agent_id),
    property_type TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    province TEXT NOT NULL,
    asking_price_idr NUMERIC(18,0) NOT NULL,
    size_sqm NUMERIC(10,2) NOT NULL,
    bedrooms INTEGER NOT NULL,
    bathrooms INTEGER NOT NULL,
    land_area_sqm NUMERIC(10,2),
    listed_date DATE NOT NULL,
    status TEXT NOT NULL,
    days_on_market INTEGER NOT NULL
);

CREATE TABLE inquiries (
    inquiry_id TEXT PRIMARY KEY,
    listing_id TEXT NOT NULL REFERENCES listings(listing_id),
    agent_id TEXT NOT NULL REFERENCES agents(agent_id),
    inquiry_date DATE NOT NULL,
    contact_method TEXT NOT NULL,
    outcome TEXT NOT NULL,
    response_time_hours NUMERIC(10,2)
);

CREATE TABLE transactions (
    trx_id TEXT PRIMARY KEY,
    listing_id TEXT NOT NULL REFERENCES listings(listing_id),
    agent_id TEXT NOT NULL REFERENCES agents(agent_id),
    sale_price_idr NUMERIC(18,0) NOT NULL,
    transaction_date DATE NOT NULL,
    payment_method TEXT NOT NULL,
    commission_rate NUMERIC(8,5) NOT NULL,
    commission_amount_idr NUMERIC(18,2) NOT NULL
);
