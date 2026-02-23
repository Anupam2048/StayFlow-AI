-- SEED DATA
-- Insert Rooms (101-110, 201-210)
INSERT INTO public.rooms (number, status) VALUES
('101', 'dirty'),
('102', 'cleaning'),
('103', 'ready'),
('104', 'occupied'),
('105', 'dirty'),
('106', 'ready'),
('107', 'cleaning'),
('108', 'occupied'),
('201', 'ready'),
('202', 'ready'),
('203', 'dirty'),
('204', 'ready'),
('205', 'ready'),
('206', 'occupied'),
('207', 'ready'),
('208', 'ready'),
('209', 'ready'),
('210', 'ready')
ON CONFLICT (number) DO NOTHING;

-- Note: Users, Tasks, and Complaints depend on UUIDs which are dynamic.
-- You should create users via the Authentication tab in Supabase first,
-- then their profiles will be automatically created in public.users.
-- After that, you can manually insert tasks/complaints or use the app.
