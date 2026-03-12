-- SNJLite Seed Data — all passwords: Password123!
-- Hash is bcrypt of "Password123!" with salt rounds 10

-- =====================
-- EMPLOYERS
-- =====================
INSERT INTO users (id, email, password_hash, role, name, company_name) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'ibm@example.com',        '$2a$10$x3HBRJfM6.gk7Q.l1/SvFuQ4.iQ1PfM..qZvQ59CXOY.8GBm5olA.', 'employer', 'Sarah Mitchell',  'IBM'),
  ('a1000000-0000-0000-0000-000000000002', 'accenture@example.com',  '$2a$10$x3HBRJfM6.gk7Q.l1/SvFuQ4.iQ1PfM..qZvQ59CXOY.8GBm5olA.', 'employer', 'James Connor',    'Accenture'),
  ('a1000000-0000-0000-0000-000000000003', 'cognizant@example.com',  '$2a$10$x3HBRJfM6.gk7Q.l1/SvFuQ4.iQ1PfM..qZvQ59CXOY.8GBm5olA.', 'employer', 'Priya Sharma',    'Cognizant'),
  ('a1000000-0000-0000-0000-000000000004', 'deloitte@example.com',   '$2a$10$x3HBRJfM6.gk7Q.l1/SvFuQ4.iQ1PfM..qZvQ59CXOY.8GBm5olA.', 'employer', 'Mark Tennyson',   'Deloitte'),
  ('a1000000-0000-0000-0000-000000000005', 'pwc@example.com',        '$2a$10$x3HBRJfM6.gk7Q.l1/SvFuQ4.iQ1PfM..qZvQ59CXOY.8GBm5olA.', 'employer', 'Laura Chen',      'PwC')
ON CONFLICT DO NOTHING;

-- =====================
-- CANDIDATES
-- =====================
INSERT INTO users (id, email, password_hash, role, name) VALUES
  ('b2000000-0000-0000-0000-000000000001', 'john.doe@example.com',    '$2a$10$x3HBRJfM6.gk7Q.l1/SvFuQ4.iQ1PfM..qZvQ59CXOY.8GBm5olA.', 'candidate', 'John Doe'),
  ('b2000000-0000-0000-0000-000000000002', 'jane.smith@example.com',  '$2a$10$x3HBRJfM6.gk7Q.l1/SvFuQ4.iQ1PfM..qZvQ59CXOY.8GBm5olA.', 'candidate', 'Jane Smith'),
  ('b2000000-0000-0000-0000-000000000003', 'alex.brown@example.com',  '$2a$10$x3HBRJfM6.gk7Q.l1/SvFuQ4.iQ1PfM..qZvQ59CXOY.8GBm5olA.', 'candidate', 'Alex Brown'),
  ('b2000000-0000-0000-0000-000000000004', 'maria.garcia@example.com','$2a$10$x3HBRJfM6.gk7Q.l1/SvFuQ4.iQ1PfM..qZvQ59CXOY.8GBm5olA.', 'candidate', 'Maria Garcia'),
  ('b2000000-0000-0000-0000-000000000005', 'tom.wilson@example.com',  '$2a$10$x3HBRJfM6.gk7Q.l1/SvFuQ4.iQ1PfM..qZvQ59CXOY.8GBm5olA.', 'candidate', 'Tom Wilson')
ON CONFLICT DO NOTHING;

-- =====================
-- CANDIDATE PROFILES
-- =====================
INSERT INTO profiles (user_id, headline, summary, phone, location, linkedin_url, cv_url, skills, certifications, modules_experienced, years_of_experience, availability)
VALUES
  ('b2000000-0000-0000-0000-000000000001',
   'Senior ServiceNow ITSM Developer · CSA & CIS-ITSM Certified · 7 Years',
   'Experienced ServiceNow developer with 7 years specialising in ITSM and ITOM implementations. Delivered platform upgrades for 3 FTSE 100 clients. Strong in GlideRecord scripting, Service Portal, and Flow Designer.',
   '+44 7700 100001', 'London, UK', 'https://linkedin.com/in/johndoe',
   'https://example.com/cv-johndoe.pdf',
   ARRAY['GlideRecord', 'Flow Designer', 'Service Portal', 'Business Rules', 'Script Includes', 'REST Integration'],
   ARRAY['CSA', 'CIS-ITSM'],
   ARRAY['ITSM', 'ITOM', 'CMDB', 'Flow Designer'],
   7, 'Immediately available'),

  ('b2000000-0000-0000-0000-000000000002',
   'ServiceNow HRSD Consultant · CSA & CIS-HRSD · 4 Years Experience',
   'HRSD specialist with 4 years delivering HR Service Delivery implementations across retail and finance. Proficient in Case Management, Knowledge Management, and Employee Service Center configuration.',
   '+44 7700 100002', 'Manchester, UK', 'https://linkedin.com/in/janesmith',
   'https://example.com/cv-janesmith.pdf',
   ARRAY['HRSD', 'Case Management', 'Employee Center', 'Knowledge Management', 'Workflow'],
   ARRAY['CSA', 'CIS-HRSD'],
   ARRAY['HRSD', 'CSM', 'ITSM'],
   4, '2 weeks notice'),

  ('b2000000-0000-0000-0000-000000000003',
   'ServiceNow Architect · App Engine · Now Assist · 10 Years',
   'Technical architect with 10 years of ServiceNow experience. Led greenfield implementations and platform consolidations for global enterprises. Deep expertise in App Engine, Integration Hub, and AI/Now Assist.',
   '+44 7700 100003', 'Edinburgh, UK', 'https://linkedin.com/in/alexbrown',
   'https://example.com/cv-alexbrown.pdf',
   ARRAY['App Engine', 'Integration Hub', 'Now Assist', 'GlideApp', 'REST/SOAP', 'MID Server', 'ATF'],
   ARRAY['CSA', 'CAD', 'CTA'],
   ARRAY['App Engine', 'Integration Hub', 'Now Assist', 'ITSM', 'ITOM', 'CMDB'],
   10, '1 month notice'),

  ('b2000000-0000-0000-0000-000000000004',
   'ServiceNow GRC & SecOps Developer · 3 Years',
   'Focused on GRC and Security Operations implementations. Experienced in Policy and Compliance, Vulnerability Response, and Security Incident Response workflows.',
   '+44 7700 100004', 'Bristol, UK', NULL,
   'https://example.com/cv-mariagarcia.pdf',
   ARRAY['GRC', 'SecOps', 'Vulnerability Response', 'Policy Management', 'Scripted REST APIs'],
   ARRAY['CSA', 'CIS-GRC'],
   ARRAY['GRC', 'SecOps', 'ITSM'],
   3, 'Immediately available'),

  ('b2000000-0000-0000-0000-000000000005',
   'Junior ServiceNow Developer · CSA · 1.5 Years',
   'Recently CSA certified developer eager to grow in the ServiceNow ecosystem. Experience with ITSM configuration, Service Catalog, and basic scripting. Looking for a role with mentorship and progression.',
   '+44 7700 100005', 'Leeds, UK', 'https://linkedin.com/in/tomwilson',
   NULL,
   ARRAY['Service Catalog', 'Incident Management', 'GlideRecord basics', 'Client Scripts', 'UI Policies'],
   ARRAY['CSA'],
   ARRAY['ITSM'],
   1, 'Immediately available')
ON CONFLICT DO NOTHING;

-- =====================
-- JOBS (10 realistic SN roles)
-- =====================
INSERT INTO jobs (id, employer_id, title, description, job_type, location, is_remote, salary_min, salary_max, salary_currency, experience_level, modules, certifications_required, status)
VALUES
  ('c3000000-0000-0000-0000-000000000001',
   'a1000000-0000-0000-0000-000000000001',
   'Senior ServiceNow ITSM Developer',
   'IBM is looking for a Senior ServiceNow ITSM Developer to join our UK Delivery practice. You will lead the technical delivery of ITSM implementations for enterprise clients across financial services and public sector.

Responsibilities:
- Design and develop ITSM solutions including Incident, Problem, Change, and Service Request management
- Write complex GlideRecord scripts, Business Rules, Script Includes, and Client Scripts
- Configure and customise Service Portal and the Now Platform UI
- Lead technical workshops with clients and translate requirements into platform solutions
- Mentor junior developers and review code

Requirements:
- 5+ years of ServiceNow development experience
- CIS-ITSM certification required; CSA essential
- Strong GlideScript / JavaScript skills
- Experience with Flow Designer and Integration Hub
- Excellent communication skills — client-facing role

Package: £75k–90k + 10% bonus + benefits. Hybrid — 2 days in London office.',
   'full-time', 'London, UK', true, 75000, 90000, 'GBP', 'senior',
   ARRAY['ITSM', 'CMDB', 'Flow Designer'], ARRAY['CSA', 'CIS-ITSM'], 'active'),

  ('c3000000-0000-0000-0000-000000000002',
   'a1000000-0000-0000-0000-000000000001',
   'ServiceNow ITOM Specialist',
   'Join IBM as a ServiceNow ITOM Specialist to support our growing ITOM practice. You will work on Discovery, Service Mapping, Event Management, and CMDB implementations for enterprise clients.

Responsibilities:
- Configure and maintain ServiceNow Discovery and Service Mapping
- Design and implement CMDB CI class models and relationships
- Set up Event Management integrations with Dynatrace, Splunk, etc.
- Develop MID Server configurations and patterns
- Support CMDB health initiatives and data quality improvements

Requirements:
- 3+ years ServiceNow ITOM experience
- CSA required; CIS-ITOM highly desirable
- Experience with Discovery probes and patterns
- Knowledge of CMDB data model and networking fundamentals

Salary: £60k–75k. Remote-first with occasional client site visits.',
   'full-time', 'Remote – UK', true, 60000, 75000, 'GBP', 'mid',
   ARRAY['ITOM', 'CMDB', 'Discovery'], ARRAY['CSA', 'CIS-ITOM'], 'active'),

  ('c3000000-0000-0000-0000-000000000003',
   'a1000000-0000-0000-0000-000000000002',
   'ServiceNow Architect',
   'Accenture Technology is seeking an experienced ServiceNow Architect to lead complex, multi-tower platform transformations for our global enterprise clients.

You will own the technical architecture across a full implementation lifecycle — from solution design to go-live — working on projects covering ITSM, HRSD, CSM, and App Engine.

Key Responsibilities:
- Architect end-to-end ServiceNow solutions across multiple product lines
- Produce high-quality architecture documents, solution designs, and data models
- Lead technical governance and quality assurance throughout delivery
- Define integration architecture using Integration Hub and REST/SOAP APIs
- Conduct platform health assessments and produce remediation roadmaps

Must Have:
- 8+ years ServiceNow experience including architecture-level delivery
- CTA or CAD certification essential
- Track record delivering multi-product implementations

Compensation: £100k–130k + Accenture bonus + car allowance + private healthcare. Hybrid.',
   'full-time', 'Remote – UK', true, 100000, 130000, 'GBP', 'architect',
   ARRAY['ITSM', 'HRSD', 'CSM', 'App Engine', 'Integration Hub'], ARRAY['CTA', 'CSA'], 'active'),

  ('c3000000-0000-0000-0000-000000000004',
   'a1000000-0000-0000-0000-000000000002',
   'ServiceNow Now Assist / AI Developer',
   'Accenture is building out a dedicated Now Assist practice to help clients leverage ServiceNow AI capabilities. We need an experienced developer with hands-on Now Assist and AI/ML experience.

Role Overview:
- Implement Now Assist features: AI Search, AI Summary, Skill Configuration
- Build custom GenAI skills and configure LLM integrations
- Design and implement Now Assist for ITSM, HRSD, and CSM use cases
- Evaluate AI output quality and implement guardrails
- Stay current with ServiceNow AI roadmap and new capabilities

Requirements:
- 4+ years ServiceNow development experience
- Hands-on experience with Now Assist (GenAI) features
- Understanding of LLM concepts and prompt engineering
- CSA required

Rate: £700–900/day. Remote. 12-month initial contract.',
   'contract', 'Remote – Global', true, NULL, NULL, 'GBP', 'senior',
   ARRAY['Now Assist', 'App Engine', 'ITSM'], ARRAY['CSA'], 'active'),

  ('c3000000-0000-0000-0000-000000000005',
   'a1000000-0000-0000-0000-000000000003',
   'ServiceNow HRSD Consultant',
   'Cognizant is seeking a ServiceNow HRSD Consultant to join our HR Transformation practice. You will work on the design, configuration, and delivery of HR Service Delivery solutions for enterprise clients.

Responsibilities:
- Configure HRSD modules: Case Management, Knowledge Management, Employee Center, Lifecycle Events
- Lead HR process workshops and translate requirements into ServiceNow solutions
- Develop integration points with Workday, SAP SuccessFactors, etc.
- Create HR portal experiences using Employee Service Center
- Support UAT, training delivery, and hypercare

Requirements:
- 3–5 years ServiceNow HRSD experience
- CSA required; CIS-HRSD strongly preferred
- Experience with Employee Center and core HR processes

Salary: £55k–70k + benefits. Edinburgh-based, hybrid 2 days/week on site.',
   'full-time', 'Edinburgh, UK', true, 55000, 70000, 'GBP', 'mid',
   ARRAY['HRSD', 'Integration Hub'], ARRAY['CSA', 'CIS-HRSD'], 'active'),

  ('c3000000-0000-0000-0000-000000000006',
   'a1000000-0000-0000-0000-000000000003',
   'Junior ServiceNow Developer',
   'Cognizant is growing its ServiceNow bench and we have an exciting opportunity for a Junior Developer looking to build a career in the ServiceNow ecosystem.

This is a development-focused position working alongside senior developers on live client projects. You will receive structured mentoring, access to the ServiceNow training library, and a clear progression path.

Day-to-day you will:
- Configure ITSM workflows, service catalog items, and forms
- Write basic Business Rules and Client Scripts under guidance
- Support testing, documentation, and deployment activities
- Participate in Agile sprint ceremonies
- Study towards additional certifications (company-funded)

Requirements:
- CSA certified (essential — applications without CSA will not be progressed)
- Basic JavaScript knowledge
- Enthusiasm to learn and grow

Salary: £35k–42k + certification bonus + 25 days holiday. Leeds office, hybrid.',
   'full-time', 'Leeds, UK', false, 35000, 42000, 'GBP', 'junior',
   ARRAY['ITSM'], ARRAY['CSA'], 'active'),

  ('c3000000-0000-0000-0000-000000000007',
   'a1000000-0000-0000-0000-000000000004',
   'ServiceNow GRC Developer',
   'Deloitte Risk Advisory is growing its ServiceNow GRC practice. We need a developer with hands-on GRC experience to work on Policy and Compliance, Risk Management, and Audit Management implementations.

Role Responsibilities:
- Configure GRC modules: Policy and Compliance, Risk Management, Audit Management, Business Continuity Management
- Develop custom workflows and automation for risk and compliance processes
- Build integrations with third-party risk and compliance tools
- Design GRC data models and risk taxonomies
- Support client workshops and produce technical documentation

What We Need:
- 3+ years ServiceNow GRC hands-on experience
- CSA required; CIS-GRC highly desirable
- Understanding of compliance frameworks (ISO 27001, SOC 2, GDPR)

Package: £65k–80k + Deloitte benefits. Bristol hybrid.',
   'full-time', 'Bristol, UK', true, 65000, 80000, 'GBP', 'mid',
   ARRAY['GRC', 'SecOps'], ARRAY['CSA', 'CIS-GRC'], 'active'),

  ('c3000000-0000-0000-0000-000000000008',
   'a1000000-0000-0000-0000-000000000004',
   'ServiceNow App Engine Developer (Contract)',
   'Deloitte Technology needs a skilled App Engine developer for a 6-month contract to build a custom internal workflow application on the ServiceNow platform.

Scope:
- Design application architecture and data model
- Build custom tables, relationships, and views in App Engine Studio
- Develop Flow Designer workflows for approval routing
- Create REST integrations with SAP Ariba
- Build Service Portal pages for requestors and approvers
- Write comprehensive ATF test suites

Requirements:
- 4+ years ServiceNow development; 2+ years App Engine
- CAD or equivalent app development experience
- Flow Designer proficiency
- REST API integration experience

Inside IR35. Day rate: £550–700/day.',
   'contract', 'Remote – UK', true, NULL, NULL, 'GBP', 'senior',
   ARRAY['App Engine', 'Flow Designer', 'Integration Hub'], ARRAY['CSA', 'CAD'], 'active'),

  ('c3000000-0000-0000-0000-000000000009',
   'a1000000-0000-0000-0000-000000000005',
   'ServiceNow CSM Lead Consultant',
   'PwC Digital Operations is seeking a ServiceNow Customer Service Management (CSM) Lead Consultant to drive client engagements across retail, utilities, and financial services.

Responsibilities:
- Lead CSM solution design covering Case Management, Agent Workspace, Customer Portal, Proactive CS
- Run discovery workshops and produce functional design documents
- Configure and customise CSM modules including Playbooks and Contextual Search
- Manage a small delivery team (2–3 developers)
- Act as primary technical point of contact for client stakeholders

Requirements:
- 5+ years ServiceNow experience; 3+ years in CSM specifically
- CIS-CSM preferred; CSA required
- Consulting background essential

Salary: £75k–95k + PwC bonus + comprehensive benefits. London base, hybrid.',
   'full-time', 'London, UK', true, 75000, 95000, 'GBP', 'lead',
   ARRAY['CSM', 'Integration Hub', 'App Engine'], ARRAY['CSA', 'CIS-CSM'], 'active'),

  ('c3000000-0000-0000-0000-000000000010',
   'a1000000-0000-0000-0000-000000000005',
   'ServiceNow Integration Specialist',
   'PwC is looking for a ServiceNow Integration Specialist to join our integration centre of excellence. You will design and build integrations between ServiceNow and enterprise systems across a range of client engagements.

This is a technical specialist role focused on:
- Designing integration architectures using Integration Hub, REST, SOAP, and MID Server
- Building and maintaining spokes and spoke actions in Integration Hub
- Integrating ServiceNow with Azure AD, Workday, SAP, Salesforce, and monitoring tools
- Developing scripted REST APIs and inbound web services
- Troubleshooting integration issues and performance problems

Required Skills:
- 4+ years ServiceNow development with strong integration focus
- Integration Hub spoke development experience essential
- REST/SOAP API design and authentication (OAuth 2.0, API keys)
- CSA required

Rate: £600–800/day. Remote-first. 6-month rolling contract.',
   'contract', 'Remote – UK', true, NULL, NULL, 'GBP', 'senior',
   ARRAY['Integration Hub', 'ITSM', 'App Engine'], ARRAY['CSA'], 'active')
ON CONFLICT DO NOTHING;

-- =====================
-- APPLICATIONS (covering every pipeline stage)
-- =====================
INSERT INTO applications (job_id, candidate_id, status, cover_letter, cv_url, employer_notes)
VALUES
  -- John Doe → IBM Senior ITSM (shortlisted)
  ('c3000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000001',
   'shortlisted',
   'I am very interested in this role at IBM. With 7 years of ServiceNow ITSM experience and my CIS-ITSM certification, I believe I am a strong fit. I have led ITSM implementations for three FTSE 100 clients including a major UK bank, delivering Incident, Problem, and Change management upgrades on the Rome and San Diego platforms. I am comfortable leading workshops and enjoy mentoring junior developers.',
   'https://example.com/cv-johndoe.pdf',
   'Strong profile — 7 years ITSM, CIS-ITSM certified. Good client-facing background. Invite to first-round technical call.'),

  -- John Doe → Accenture Architect (interview)
  ('c3000000-0000-0000-0000-000000000003', 'b2000000-0000-0000-0000-000000000001',
   'interview',
   'With 7 years of ServiceNow experience and strong ITSM delivery background, I am targeting architect-level roles. I have been performing architectural duties on my last two engagements — producing solution designs, leading discovery workshops, and owning technical governance for a 14-month ITSM/HRSD implementation. I am currently studying for the CTA.',
   'https://example.com/cv-johndoe.pdf',
   'Good experience but not yet CTA — monitor. Technical screen passed well. Final round interview scheduled 20 Mar.'),

  -- Jane Smith → Cognizant HRSD (offer)
  ('c3000000-0000-0000-0000-000000000005', 'b2000000-0000-0000-0000-000000000002',
   'offer',
   'HRSD is my core specialism — I have spent the last 4 years exclusively on HRSD implementations, most recently leading an Employee Center rollout for a 40,000-employee global manufacturer. I hold both CSA and CIS-HRSD and have deep experience integrating ServiceNow with Workday and SAP SuccessFactors.',
   'https://example.com/cv-janesmith.pdf',
   'Excellent candidate — CIS-HRSD, Workday integration exp. Verbal offer made 15 Mar. Awaiting signed acceptance.'),

  -- Jane Smith → IBM Senior ITSM (rejected)
  ('c3000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000002',
   'rejected',
   'I would like to apply for this role. I have 4 years of ServiceNow experience and hold a CSA. While my primary experience is in HRSD, I am keen to broaden into ITSM.',
   'https://example.com/cv-janesmith.pdf',
   'HRSD background — not enough ITSM depth for senior role. Rejected politely.'),

  -- Alex Brown → Accenture Architect (viewed)
  ('c3000000-0000-0000-0000-000000000003', 'b2000000-0000-0000-0000-000000000003',
   'viewed',
   'With 10 years of ServiceNow experience and CTA certification, I am confident I would thrive in this architect role. My recent projects include a global ITSM/HRSD consolidation covering 80,000 users across 12 countries, and a greenfield App Engine platform build for a tier-1 investment bank.',
   'https://example.com/cv-alexbrown.pdf',
   NULL),

  -- Alex Brown → Accenture Now Assist (shortlisted)
  ('c3000000-0000-0000-0000-000000000004', 'b2000000-0000-0000-0000-000000000003',
   'shortlisted',
   'Now Assist is the area I have been focused on for the past 18 months. I have built custom GenAI skills for ITSM triage and HR case routing, integrated Azure OpenAI as an LLM provider within ServiceNow, and configured AI Search across a multi-instance enterprise.',
   'https://example.com/cv-alexbrown.pdf',
   'CTA + Now Assist exp — strong profile. Referred to Now Assist practice lead for review.'),

  -- Maria Garcia → Deloitte GRC (applied/new)
  ('c3000000-0000-0000-0000-000000000007', 'b2000000-0000-0000-0000-000000000004',
   'applied',
   'GRC is my primary ServiceNow specialisation. Over the past 3 years I have delivered Policy and Compliance, Risk Management, and Audit Management modules for clients in financial services and healthcare. I hold CSA and CIS-GRC and have practical knowledge of ISO 27001 and SOC 2 compliance frameworks.',
   'https://example.com/cv-mariagarcia.pdf',
   NULL),

  -- Maria Garcia → Deloitte App Engine (viewed)
  ('c3000000-0000-0000-0000-000000000008', 'b2000000-0000-0000-0000-000000000004',
   'viewed',
   'While my primary background is GRC, I have been expanding into App Engine over the past year and have built two internal tooling apps using App Engine Studio. I hold CSA and am working towards CAD.',
   'https://example.com/cv-mariagarcia.pdf',
   'GRC background, App Engine secondary — borderline. Hold for now.'),

  -- Tom Wilson → Cognizant Junior (applied/new)
  ('c3000000-0000-0000-0000-000000000006', 'b2000000-0000-0000-0000-000000000005',
   'applied',
   'I recently passed my CSA exam and have been building projects in my personal developer instance including a custom service catalog and an incident management dashboard. The mentorship and progression you describe are exactly what I am looking for at this stage.',
   NULL,
   NULL),

  -- Tom Wilson → IBM Senior ITSM (rejected)
  ('c3000000-0000-0000-0000-000000000001', 'b2000000-0000-0000-0000-000000000005',
   'rejected',
   'I am applying for this role. I am CSA certified and keen to learn.',
   NULL,
   'Very junior — only 1.5 years exp, role needs 5+. Declined.')
ON CONFLICT DO NOTHING;
