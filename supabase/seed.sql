insert into public.authors (name, slug, byline, bio)
values
  ('Ragnar', 'ragnar', 'Long-form review', 'The accountable editorial voice of Ragnar''s Review.'),
  ('The Engineers', 'the-engineers', 'Technical desk', 'Acoustics, systems, and the measurable edge of the signal.'),
  ('Shannon Gawlik', 'shannon-gawlik', 'The Transmission', 'Story, memory, and the path between signal and meaning.'),
  ('Hakon Gawlik', 'hakon-gawlik', 'The Blueprint', 'Future structures and the people building them.'),
  ('The Framers', 'the-framers', 'From the Node', 'Reports from the work where plans meet physical reality.')
on conflict (slug) do update set name = excluded.name, byline = excluded.byline, bio = excluded.bio;

insert into public.tags (name, slug)
values
  ('Sandabado', 'sandabado'),
  ('528 Hz', '528hz'),
  ('Whole Body Studios', 'whole-body-studios'),
  ('New Earth Frequency', 'new-earth-frequency'),
  ('Feed First', 'feed-first'),
  ('Constellation', 'constellation'),
  ('Sovereignty', 'sovereignty')
on conflict (slug) do update set name = excluded.name;

insert into public.style_guide (section_key, title, content, sort_order)
values
  ('voice', 'Voice', 'Write with conviction, precision, and earned imagery. The sentence should carry physical consequence.', 10),
  ('standard', 'Editorial standard', 'Interrogate craft, consequence, and continuance. Distinguish evidence from interpretation. Name uncertainty.', 20),
  ('verdicts', 'Verdict system', 'Use exactly one verdict when the evidence supports it: transforms, sustains, resonates, fades, or dissolves.', 30),
  ('avoid', 'Language to avoid', 'Avoid empty intensifiers, promotional boilerplate, false universals, and claims the reporting cannot support.', 40)
on conflict (section_key) do update set title = excluded.title, content = excluded.content, sort_order = excluded.sort_order;

insert into public.site_settings (key, value, description, public)
values
  ('publication', '{"name":"Ragnar’s Review","tagline":"Whatever the Greater Good Demands.","issue":"001"}'::jsonb, 'Public publication identity', true),
  ('voice_engine', '{"default_model":"gpt-4o","temperature":0.7,"human_approval_required":true}'::jsonb, 'Server-side AI generation defaults', false)
on conflict (key) do update set value = excluded.value, description = excluded.description, public = excluded.public;

insert into public.articles (
  author_id, title, slug, deck, excerpt, column_name, article_type, status,
  featured_image_url, reading_time_minutes
)
values
  ((select id from public.authors where slug = 'ragnar'), 'Does It Sustain? — Inside the Sandabado Sessions', 'sandabado-sessions', 'A desert record built less like a collection of songs than a piece of weather—arriving slowly, altering the room, refusing to leave.', 'A desert record built less like a collection of songs than a piece of weather—arriving slowly, altering the room, refusing to leave.', 'ragnars_review', 'review', 'in_review', '/sandabado-sessions.jpg', 12),
  ((select id from public.authors where slug = 'the-engineers'), '528 Hz: Evidence, Myth, and the Space Between', '528-hz-evidence-myth', 'A frequency treated as medicine, symbol, marketing language, and measurable vibration—often in the same sentence.', 'A frequency treated as medicine, symbol, marketing language, and measurable vibration—often in the same sentence.', 'standing_wave', 'technical', 'draft', null, 9),
  ((select id from public.authors where slug = 'shannon-gawlik'), 'The Conductor Speaks — Jesse Gawlik on the Living Earth', 'conductor-speaks', 'A conversation about hearing the hum, leaving the old industry, and building an economy in which the artist eats first.', 'A conversation about hearing the hum, leaving the old industry, and building an economy in which the artist eats first.', 'transmission', 'interview', 'in_review', null, 14),
  ((select id from public.authors where slug = 'hakon-gawlik'), 'Music After the Platform Era', 'music-after-platforms', 'If the platform is no longer the destination, what replaces it? A field guide to the structures beginning to emerge.', 'If the platform is no longer the destination, what replaces it? A field guide to the structures beginning to emerge.', 'blueprint', 'manifesto', 'draft', null, 8),
  ((select id from public.authors where slug = 'the-framers'), 'What the Frame Learns From the Ground', 'frame-learns-ground', 'A field report on materials, weather, sequence, and the intelligence that only appears once the plan meets the site.', 'A field report on materials, weather, sequence, and the intelligence that only appears once the plan meets the site.', 'from_the_node', 'review', 'draft', null, 7),
  ((select id from public.authors where slug = 'ragnar'), 'The Cost of Perfect Sound', 'cost-of-perfect-sound', 'Technical polish can reveal a performance. It can also remove every trace that a human body was there.', 'Technical polish can reveal a performance. It can also remove every trace that a human body was there.', 'ragnars_review', 'review', 'draft', null, 8),
  ((select id from public.authors where slug = 'shannon-gawlik'), 'Memory Is the First Listening Room', 'memory-listening-room', 'Before a song reaches the ear, it enters every room in which the listener has already lived.', 'Before a song reaches the ear, it enters every room in which the listener has already lived.', 'transmission', 'manifesto', 'draft', null, 7)
on conflict (slug) do update set
  author_id = excluded.author_id,
  title = excluded.title,
  deck = excluded.deck,
  excerpt = excluded.excerpt,
  column_name = excluded.column_name,
  article_type = excluded.article_type,
  featured_image_url = excluded.featured_image_url,
  reading_time_minutes = excluded.reading_time_minutes;
