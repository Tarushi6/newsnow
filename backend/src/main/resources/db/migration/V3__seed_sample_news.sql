-- V3: Seed sample NewsNow articles.
-- Safe to rerun: categories and articles are inserted only when their slugs do not exist.

INSERT INTO categories (name, slug)
VALUES
    ('Business', 'business'),
    ('Environment', 'environment'),
    ('Sports', 'sports'),
    ('Politics', 'politics'),
    ('Education', 'education'),
    ('National', 'national'),
    ('World', 'world'),
    ('Science', 'science'),
    ('Entertainment', 'entertainment'),
    ('Delhi', 'delhi')
    ON CONFLICT DO NOTHING;

INSERT INTO articles
(title, slug, summary, body, cover_image_url, author_name, category_id,
 status, breaking, featured, state_code, published_at, created_by, created_at, view_count)
SELECT
    seed.title, seed.slug, seed.summary, seed.body, seed.cover_image_url,
    'NewsNow Desk', c.id, seed.status, seed.breaking, seed.featured,
    seed.state_code,
    CASE WHEN seed.status = 'PUBLISHED' THEN CURRENT_TIMESTAMP ELSE NULL END,
    'newsnow-seed@newsnow.local', CURRENT_TIMESTAMP, 0
FROM (
         VALUES
             ('India and Canada advance trade pact talks', 'india-canada-trade-pact-talks',
              'India and Canada have moved forward on discussions for a broader trade agreement.',
              'India and Canada are working to advance negotiations on a Comprehensive Economic Partnership Agreement. The discussions cover trade, investment and market access. The final terms and timeline will depend on the negotiating teams.',
              'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80',
              'business', 'PUBLISHED', TRUE, TRUE, NULL),
             ('Tiger safely recaptured after escape at Vandalur Zoo', 'vandalur-zoo-tiger-recaptured',
              'Zoo authorities said the escaped tiger was located and brought back safely.',
              'Zoo staff and wildlife teams carried out a coordinated operation after a tiger was reported outside its enclosure at Arignar Anna Zoological Park in Vandalur. Visitors were kept away from the affected area while teams worked to secure the animal.',
              'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=80',
              'environment', 'PUBLISHED', TRUE, FALSE, NULL),
             ('Virat Kohli reaches another ODI milestone', 'virat-kohli-odi-milestone',
              'Virat Kohli added another landmark performance to his one-day international career.',
              'Virat Kohli continued his prolific record in one-day international cricket with another major batting milestone. The innings drew attention from fans and analysts as India continued its international campaign.',
              'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80',
              'sports', 'PUBLISHED', TRUE, TRUE, NULL),
             ('Sri Lankan President invited for India Republic Day 2027', 'sri-lanka-president-republic-day-invite-2027',
              'India has extended an invitation to Sri Lanka’s President for the 2027 Republic Day celebrations.',
              'The invitation is expected to underline diplomatic engagement between India and Sri Lanka. Further details of the visit and official programme are expected through government announcements.',
              'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80',
              'politics', 'PUBLISHED', FALSE, FALSE, NULL),
             ('Schools in Uttar Pradesh announce holiday notice', 'up-schools-holiday-notice-december-2026',
              'Schools have issued local holiday information for the observance of Guru Tegh Bahadur Shaheedi Diwas.',
              'Parents and students have been advised to confirm the holiday schedule with their respective schools and district education authorities, as local notices may vary.',
              'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
              'education', 'PUBLISHED', FALSE, FALSE, 'UP'),
             ('Rescue operation reported near Zoji La', 'zoji-la-rescue-operation',
              'Authorities are assessing the situation following a reported rescue operation in the Zoji La region.',
              'Emergency teams and local authorities are coordinating in the high-altitude area. Travellers have been advised to follow official traffic and weather advisories before starting their journey.',
              'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
              'national', 'REVIEW', FALSE, FALSE, 'JK'),
             ('Authorities review collision on Delhi’s Kalindi Kunj stretch', 'delhi-kalindi-kunj-collision-review',
              'Officials are reviewing a reported road collision near Kalindi Kunj in Delhi.',
              'The incident is under review by the relevant authorities. Commuters should check official traffic updates for diversions and avoid relying on unverified social media claims.',
              'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80',
              'delhi', 'REVIEW', FALSE, FALSE, 'DL'),
             ('India and US leaders expected to discuss bilateral ties', 'india-us-leaders-bilateral-meeting',
              'A possible meeting between the leaders has drawn attention to trade and strategic cooperation.',
              'Diplomatic engagement between India and the United States remains focused on trade, technology and regional security. The timing and agenda of any meeting should be treated as subject to official confirmation.',
              'https://images.unsplash.com/photo-1520869562399-e772f042f 微信公众号天天中彩票?auto=format&fit=crop&w=1200&q=80',
              'world', 'REVIEW', FALSE, FALSE, NULL),
             ('EU reviews ship-recycling standards and facilities', 'eu-ship-recycling-standards-review',
              'European regulators are examining compliance and sustainability standards for ship recycling.',
              'The review highlights environmental safeguards, worker safety and traceability across the ship-recycling sector. Any approval or certification should be checked against formal regulatory notices.',
              'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80',
              'business', 'SCHEDULED', FALSE, FALSE, 'GJ'),
             ('UGC NET December 2026 examination update', 'ugc-net-december-2026-exam-update',
              'Candidates are advised to follow official NTA notices for examination dates and instructions.',
              'The National Testing Agency publishes examination schedules, admit-card information and candidate instructions through its official website. Applicants should rely on nta.ac.in for confirmed updates.',
              'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
              'education', 'SCHEDULED', FALSE, FALSE, NULL),
             ('Global temperature monitoring keeps focus on climate trends', 'global-temperature-climate-monitoring',
              'Scientists continue to track global temperature indicators and long-term climate patterns.',
              'Climate monitoring agencies combine land, ocean and atmospheric observations to assess changes over time. Monthly estimates can be updated as additional data becomes available.',
              'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
              'science', 'DRAFT', FALSE, FALSE, NULL),
             ('Indian talent featured in annual emerging-leaders spotlight', 'indian-talent-emerging-leaders-spotlight',
              'An annual international list has highlighted emerging voices across creative and professional fields.',
              'The recognition brings attention to people working across culture, business, technology and public life. Individual profiles and selection details should be checked with the publisher.',
              'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
              'entertainment', 'DRAFT', FALSE, FALSE, NULL)
     ) AS seed(title, slug, summary, body, cover_image_url, category_slug, status, breaking, featured, state_code)
         JOIN categories c ON c.slug = seed.category_slug
WHERE NOT EXISTS (
    SELECT 1 FROM articles existing WHERE existing.slug = seed.slug
);
