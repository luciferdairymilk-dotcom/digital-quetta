-- Digital Quetta — Real Researched Baseline Data (Checked 2026-12-14)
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
  ('BBISE Quetta Board', 'https://bbise.edu.pk/', 'portal', 'education', 'Educational Centers', true, true),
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
  qualification, eligibility, age_limit, application_procedure,
  published_at, deadline, deadline_date, last_checked_at,
  source_name, source_url, source_hash, verification_status,
  is_featured, is_trending, is_breaking, is_published, created_by_ai, image_key
)
values
  (
    'news',
    'Winter Gas Leakage Explosions Injure 13 in Quetta Across Three Neighborhoods',
    'At least 13 residents including women and children suffered burn injuries across three separate household gas leakage explosions in Pashtun Bagh, Sariab, and Nawa Killi.',
    'Emergency teams responded across Quetta after three winter gas leakage incidents in Pashtun Bagh, Sariab, and Nawa Killi left at least 13 people injured with burns. Residents are advised to inspect room heaters, ventilate sleeping quarters, and shut off main valves overnight during winter load swings.',
    'Civic Updates',
    'Quetta Emergency / Civil Hospital Burn Desk',
    'Pashtun Bagh, Sariab & Nawa Killi, Quetta',
    null, null, null, null,
    '2026-12-14', null, null, '2026-12-14T08:00:00Z',
    'Pajhwok / Hospital Reports',
    'https://pajhwok.com/',
    'seed_news_quetta_gas_safety_dec2026',
    'verified',
    true, true, true, true, false, 'emergency'
  ),
  (
    'news',
    '7-Day Anti-Polio Drive Launched Across 41 Balochistan Districts Targeting 2.62M+ Children',
    'Health teams across 41 Balochistan districts launched a seven-day immunization campaign aiming to vaccinate over 2.62 million children under five with tight security coordination.',
    'Provincial health authorities and district administrations initiated a 7-day anti-polio drive covering Quetta and 40 other districts of Balochistan. Mobile teams, fixed centers, and transit vaccination posts are operating across bus terminals, hospitals, and neighborhoods.',
    'Civic Updates',
    'Emergency Operations Centre (EOC) Balochistan',
    'Quetta & 41 Balochistan Districts',
    null, null, null, null,
    '2026-12-12', null, null, '2026-12-14T08:00:00Z',
    'ARY News / EOC Balochistan',
    'https://arynews.tv/',
    'seed_news_polio_41_districts_dec2026',
    'verified',
    false, true, true, true, false, 'health'
  ),
  (
    'news',
    '220kV Guddu–Sibi–Quetta Transmission Breakdown Triggers Power Disruption & Partial Restoration',
    'A major breakdown on the 220kV Guddu–Sibi transmission line disrupted electricity supply to Quetta, Sibi, Pishin, and Chaman before QESCO initiated phased alternative restoration.',
    'High-voltage transmission faults along the 220kV Guddu–Sibi corridor impacted grid supply across Quetta and neighboring districts. QESCO engineers activated alternative grid paths to restore critical feeders including hospitals and water supply stations while repairs continued.',
    'Civic Updates',
    'Quetta Electric Supply Company (QESCO)',
    'Quetta, Sibi, Pishin & Chaman',
    null, null, null, null,
    '2026-12-10', null, null, '2026-12-14T08:00:00Z',
    'ARY News / QESCO',
    'https://www.qesco.com.pk/',
    'seed_news_qesco_220kv_dec2026',
    'verified',
    false, true, true, true, false, 'electricity'
  ),
  (
    'news',
    'Security Forces Rescue 1,000+ Workers After Reko Diq Camp Incident in Chagai District',
    'Joint security forces secured the Reko Diq camp perimeter in Chagai District and safely rescued over 1,000 project personnel during coordinated provincial security operations.',
    'Following an attack on a project camp in Chagai District, Frontier Corps and provincial security units carried out clearance operations and evacuated over 1,000 workers safely while reinforcing regional industrial transport corridors.',
    'Civic Updates',
    'Provincial Security & Chagai Administration',
    'Chagai District / Balochistan',
    null, null, null, null,
    '2026-12-05', null, null, '2026-12-14T08:00:00Z',
    'Dawn / Express Tribune',
    'https://tribune.com.pk/',
    'seed_news_reko_diq_rescue_dec2026',
    'verified',
    false, true, false, true, false, 'gov'
  ),
  (
    'news',
    'CDWP Approves Rs4.651bn Quetta Flyovers & Rs5.04bn Balochistan Youth Skills Program',
    'CDWP cleared Rs4.651 billion for Quetta flyovers at Custom/Ghai Khan Chowk (Sariab Road) & Aalmo Chowk alongside Rs5.04 billion for provincial youth skills.',
    'Chaired by Federal Planning Minister Ahsan Iqbal, CDWP approved the Quetta Flyovers & Traffic Management Project (50:50 federal-provincial cost sharing) targeting bottleneck interchanges on Sariab Road and Aalmo Chowk, alongside Rs5.04 billion for the Balochistan Youth Skills and Employment Program.',
    'Infrastructure',
    'Central Development Working Party (CDWP)',
    'Sariab Road & Aalmo Chowk, Quetta',
    null, null, null, null,
    null, null, null, '2026-12-14T08:00:00Z',
    'ProPakistani / Planning Commission',
    'https://propakistani.pk/',
    'seed_news_cdwp_quetta_flyovers_2026',
    'unconfirmed_date',
    false, false, false, true, false, 'traffic'
  ),
  (
    'news',
    'PCB Talent Hunt Regional Cricket Final Hosted at Bugti Stadium, Quetta',
    'Regional school and youth teams from Usta Muhammad and Chaman competed in the Balochistan Talent Hunt final at Quetta''s historic Bugti Stadium.',
    'Pakistan Cricket Board grassroots selectors hosted regional school finalists at Bugti Stadium in Quetta, showcasing emerging Balochistan talent across batting, pace bowling, and fielding disciplines.',
    'Culture',
    'Pakistan Cricket Board (PCB)',
    'Bugti Stadium, Quetta',
    null, null, null, null,
    null, null, null, '2026-12-14T08:00:00Z',
    'PCB Official',
    'https://www.pcb.com.pk/',
    'seed_news_bugti_cricket_2026',
    'unconfirmed_date',
    false, false, false, true, false, 'sports'
  ),
  (
    'job',
    'BPSC Consolidated Advertisement No. 10/2026 — 73 BPS-17 Provincial Vacancies',
    'Balochistan Public Service Commission opened 73 regular BPS-17 posts across Health, Social Welfare, C&W, PP&H, Urban Planning, and Environment departments.',
    'Issued December 8, 2026, BPSC Advt. 10/2026 invites online applications from Balochistan domicile holders for Pharmacist, Drug Inspector, Drug Analyst, Audiologist, Tutor/Head Nurse, SDO/Assistant Director (Civil & Mechanical), Speech Therapist, and Urban Planning roles.',
    'Government Jobs',
    'Balochistan Public Service Commission (BPSC)',
    'Quetta & Balochistan Divisions',
    'Pharm-D, MBBS/BDS, BSc Engineering (Civil/Mech), BS/Master per post',
    'Local/Domicile of Balochistan (Zonal & provincial merit quotas apply)',
    '18–28 / 21–30 years (+ provincial age relaxation per BPSC rules)',
    'Apply online via www.bpsc.gob.pk and submit prescribed Treasury Challan before closing date.',
    '2026-12-08', '2027-01-12', '2027-01-12', '2026-12-14T08:00:00Z',
    'BPSC Official Portal',
    'https://www.bpsc.gob.pk/',
    'seed_job_bpsc_advt_10_2026',
    'verified',
    true, true, true, true, false, 'jobs'
  ),
  (
    'job',
    'FBR / Pakistan Customs Enforcement Balochistan Quota — 57 Regular Posts (NJP)',
    'Federal Board of Revenue invited Balochistan-domicile applications via National Job Portal for 57 regular posts (BPS-01 to BPS-14) in Quetta & Gadani Collectorates.',
    'Advertised on the National Job Portal (njp.gov.pk), Collectorate of Customs Enforcement Quetta/Gadani is recruiting Data Entry Operators (BPS-14), Stenotypists (BPS-14), UDC (BPS-13), LDC (BPS-11), Wireless Operators (BPS-09), Drivers (BPS-04), and BPS-01 support staff.',
    'Federal / Forces',
    'FBR / Collectorate of Customs Enforcement Quetta',
    'Quetta & Gadani (Balochistan Quota)',
    'Primary, Matric, Intermediate, or Bachelor depending on BPS post',
    'Balochistan domicile holders matching post skill test requirements',
    '18–25 / 18–30 years (+5 years general age relaxation per federal rules)',
    'Submit online application via National Job Portal (https://njp.gov.pk/) before December 20, 2026.',
    '2026-12-05', '2026-12-20', '2026-12-20', '2026-12-14T08:00:00Z',
    'National Job Portal (NJP)',
    'https://njp.gov.pk/',
    'seed_job_fbr_customs_njp_dec2026',
    'verified',
    true, true, true, true, false, 'jobs'
  ),
  (
    'job',
    'Airports Security Force (ASF) Official Online Recruitment Portal',
    'Official federal recruitment portal for Assistant Director, Inspector, ASI, and Corporal posts serving civil airports including Quetta International Airport.',
    'Candidates interested in aviation security roles can check open recruitment cycles, eligibility requirements, physical test schedules, and registration slips on the official ASF recruitment portal.',
    'Federal / Forces',
    'Airports Security Force (ASF)',
    'Quetta Airport Station & Nationwide',
    'Matric, Intermediate, or Bachelor depending on rank',
    'Pakistani citizens meeting age & physical criteria in active notices',
    'Check active notice on joinasf.gov.pk',
    'Register online on joinasf.gov.pk only during officially open recruitment windows.',
    null, 'Check active recruitment cycle', null, '2026-12-14T08:00:00Z',
    'Join ASF Official Portal',
    'https://joinasf.gov.pk/',
    'seed_job_asf_recruitment_portal',
    'unconfirmed_date',
    false, false, false, true, false, 'jobs'
  ),
  (
    'education',
    'BUITEMS Quetta Admissions & 50% Merit Fee Waiver Tracks (OAS)',
    'BUITEMS OAS processes undergraduate & graduate admissions with 50% merit tuition waivers on select engineering & science programs plus 25–100% need concessions.',
    'Balochistan University of Information Technology, Engineering and Management Sciences (BUITEMS) processes applications via oas.buitms.edu.pk and offers 50% merit tuition fee waivers on selected tracks (Mining, Geological, Textile, Physics, Chemistry, Math, Fine Arts) alongside UA&FA need aid.',
    'Universities',
    'BUITEMS Quetta',
    'Takatu & City Campuses, Quetta',
    'FSc / A-Level / BS per degree track',
    'Merit & entry test criteria per BUITEMS prospectus',
    null, 'Apply online through https://oas.buitms.edu.pk/',
    null, 'Check Spring/Fall schedule on OAS', null, '2026-12-14T08:00:00Z',
    'BUITEMS Admissions Portal',
    'https://oas.buitms.edu.pk/',
    'seed_edu_buitems_oas',
    'verified',
    true, true, false, true, false, 'education'
  ),
  (
    'education',
    'BBISE Quetta Board 2026 SSC/HSSC Results, Digital DMCs & Recounting Portal',
    'Board of Intermediate & Secondary Education (BISE) Quetta online services for 2026 HSSC/SSC result gazettes, verification, digital DMCs, and paper re-checking.',
    'Students across Quetta and affiliated Balochistan districts can verify 2026 Matric (SSC) and Intermediate (HSSC) results, apply for paper recounting, request migration certificates, and download official circulars via bbise.edu.pk.',
    'Educational Centers',
    'BISE Quetta (BBISE)',
    'Samungli Road, Quetta',
    'SSC (Matric) & HSSC (Intermediate) Candidates',
    'Regular & Private candidates registered with BBISE Quetta',
    null, 'Check roll number results, DMCs, and challans online via https://bbise.edu.pk/',
    '2026-11-01', 'Ongoing Portal Services', null, '2026-12-14T08:00:00Z',
    'BBISE Quetta Official',
    'https://bbise.edu.pk/',
    'seed_edu_bbise_quetta_2026',
    'verified',
    false, true, true, true, false, 'education'
  ),
  (
    'scholarship',
    'Balochistan Education Endowment Fund (BEEF) 2026 Merit & Need Scholarships',
    'Provincial endowment scholarships for Balochistan students across SBBFFSP, Merit-cum-Need BS/MS/PhD, ADE, and CM Martyrs Memorial fully funded tracks.',
    'Managed by the Government of Balochistan, BEEF funds fully funded scholarships for district toppers (SBBFFSP), Merit-cum-Need university grants, CM Martyrs Memorial / SPS scholarships, and Oxford Pakistan Programme collaborations.',
    'Provincial Scholarships',
    'Balochistan Education Endowment Fund (BEEF)',
    'Quetta & All Balochistan Districts',
    'Matric, Intermediate, ADE, BS, MS & PhD depending on scheme',
    'Local/Domicile of Balochistan meeting scheme merit & income criteria',
    null, 'Download forms and check active open cycles at https://beef.org.pk/',
    null, 'Check open 2026–27 scheme window', null, '2026-12-14T08:00:00Z',
    'BEEF Official Website',
    'https://beef.org.pk/',
    'seed_schol_beef_official',
    'verified',
    true, true, false, true, false, 'education'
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
    null, 'Submit applications via https://scholarship.hec.gov.pk/',
    null, 'Varies by scholarship call', null, '2026-12-14T08:00:00Z',
    'HEC Scholarship Portal',
    'https://scholarship.hec.gov.pk/',
    'seed_schol_hec_official',
    'verified',
    false, true, false, true, false, 'education'
  ),
  (
    'announcement',
    'QESCO Electricity Billing, Load Management & New Connection Services',
    'Official portal for Quetta Electric Supply Company covering duplicate bills, feeder schedules, and customer service inquiries across Balochistan.',
    'Residents across Quetta and Balochistan (excluding Lasbela) can check duplicate electricity bills, outage schedules, and new connection procedures via QESCO and PITC services.',
    'Utilities',
    'Quetta Electric Supply Company (QESCO)',
    'Quetta, Balochistan',
    null, null, null, null,
    null, null, null, '2026-12-14T08:00:00Z',
    'QESCO Official Website',
    'https://www.qesco.com.pk/',
    'seed_ann_qesco_official',
    'verified',
    false, false, false, true, false, 'electricity'
  )
on conflict (source_hash) do nothing;

insert into public.locations (id, name, category, description, address, area, latitude, longitude, opening_hours, contact_number, source_name, source_url, image_key, is_featured)
values
  ('loc_hanna_lake', 'Hanna Lake', 'Tourist Attractions', 'Quetta''s iconic turquoise mountain reservoir located roughly 18 km east of the city center, popular for lakeside picnics, boating, and mountain views.', 'Hanna Valley, approx. 18 km east of Quetta', 'Hanna Valley', 30.2583, 67.0972, 'Daylight hours', null, 'Serena / Mulk Travel Guide', 'https://www.serenahotels.com/quetta', 'hanna', true),
  ('loc_hazarganji', 'Hazarganji-Chiltan National Park', 'Parks', 'Over 30,000-acre protected sanctuary about 20 km southwest of Quetta protecting the rare Chiltan wild goat (Markhor) and mountain trails.', 'Quetta–Karachi Highway, ~20 km SW of Quetta', 'Chiltan Range', 30.0880, 66.9350, 'Daylight hours', null, 'Visit Silk Road / Wildlife Info', 'https://www.visitsilkroad.org/', 'hero', true),
  ('loc_urak_valley', 'Urak Valley & Wali Tangi Dam', 'Tourist Attractions', 'Lush mountain orchard valley past Hanna Lake famous for apple, apricot, and peach orchards leading toward Wali Tangi Dam.', 'Urak Road, beyond Hanna Lake, Quetta', 'Urak Valley', 30.2735, 67.1750, 'Daylight hours', null, 'Mulk / Serena Travel Guide', 'https://www.serenahotels.com/quetta', 'hanna', false),
  ('loc_geological_museum', 'Quetta Geological Museum', 'Historical Places', 'Geological Survey of Pakistan museum showcasing Balochistan minerals, gemstones, rocks, and prehistoric Baluchitherium fossils.', 'Sariab Road, Quetta', 'Sariab Road', 30.1658, 66.9935, 'Office hours (Mon–Fri)', null, 'Mulk Travel Guide', 'https://www.mulk.pk/', 'heritage', true),
  ('loc_liaquat_bazaar', 'Liaquat Bazaar & Shahrah-e-Iqbal', 'Markets', 'Historic commercial heart of Quetta renowned for Balochi embroidery, carpets, copperware, and Balochistan dry fruits (almonds, pistachios, chilgoza).', 'Liaquat Bazaar / Shahrah-e-Iqbal, Quetta', 'City Center', 30.1842, 67.0021, 'Morning to Evening', null, 'Quetta City Guide', 'https://www.kupi.com/', 'bazaar', false),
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
  ('edu_buitems', 'BUITEMS — Balochistan University of IT, Engineering & Management Sciences', 'Universities', 'Leading public-sector engineering, computing, management, and sciences university in Quetta.', 'Takatu Campus & City Campus, Quetta', 'oas.buitms.edu.pk', 'https://www.buitms.edu.pk/', 'Check OAS Portal', 'Admissions, entry tests, and 50% merit fee waiver notices are published on oas.buitms.edu.pk.', 'BUITEMS Official', 'https://www.buitms.edu.pk/', 'education'),
  ('edu_uob', 'University of Balochistan (UoB)', 'Universities', 'The oldest public university in Balochistan offering BS, Pharm.D, DPT, MA/MSc, MS, and PhD programs.', 'Sariab Road, Quetta', 'uob.edu.pk', 'https://uob.edu.pk/', 'Check Official Notices', 'Admissions schedules, BEEF/PEEF aid, and departmental notices are posted on uob.edu.pk.', 'University of Balochistan', 'https://uob.edu.pk/', 'education'),
  ('edu_sbkwu', 'Sardar Bahadur Khan Women''s University (SBKWU)', 'Universities', 'Dedicated public women''s university in Quetta advancing higher education across sciences, arts, and computing.', 'Brewery Road, Quetta', 'sbkwu.edu.pk', 'https://www.sbkwu.edu.pk/', 'Check SBKWU Portal', 'Check official admissions and merit lists directly at sbkwu.edu.pk.', 'SBKWU Official', 'https://www.sbkwu.edu.pk/', 'education'),
  ('edu_bumhs', 'Bolan University of Medical & Health Sciences (BUMHS)', 'Universities', 'Public medical and health sciences university overseeing MBBS, BDS, nursing, and allied health education.', 'Brewery Road, Quetta', 'bumhs.edu.pk', 'http://www.bumhs.edu.pk/', 'Check BUMHS / PMDC', 'Medical and dental admissions follow official BUMHS and provincial schedules.', 'BUMHS Official', 'http://www.bumhs.edu.pk/', 'education'),
  ('edu_bbise', 'BBISE Quetta — Board of Intermediate & Secondary Education', 'Educational Centers', 'Provincial examination board overseeing Matric (SSC) and Intermediate (HSSC) exams, results, digital DMCs, and recounting.', 'Samungli Road, Quetta', 'bbise.edu.pk', 'https://bbise.edu.pk/', 'Results & Portal Active', '2026 SSC/HSSC result gazettes, digital DMCs, and rechecking forms are available at bbise.edu.pk.', 'BBISE Quetta Official', 'https://bbise.edu.pk/', 'education')
on conflict (id) do nothing;

insert into public.businesses (id, name, category, description, address, contact_number, opening_hours, website_or_social, latitude, longitude, source_name, source_url, image_key, is_featured)
values
  ('biz_serena', 'Quetta Serena Hotel', 'Hotels', 'Flagship 5-star regional hospitality property on Shahrah-e-Zarghoon offering dining, rooms, health club, and conference spaces.', 'Shahrah-e-Zarghoon (Zarghun Road), Quetta 87300', '+92 81 2820071', '24 Hours', 'https://www.serenahotels.com/quetta', 30.1981, 67.0152, 'Serena Hotels Official', 'https://www.serenahotels.com/quetta', 'heritage', true),
  ('biz_lehri_sajji', 'Lehri Sajji House', 'Restaurants', 'Well-known Quetta dining spot famous for traditional Balochi sajji and roasted specialties across central branches.', 'Prince Road / Jinnah Road / Sariab Road, Quetta', '+92 307 3737866 / +92 81 2444412', 'Lunch to Late Evening', 'https://www.foodpanda.pk/', 30.1865, 67.0018, 'Local Quetta Food Directories', 'https://www.truequetta.com/', 'bazaar', true),
  ('biz_usmania', 'Usmania Restaurant Quetta', 'Restaurants', 'Established family restaurant serving Pakistani, BBQ, and traditional dishes with branches on Khojak Road and Airport Road.', 'Khojak Road (Old Pishin Stop), Model Town, Quetta', '+92 333 1170216 / +92 81 2829629', '12:00 PM – Midnight', 'https://www.foodpanda.pk/', 30.1942, 67.0112, 'Local Quetta Food Directories', 'https://www.truequetta.com/', 'bazaar', true)
on conflict (id) do nothing;
