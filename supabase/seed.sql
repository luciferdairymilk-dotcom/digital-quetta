-- Digital Quetta — Real Researched Baseline Data (Checked 2026-12-13)
-- Every entry cites a real Quetta/Balochistan institution, portal, or published report.
-- Dynamic dates/deadlines that depend on current portal notices are honestly flagged.

insert into public.trusted_sources (name, url, source_type, default_kind, default_category, auto_publish, enabled)
values
  ('Balochistan Public Service Commission (BPSC)', 'https://www.bpsc.gob.pk/', 'portal', 'job', 'Government Jobs', true, true),
  ('Federal Public Service Commission (FPSC)', 'https://www.fpsc.gov.pk/', 'portal', 'job', 'Federal / Forces', true, true),
  ('National Job Portal (NJP Pakistan)', 'https://njp.gov.pk/', 'portal', 'job', 'Government Jobs', false, true),
  ('BUITEMS Official Admissions & Notices', 'https://www.buitms.edu.pk/', 'portal', 'education', 'Universities', true, true),
  ('University of Balochistan (UoB)', 'https://uob.edu.pk/', 'portal', 'education', 'Universities', true, true),
  ('Sardar Bahadur Khan Women''s University (SBKWU)', 'https://www.sbkwu.edu.pk/', 'portal', 'education', 'Universities', true, true),
  ('Bolan University of Medical & Health Sciences (BUMHS)', 'http://www.bumhs.edu.pk/', 'portal', 'education', 'Universities', true, true),
  ('Balochistan Education Endowment Fund (BEEF)', 'https://beef.org.pk/', 'portal', 'scholarship', 'Provincial Scholarships', true, true),
  ('HEC Scholarship Portal', 'https://scholarship.hec.gov.pk/', 'portal', 'scholarship', 'National Scholarships', true, true),
  ('Airports Security Force (ASF) Recruitment', 'https://joinasf.gov.pk/', 'portal', 'job', 'Federal / Forces', false, true),
  ('Balochistan Police Portal', 'https://www.balochistanpolice.gov.pk/', 'portal', 'announcement', 'Emergency Alerts', false, true),
  ('MERC 1122 Balochistan Emergency Response', 'https://erc1122.com.pk/', 'portal', 'announcement', 'Emergency Alerts', true, true),
  ('PDMA Balochistan Disaster Management', 'https://pdma.gob.pk/', 'portal', 'announcement', 'Emergency Alerts', true, true),
  ('QESCO Quetta Electric Supply', 'https://www.qesco.com.pk/', 'portal', 'announcement', 'Electricity', true, true),
  ('Government of Balochistan', 'https://balochistan.gov.pk/', 'portal', 'announcement', 'Government Notices', false, true),
  ('Pakistan Meteorological Department (PMD)', 'https://www.pmd.gov.pk/', 'portal', 'announcement', 'Weather', true, true),
  ('National Highways & Motorway Police (NHMP)', 'https://nhmp.gov.pk/', 'portal', 'announcement', 'Traffic', true, true),
  ('Dawn Pakistan News RSS', 'https://www.dawn.com/feeds/home', 'rss', 'news', 'News', false, true),
  ('The Express Tribune Pakistan RSS', 'https://tribune.com.pk/feed/home', 'rss', 'news', 'News', false, true),
  ('ProPakistani Tech & Business Feed', 'https://propakistani.pk/feed/', 'rss', 'news', 'Technology', false, true)
on conflict (url) do nothing;

insert into public.city_updates (
  kind, title, summary, body, category, organization, location,
  qualification, eligibility, published_at, deadline, last_checked_at,
  source_name, source_url, source_hash, verification_status,
  is_featured, is_trending, is_published, created_by_ai, image_key
)
values
  (
    'news',
    'CDWP Approves Rs4.651bn Quetta Flyovers and Rs5.04bn Balochistan Skills Program',
    'The Central Development Working Party approved Rs4.651 billion for Quetta flyovers at Custom/Ghai Khan Chowk (Sariab Road) and Aalmo Chowk alongside Rs5.04 billion for Balochistan youth skills and employment.',
    'Approved by the Central Development Working Party (CDWP) chaired by Federal Planning Minister Ahsan Iqbal, the Quetta Flyovers & Traffic Management Project (Rs4.651 billion on a 50:50 federal-provincial cost-sharing basis) targets major congestion points including Custom/Ghai Khan Chowk on Sariab Road and Aalmo Chowk. The meeting also approved Rs5.04 billion for the revised Balochistan Youth Skills and Employment Program.',
    'Infrastructure',
    'Central Development Working Party (CDWP)',
    'Quetta, Balochistan',
    null, null,
    null, null, '2026-12-13T08:25:00Z',
    'ProPakistani / Samaa / The Nation',
    'https://propakistani.pk/',
    'seed_news_cdwp_quetta_flyovers_2026',
    'unconfirmed_date',
    true, true, true, false, 'heritage'
  ),
  (
    'job',
    'Balochistan Public Service Commission (BPSC) Provincial Recruitment Portal (BPS-16 to BPS-21)',
    'Official portal for Balochistan provincial civil service, lecturer, medical officer, and departmental vacancies with online application and syllabus downloads.',
    'BPSC conducts competitive examinations, screening tests, and interviews for BPS-16 to BPS-21 posts across Balochistan government departments. Applicants apply online through the official BPSC portal, download roll number slips, and track interview programs.',
    'Government Jobs',
    'Balochistan Public Service Commission (BPSC)',
    'Samungli Road, Quetta',
    'Varies by advertisement (typically Bachelor/Master BPS-16+)',
    'Balochistan domicile holders per active BPSC advertisement',
    null, 'Check active BPSC advertisements', '2026-12-13T08:25:00Z',
    'BPSC Official Portal',
    'https://www.bpsc.gob.pk/',
    'seed_job_bpsc_official_portal',
    'verified',
    true, true, true, false, 'heritage'
  ),
  (
    'job',
    'Airports Security Force (ASF) Online Recruitment Portal',
    'Official federal recruitment portal for Assistant Director, Inspector, ASI, and Corporal posts serving civil airports including Quetta International Airport.',
    'Candidates interested in aviation security roles can check open recruitment cycles, eligibility requirements, physical test schedules, and registration slips on the official ASF recruitment portal.',
    'Federal / Forces',
    'Airports Security Force (ASF)',
    'Pakistan / Quetta Airport Station',
    'Matric, Intermediate, or Bachelor depending on rank',
    'Pakistani citizens meeting age & physical criteria in active notices',
    null, 'Check active recruitment cycle', '2026-12-13T08:25:00Z',
    'Join ASF Official Portal',
    'https://joinasf.gov.pk/',
    'seed_job_asf_recruitment_portal',
    'unconfirmed_date',
    false, false, true, false, 'hero'
  ),
  (
    'education',
    'BUITEMS Quetta Online Admissions & Entry Test Portal',
    'Official admissions portal for BS, MS/MPhil, and PhD programs across Engineering, IT, Management Sciences, Life Sciences, and Arts at BUITEMS.',
    'Balochistan University of Information Technology, Engineering and Management Sciences (BUITEMS) processes undergraduate and graduate applications online through oas.buitms.edu.pk, with entry test and merit list updates posted on the official site.',
    'Universities',
    'BUITEMS Quetta',
    'Takatu & City Campuses, Quetta',
    'FSc / A-Level / BS per degree track',
    'Merit & entry test criteria per BUITEMS prospectus',
    null, 'Check Fall/Spring schedule on OAS', '2026-12-13T08:25:00Z',
    'BUITEMS Admissions Portal',
    'https://oas.buitms.edu.pk/',
    'seed_edu_buitms_oas',
    'verified',
    true, true, true, false, 'education'
  ),
  (
    'scholarship',
    'Balochistan Education Endowment Fund (BEEF) Merit & Need Scholarships',
    'Provincial endowment scholarships for Balochistan students across school, college, university, district topper awards, and graduate tracks.',
    'Managed by the Government of Balochistan, BEEF funds fully funded scholarships for district toppers, merit/need-based university support, and specialized programs such as the Chief Minister Merit Scholarships and Oxford Pakistan Programme collaborations.',
    'Provincial Scholarships',
    'Balochistan Education Endowment Fund (BEEF)',
    'Quetta / All Balochistan Districts',
    'Matric, Intermediate, Undergraduate, MS/PhD depending on scheme',
    'Local/Domicile of Balochistan meeting scheme merit & income criteria',
    null, 'Check open scholarship window', '2026-12-13T08:25:00Z',
    'BEEF Official Website',
    'https://beef.org.pk/',
    'seed_schol_beef_official',
    'verified',
    true, true, true, false, 'education'
  ),
  (
    'scholarship',
    'HEC National, Need-Based & Foreign Scholarship Portal',
    'Centralized Higher Education Commission portal for Pakistani students applying to Need-Based Scholarships, bilateral foreign awards, and youth schemes.',
    'Students enrolled in HEC-recognized universities in Quetta (including BUITEMS, UoB, SBKWU, and BUMHS) can monitor active local and international scholarship calls via scholarship.hec.gov.pk.',
    'National Scholarships',
    'Higher Education Commission (HEC) Pakistan',
    'Quetta & Nationwide',
    'Undergraduate, MS/MPhil, or PhD',
    'Pakistani / AJK nationals per individual HEC call',
    null, 'Varies by scholarship call', '2026-12-13T08:25:00Z',
    'HEC Scholarship Portal',
    'https://scholarship.hec.gov.pk/',
    'seed_schol_hec_official',
    'verified',
    false, true, true, false, 'education'
  ),
  (
    'announcement',
    'QESCO Electricity Billing, Load Management & New Connection Services',
    'Official portal for Quetta Electric Supply Company covering duplicate bills, feeder schedules, and customer service inquiries across Balochistan.',
    'Residents across Quetta and Balochistan (excluding Lasbela) can check duplicate electricity bills, outage schedules, and new connection procedures via QESCO and PITC services.',
    'Utilities',
    'Quetta Electric Supply Company (QESCO)',
    'Quetta, Balochistan',
    null, null,
    null, null, '2026-12-13T08:25:00Z',
    'QESCO Official Website',
    'https://www.qesco.com.pk/',
    'seed_ann_qesco_official',
    'verified',
    false, false, true, false, 'heritage'
  )
on conflict (source_hash) do nothing;

insert into public.locations (id, name, category, description, address, area, latitude, longitude, opening_hours, contact_number, source_name, source_url, image_key, is_featured)
values
  ('loc_hanna_lake', 'Hanna Lake', 'Tourist Attractions', 'Quetta''s iconic turquoise mountain reservoir located roughly 18 km east of the city center, popular for lakeside picnics, boating, and mountain views.', 'Hanna Valley, approx. 18 km east of Quetta', 'Hanna Valley', 30.2583, 67.0972, 'Daylight hours', null, 'Serena / Mulk Travel Guide', 'https://www.serenahotels.com/quetta', 'hanna', true),
  ('loc_hazarganji', 'Hazarganji-Chiltan National Park', 'Parks', 'Over 30,000-acre protected sanctuary about 20 km southwest of Quetta protecting the rare Chiltan wild goat (Markhor) and mountain trails.', 'Quetta–Karachi Highway, ~20 km SW of Quetta', 'Chiltan Range', 30.0880, 66.9350, 'Daylight hours', null, 'Visit Silk Road / Wildlife Info', 'https://www.visitsilkroad.org/', 'hero', true),
  ('loc_urak_valley', 'Urak Valley & Wali Tangi Dam', 'Tourist Attractions', 'Lush mountain orchard valley past Hanna Lake famous for apple, apricot, and peach orchards leading toward Wali Tangi Dam.', 'Urak Road, beyond Hanna Lake, Quetta', 'Urak Valley', 30.2735, 67.1750, 'Daylight hours', null, 'Mulk / Serena Travel Guide', 'https://www.serenahotels.com/quetta', 'hanna', false),
  ('loc_geological_museum', 'Quetta Geological Museum', 'Historical Places', 'Geological Survey of Pakistan museum showcasing Balochistan minerals, gemstones, rocks, and prehistoric Baluchitherium fossils.', 'Sariab Road, Quetta', 'Sariab Road', 30.1658, 66.9935, 'Office hours (Mon–Fri)', null, 'Mulk Travel Guide', 'https://www.mulk.pk/', 'heritage', true),
  ('loc_liaquat_bazaar', 'Liaquat Bazaar & Shahrah-e-Iqbal', 'Markets', 'Historic commercial heart of Quetta renowned for Balochi embroidery, carpets, copperware, and Balochistan dry fruits (almonds, pistachios, chilgoza).', 'Liaquat Bazaar / Shahrah-e-Iqbal, Quetta', 'City Center', 30.1842, 67.0021, 'Morning to Evening', null, 'Quetta City Guide', 'https://www.kupi.com/', 'heritage', false),
  ('loc_serena_hotel', 'Quetta Serena Hotel', 'Hotels', 'Premier landmark hotel on Shahrah-e-Zarghoon featuring Balochi architectural motifs, landscaped gardens, dining, and conference facilities.', 'Shahrah-e-Zarghoon (Zarghun Road), Quetta 87300', 'Zarghoon Road', 30.1981, 67.0152, '24 Hours', '+92 81 2820071', 'Serena Hotels Official', 'https://www.serenahotels.com/quetta', 'heritage', true)
on conflict (id) do nothing;

insert into public.emergency_services (id, name, category, description, address, phone, availability, is_24_hours, source_name, source_url)
values
  ('emg_rescue_1122', 'Rescue 1122 / MERC 1122 Balochistan', 'Rescue Services', '24/7 pre-hospital medical emergency, trauma response, highway rescue, and ambulance coordination across Balochistan.', 'Quetta Regional Office, Balochistan', '1122 (Office: 081-2863956)', '24/7 Emergency Response', true, 'MERC 1122 / PPHI Balochistan', 'https://erc1122.com.pk/'),
  ('emg_sandeman', 'Sandeman Provincial Hospital (Civil Hospital Quetta)', 'Hospitals', 'Major government teaching and referral hospital in central Quetta with a 24/7 emergency and trauma department.', 'Jinnah Road / Central Quetta', '081-9203162 / 0311-1222398', '24/7 Emergency & Trauma', true, 'Government of Balochistan / PGMI', 'https://balochistan.gov.pk/'),
  ('emg_bmch', 'Bolan Medical Complex Hospital (BMCH)', 'Hospitals', 'One of Balochistan''s largest tertiary teaching and referral hospitals with a 24/7 emergency complex on Brewery Road.', 'Brewery Road, Quetta', '081-9202410 / 0311-1222398', '24/7 Emergency Complex', true, 'Government of Balochistan', 'https://balochistan.gov.pk/'),
  ('emg_trauma_center', 'Shaheed Benazir Bhutto Trauma & Emergency Center', 'Emergency Services', 'Specialized public trauma and emergency care facility inside Quetta.', 'Quetta, Balochistan', 'Verify via 1122 / Civil Hospital', '24/7 Trauma Care', true, 'Government of Balochistan', 'https://balochistan.gov.pk/'),
  ('emg_balochistan_police', 'Balochistan Police Citizen Services', 'Police Stations', 'Provincial law enforcement portal offering emergency helpline (15), station info, driving license, and citizen complaint services.', 'Quetta, Balochistan', '15', '24/7 Police Helpline', true, 'Balochistan Police Official', 'https://www.balochistanpolice.gov.pk/')
on conflict (id) do nothing;

insert into public.educational_institutions (id, name, category, description, address, contact_info, website_url, admissions_status, admissions_announcement, source_name, source_url, image_key)
values
  ('edu_buitems', 'BUITEMS — Balochistan University of IT, Engineering & Management Sciences', 'Universities', 'Leading public-sector engineering, computing, management, and sciences university in Quetta.', 'Takatu Campus & City Campus, Quetta', 'oas.buitms.edu.pk', 'https://www.buitms.edu.pk/', 'Check OAS Portal', 'Admissions, entry tests, and merit/need scholarships are published on oas.buitms.edu.pk.', 'BUITEMS Official', 'https://www.buitms.edu.pk/', 'education'),
  ('edu_uob', 'University of Balochistan (UoB)', 'Universities', 'The oldest public university in Balochistan offering BS, Pharm.D, DPT, MA/MSc, MS, and PhD programs.', 'Sariab Road, Quetta', 'uob.edu.pk', 'https://uob.edu.pk/', 'Check Official Notices', 'Admissions schedules, BEEF/PEEF aid, and departmental notices are posted on uob.edu.pk.', 'University of Balochistan', 'https://uob.edu.pk/', 'education'),
  ('edu_sbkwu', 'Sardar Bahadur Khan Women''s University (SBKWU)', 'Universities', 'Dedicated public women''s university in Quetta advancing higher education across sciences, arts, and computing.', 'Brewery Road, Quetta', 'sbkwu.edu.pk', 'https://www.sbkwu.edu.pk/', 'Check SBKWU Portal', 'Check official admissions and merit lists directly at sbkwu.edu.pk.', 'SBKWU Official', 'https://www.sbkwu.edu.pk/', 'education'),
  ('edu_bumhs', 'Bolan University of Medical & Health Sciences (BUMHS)', 'Universities', 'Public medical and health sciences university overseeing MBBS, BDS, nursing, and allied health education.', 'Brewery Road, Quetta', 'bumhs.edu.pk', 'http://www.bumhs.edu.pk/', 'Check BUMHS / PMDC', 'Medical and dental admissions follow official BUMHS and provincial schedules.', 'BUMHS Official', 'http://www.bumhs.edu.pk/', 'education')
on conflict (id) do nothing;

insert into public.businesses (id, name, category, description, address, contact_number, opening_hours, website_or_social, latitude, longitude, source_name, source_url, image_key, is_featured)
values
  ('biz_serena', 'Quetta Serena Hotel', 'Hotels', 'Flagship 5-star regional hospitality property on Shahrah-e-Zarghoon offering dining, rooms, health club, and conference spaces.', 'Shahrah-e-Zarghoon (Zarghun Road), Quetta 87300', '+92 81 2820071', '24 Hours', 'https://www.serenahotels.com/quetta', 30.1981, 67.0152, 'Serena Hotels Official', 'https://www.serenahotels.com/quetta', 'heritage', true),
  ('biz_lehri_sajji', 'Lehri Sajji House', 'Restaurants', 'Well-known Quetta dining spot famous for traditional Balochi sajji and roasted specialties across central branches.', 'Prince Road / Jinnah Road / Sariab Road, Quetta', '+92 307 3737866 / +92 81 2444412', 'Lunch to Late Evening', 'https://www.foodpanda.pk/', 30.1865, 67.0018, 'Local Quetta Food Directories', 'https://www.truequetta.com/', 'hero', true),
  ('biz_usmania', 'Usmania Restaurant Quetta', 'Restaurants', 'Established family restaurant serving Pakistani, BBQ, and traditional dishes with branches on Khojak Road and Airport Road.', 'Khojak Road (Old Pishin Stop), Model Town, Quetta', '+92 333 1170216 / +92 81 2829629', '12:00 PM – Midnight', 'https://www.foodpanda.pk/', 30.1942, 67.0112, 'Local Quetta Food Directories', 'https://www.truequetta.com/', 'heritage', true)
on conflict (id) do nothing;
