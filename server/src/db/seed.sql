-- Seed Data for SNJLite
-- Passwords are all: Password123!

-- Sample Employers (password: Password123!)
INSERT INTO users (email, password_hash, role, name, company_name) VALUES
('ibm@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LuDxn3fxsZy', 'employer', 'Sarah Mitchell', 'IBM'),
('accenture@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LuDxn3fxsZy', 'employer', 'James Connor', 'Accenture'),
('cognizant@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LuDxn3fxsZy', 'employer', 'Priya Sharma', 'Cognizant')
ON CONFLICT DO NOTHING;

-- Sample Candidates (password: Password123!)
INSERT INTO users (email, password_hash, role, name) VALUES
('john.doe@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LuDxn3fxsZy', 'candidate', 'John Doe'),
('jane.smith@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LuDxn3fxsZy', 'candidate', 'Jane Smith'),
('alex.brown@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LuDxn3fxsZy', 'candidate', 'Alex Brown')
ON CONFLICT DO NOTHING;
