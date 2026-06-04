-- V3__seed_sample_data.sql
-- Sample data for development/demo purposes

INSERT INTO devices (id, name, device_type, hostname, location, registered_at) VALUES
                                                                                   ('a1b2c3d4-0001-0001-0001-000000000001', 'Core Router 01',      'ROUTER',       '10.0.0.1',     'Nairobi DC - Rack A1',   now() - interval '30 days'),
                                                                                   ('a1b2c3d4-0002-0002-0002-000000000002', 'Branch CPE - Karen',  'CPE',          '192.168.10.1', 'Karen Branch Office',    now() - interval '20 days'),
                                                                                   ('a1b2c3d4-0003-0003-0003-000000000003', 'Firewall Primary',    'FIREWALL',     'fw-primary',   'Nairobi DC - Rack A2',   now() - interval '25 days'),
                                                                                   ('a1b2c3d4-0004-0004-0004-000000000004', 'Access Point - Lobby','ACCESS_POINT', '10.10.1.50',   'HQ Lobby Floor 1',       now() - interval '10 days'),
                                                                                   ('a1b2c3d4-0005-0005-0005-000000000005', 'ONT - Westlands',     'ONT',          '172.16.0.5',   'Westlands Branch',       now() - interval '5 days'),
                                                                                   ('a1b2c3d4-0006-0006-0006-000000000006', 'Core Switch L3',      'SWITCH',       '10.0.0.10',    'Nairobi DC - Rack B1',   now() - interval '15 days');

-- Recent (fresh) status reports
INSERT INTO status_reports (device_id, reported_at, status, message) VALUES
                                                                         ('a1b2c3d4-0001-0001-0001-000000000001', now() - interval '2 minutes',  'ONLINE',   'All interfaces up'),
                                                                         ('a1b2c3d4-0001-0001-0001-000000000001', now() - interval '7 minutes',  'ONLINE',   NULL),
                                                                         ('a1b2c3d4-0001-0001-0001-000000000001', now() - interval '12 minutes', 'ONLINE',   NULL),

                                                                         ('a1b2c3d4-0002-0002-0002-000000000002', now() - interval '4 minutes',  'DEGRADED', 'High packet loss detected on WAN interface'),
                                                                         ('a1b2c3d4-0002-0002-0002-000000000002', now() - interval '9 minutes',  'DEGRADED', 'Packet loss 18%'),
                                                                         ('a1b2c3d4-0002-0002-0002-000000000002', now() - interval '14 minutes', 'ONLINE',   NULL),

                                                                         ('a1b2c3d4-0003-0003-0003-000000000003', now() - interval '1 minutes',  'ONLINE',   NULL),
                                                                         ('a1b2c3d4-0003-0003-0003-000000000003', now() - interval '6 minutes',  'ONLINE',   NULL),

                                                                         ('a1b2c3d4-0004-0004-0004-000000000004', now() - interval '3 minutes',  'ONLINE',   NULL),

                                                                         -- Stale: last report > 15 minutes ago
                                                                         ('a1b2c3d4-0005-0005-0005-000000000005', now() - interval '45 minutes', 'OFFLINE',  'Link down - ONT unreachable'),
                                                                         ('a1b2c3d4-0005-0005-0005-000000000005', now() - interval '60 minutes', 'ONLINE',   NULL),

                                                                         ('a1b2c3d4-0006-0006-0006-000000000006', now() - interval '20 minutes', 'ONLINE',   NULL);