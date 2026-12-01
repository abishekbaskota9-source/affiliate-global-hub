-- Register requested affiliate networks as pending verification.
-- These are setup records only; they do not imply account approval or API connectivity.
insert into partner_integrations (partner_name, network_name, status, integration_type)
values
  ('AfnoBazar', 'AfnoBazar Nepal', 'pending', 'manual'),
  ('Daraz', 'Daraz Affiliate Nepal', 'pending', 'manual'),
  ('Admitad', 'Admitad Global', 'pending', 'manual')
on conflict do nothing;
