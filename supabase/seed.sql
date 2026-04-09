-- Optional seed after migration (run in SQL editor or psql)

insert into public.clients (slug, client_name, website, contact_email, primary_contact, seo_active, ppc_active, smm_active, health_status, account_manager, notes)
values
  ('broadway-oaks', 'Broadway Oaks', 'https://broadwayoaks.example.com', 'marketing@broadwayoaks.example.com', 'Jordan Lee', true, true, false, 'yellow', 'Alex Rivera', 'Focus on local SERP.'),
  ('summit-ridge', 'Summit Ridge Dental', 'https://summitridge.example.com', 'front@summitridge.example.com', 'Dr. Patel', true, false, true, 'green', 'Alex Rivera', null),
  ('northstar-legal', 'Northstar Legal Group', 'https://northstarlegal.example.com', 'ops@northstarlegal.example.com', 'Chris Morgan', true, true, true, 'red', 'Jamie Chen', 'CPC spike last week — monitor.');

insert into public.tasks (client_id, task, status, due_date, priority)
select c.id, v.task, v.status, v.due::date, v.priority
from public.clients c
join (values
  ('broadway-oaks', 'Refresh location landing copy', 'In progress', '2026-04-15', 'High'),
  ('broadway-oaks', 'Audit Search Console coverage', 'Open', '2026-04-20', 'Medium'),
  ('summit-ridge', 'Post April social calendar', 'Done', null, 'Low'),
  ('northstar-legal', 'Pause underperforming RSA group', 'Open', '2026-04-12', 'High')
) as v(slug, task, status, due, priority) on c.slug = v.slug;

insert into public.ai_alerts (client_id, title, body, severity)
select c.id,
  'CPC increased ~20% on Broadway Oaks',
  'Search terms report shows branded CPC up vs prior 7 days. Review match types and negatives.',
  'warning'
from public.clients c where c.slug = 'broadway-oaks';

insert into public.ai_alerts (client_id, title, body, severity)
values
  (null, 'Portfolio: sync Google Ads MCC', 'Placeholder — connect Ads API to enable automated alerts.', 'info');
