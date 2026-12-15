package com.example.data.local

import com.example.R
import com.example.data.model.BusinessCategory
import com.example.data.model.CityQuickFact
import com.example.data.model.CityUpdate
import com.example.data.model.EducationCategory
import com.example.data.model.EducationInstitution
import com.example.data.model.EmergencyCategory
import com.example.data.model.EmergencyFacility
import com.example.data.model.ExploreCategory
import com.example.data.model.ExploreLocation
import com.example.data.model.JobCategory
import com.example.data.model.JobListing
import com.example.data.model.LocalBusiness
import com.example.data.model.NewsArticle
import com.example.data.model.NewsCategory
import com.example.data.model.UpdateKind
import com.example.data.model.UsefulAppService
import com.example.data.model.UsefulServiceChannelType
import com.example.data.model.VerificationStatus
import com.example.data.remote.CityDirectoryBundle

/**
 * Real, researched Quetta & Balochistan baseline dataset matching /web and /supabase/seed.sql.
 * Dates/deadlines not confirmed in the verified source are kept null (`UNCONFIRMED_DATE`)
 * rather than fabricated.
 */
object SampleCityDataSource {

    private const val CHECKED_AT = "2026-12-14"

    fun getBundle(
        dataSourceMode: String = "Verified Baseline (Local)",
        lastSyncedAt: String = CHECKED_AT
    ): CityDirectoryBundle {
        val newsList = updates
            .filter { it.kind == UpdateKind.NEWS || it.kind == UpdateKind.ANNOUNCEMENT }
            .map { u ->
                NewsArticle(
                    id = u.id,
                    title = u.title,
                    summary = u.summary,
                    body = u.body,
                    category = when (u.category) {
                        "Infrastructure" -> NewsCategory.INFRASTRUCTURE
                        "Weather & Roads" -> NewsCategory.WEATHER
                        "Education" -> NewsCategory.EDUCATION
                        "Culture" -> NewsCategory.CULTURE
                        "Economy" -> NewsCategory.ECONOMY
                        else -> NewsCategory.CIVIC
                    },
                    publishedDate = u.publishedAt,
                    lastCheckedAt = u.lastCheckedAt,
                    sourceLabel = u.sourceName,
                    sourceUrl = u.sourceUrl,
                    verificationStatus = u.verificationStatus,
                    imageRes = u.imageRes,
                    isFeatured = u.isFeatured,
                    isTrending = u.isTrending
                )
            }

        val jobList = updates
            .filter { it.kind == UpdateKind.JOB }
            .map { u ->
                JobListing(
                    id = u.id,
                    title = u.title,
                    organization = u.organization ?: u.sourceName,
                    category = when (u.category) {
                        "Federal / Forces" -> JobCategory.FEDERAL_FORCES
                        "Private Jobs" -> JobCategory.PRIVATE
                        "Educational" -> JobCategory.EDUCATION
                        "Internships" -> JobCategory.INTERNSHIPS
                        "Local Vacancies" -> JobCategory.LOCAL_VACANCIES
                        else -> JobCategory.GOVERNMENT
                    },
                    location = u.location,
                    qualification = u.qualification ?: "Check official notice",
                    eligibility = u.eligibility,
                    ageLimit = u.ageLimit,
                    applicationProcedure = u.applicationProcedure,
                    deadline = u.deadline,
                    lastCheckedAt = u.lastCheckedAt,
                    description = u.body,
                    sourceName = u.sourceName,
                    applicationUrl = u.sourceUrl,
                    employmentType = if (u.verificationStatus == VerificationStatus.EXPIRED) {
                        "Archived / Closed"
                    } else {
                        "Official Portal"
                    },
                    verificationStatus = u.verificationStatus,
                    isTrending = u.isTrending
                )
            }

        val scholarshipList = updates.filter { it.kind == UpdateKind.SCHOLARSHIP }

        return CityDirectoryBundle(
            updates = updates,
            locations = locations,
            emergencyFacilities = emergencyFacilities,
            news = newsList,
            institutions = institutions,
            jobs = jobList,
            scholarships = scholarshipList,
            businesses = localBusinesses,
            cityFacts = cityFacts,
            dataSourceMode = dataSourceMode,
            lastSyncedAt = lastSyncedAt
        )
    }

    val cityFacts = listOf(
        CityQuickFact(
            id = "fact_elevation",
            title = "Elevation",
            value = "1,680 m",
            subtitle = "Surrounded by Chiltan, Takatu & Zarghoon peaks"
        ),
        CityQuickFact(
            id = "fact_climate",
            title = "Climate",
            value = "Semi-Arid",
            subtitle = "Crisp winters, dry pleasant mountain summers"
        ),
        CityQuickFact(
            id = "fact_heritage",
            title = "Known As",
            value = "Fruit Garden",
            subtitle = "Orchards, dry fruits & historic mountain passes"
        ),
        CityQuickFact(
            id = "fact_region",
            title = "Province",
            value = "Balochistan",
            subtitle = "Provincial capital & regional civic hub"
        )
    )

    val updates = listOf(
        CityUpdate(
            id = "upd_quetta_gas_safety_dec2026",
            kind = UpdateKind.NEWS,
            title = "Winter Gas Leakage Explosions Injure 13 in Quetta Across Three Neighborhoods",
            summary = "At least 13 residents including women and children suffered burn injuries across three separate household gas leakage explosions in Pashtun Bagh, Sariab, and Nawa Killi.",
            body = "Emergency response teams and hospital burn units in Quetta treated at least 13 injured citizens following three winter gas leakage explosions in Pashtun Bagh, Sariab, and Nawa Killi. Citizens are advised to check gas heaters, ensure ventilation, and shut off main valves overnight.",
            category = "Civic Updates",
            organization = "Quetta Emergency & Civil Hospital Burn Desk",
            location = "Pashtun Bagh, Sariab & Nawa Killi, Quetta",
            qualification = null,
            eligibility = null,
            publishedAt = "2026-12-14",
            deadline = null,
            lastCheckedAt = CHECKED_AT,
            sourceName = "Pajhwok / Hospital Reports",
            sourceUrl = "https://pajhwok.com/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = true,
            isTrending = true,
            isBreaking = true,
            createdByAi = false,
            imageRes = R.drawable.poster_emergency
        ),
        CityUpdate(
            id = "upd_polio_41_districts_dec2026",
            kind = UpdateKind.NEWS,
            title = "7-Day Anti-Polio Drive Launched Across 41 Balochistan Districts Targeting 2.62M+ Children",
            summary = "Provincial health teams launched a week-long immunization campaign across Quetta and 40 districts aiming to vaccinate over 2.62 million children under age five.",
            body = "The Emergency Operations Centre (EOC) Balochistan deployed mobile vaccination teams, fixed hospital counters, and transit booths across 41 districts to vaccinate over 2.62 million children under security coordination.",
            category = "Civic Updates",
            organization = "Emergency Operations Centre (EOC) Balochistan",
            location = "Quetta & 41 Balochistan Districts",
            qualification = null,
            eligibility = null,
            publishedAt = "2026-12-12",
            deadline = null,
            lastCheckedAt = CHECKED_AT,
            sourceName = "ARY News / EOC Balochistan",
            sourceUrl = "https://arynews.tv/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = true,
            isTrending = true,
            isBreaking = true,
            createdByAi = false,
            imageRes = R.drawable.editorial_health_clinic
        ),
        CityUpdate(
            id = "upd_qesco_220kv_dec2026",
            kind = UpdateKind.NEWS,
            title = "220kV Guddu–Sibi–Quetta Transmission Breakdown Triggers Power Disruption & Phased Restoration",
            summary = "A high-voltage fault along the 220kV Guddu–Sibi transmission line interrupted power to Quetta, Sibi, Pishin, and Chaman before QESCO routed phased restoration.",
            body = "Power supply across Quetta and neighboring districts faced major outages after a breakdown on the 220kV Guddu–Sibi line. QESCO engineers prioritized critical hospital and municipal water feeders via alternative grid circuits.",
            category = "Civic Updates",
            organization = "Quetta Electric Supply Company (QESCO)",
            location = "Quetta, Sibi, Pishin & Chaman",
            qualification = null,
            eligibility = null,
            publishedAt = "2026-12-10",
            deadline = null,
            lastCheckedAt = CHECKED_AT,
            sourceName = "ARY News / QESCO Official",
            sourceUrl = "https://www.qesco.com.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = false,
            isTrending = true,
            isBreaking = true,
            createdByAi = false,
            imageRes = R.drawable.editorial_qesco_grid
        ),
        CityUpdate(
            id = "upd_reko_diq_rescue_dec2026",
            kind = UpdateKind.NEWS,
            title = "Security Forces Rescue 1,000+ Workers After Reko Diq Camp Incident in Chagai District",
            summary = "Joint security units cleared the Reko Diq camp perimeter in Chagai District and safely rescued over 1,000 workers while securing key provincial corridors.",
            body = "Following a Dec 4 security incident in Chagai District, Frontier Corps and provincial forces evacuated over 1,000 workers safely while reinforcing regional industrial corridor protections.",
            category = "Civic Updates",
            organization = "Provincial Security & Chagai Administration",
            location = "Chagai District, Balochistan",
            qualification = null,
            eligibility = null,
            publishedAt = "2026-12-05",
            deadline = null,
            lastCheckedAt = CHECKED_AT,
            sourceName = "Dawn / Express Tribune",
            sourceUrl = "https://tribune.com.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = false,
            isTrending = true,
            isBreaking = false,
            createdByAi = false,
            imageRes = R.drawable.editorial_civic_secretariat
        ),
        CityUpdate(
            id = "upd_cdwp_flyovers_2026",
            kind = UpdateKind.NEWS,
            title = "CDWP Approves Rs4.651bn Quetta Flyovers & Rs5.04bn Balochistan Skills Program",
            summary = "CDWP cleared Rs4.651bn for Quetta flyovers (Custom/Ghai Khan Chowk on Sariab Road & Aalmo Chowk) and Rs5.04bn for Balochistan youth skills and employment.",
            body = "Chaired by Federal Minister Ahsan Iqbal, the Central Development Working Party approved the Quetta Flyovers & Traffic Management Project at Rs4.651 billion (50:50 federal-provincial funding) covering a grade-separated interchange at Custom/Ghai Khan Chowk (Sariab Road) and a flyover at Aalmo Chowk, alongside Rs5.04 billion for the revised Balochistan Youth Skills and Employment Program.",
            category = "Infrastructure",
            organization = "Central Development Working Party (CDWP)",
            location = "Sariab Road & Aalmo Chowk, Quetta",
            qualification = null,
            eligibility = null,
            publishedAt = null,
            deadline = null,
            lastCheckedAt = CHECKED_AT,
            sourceName = "ProPakistani / Samaa / The Nation",
            sourceUrl = "https://propakistani.pk/",
            verificationStatus = VerificationStatus.UNCONFIRMED_DATE,
            isFeatured = true,
            isTrending = true,
            isBreaking = false,
            createdByAi = false,
            imageRes = R.drawable.editorial_infra_flyover
        ),
        CityUpdate(
            id = "upd_bugti_stadium_cricket_2026",
            kind = UpdateKind.NEWS,
            title = "PCB Talent Hunt Regional Cricket Final Hosted at Bugti Stadium, Quetta",
            summary = "Youth school cricket teams from Usta Muhammad and Chaman competed in the Balochistan Talent Hunt regional final at Quetta’s historic Bugti Stadium.",
            body = "Pakistan Cricket Board selectors hosted regional school finalists at Bugti Stadium in Quetta, showcasing emerging Balochistan student cricketers.",
            category = "Culture",
            organization = "Pakistan Cricket Board (PCB)",
            location = "Bugti Stadium, Quetta",
            qualification = null,
            eligibility = null,
            publishedAt = null,
            deadline = null,
            lastCheckedAt = CHECKED_AT,
            sourceName = "Pakistan Cricket Board (PCB)",
            sourceUrl = "https://www.pcb.com.pk/",
            verificationStatus = VerificationStatus.UNCONFIRMED_DATE,
            isFeatured = false,
            isTrending = false,
            isBreaking = false,
            createdByAi = false,
            imageRes = R.drawable.editorial_cricket_quetta
        ),
        CityUpdate(
            id = "upd_qesco_services",
            kind = UpdateKind.ANNOUNCEMENT,
            title = "QESCO Quetta Electricity Billing & Load Management Portal",
            summary = "Official portal for Quetta Electric Supply Company covering duplicate bills, feeder schedules, and new connection procedures across Balochistan.",
            body = "QESCO supplies electricity across Balochistan (excluding Lasbela). Consumers can view billing services, schedules, and connection info at qesco.com.pk.",
            category = "Civic Updates",
            organization = "Quetta Electric Supply Company (QESCO)",
            location = "Quetta, Balochistan",
            qualification = null,
            eligibility = null,
            publishedAt = null,
            deadline = null,
            lastCheckedAt = CHECKED_AT,
            sourceName = "QESCO Official Website",
            sourceUrl = "https://www.qesco.com.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = false,
            isTrending = false,
            isBreaking = false,
            createdByAi = false,
            imageRes = R.drawable.editorial_qesco_grid
        ),
        CityUpdate(
            id = "upd_bpsc_advt_10_2026",
            kind = UpdateKind.JOB,
            title = "BPSC Consolidated Advertisement No. 10/2026 — 73 BPS-17 Provincial Vacancies",
            summary = "Balochistan Public Service Commission opened 73 regular BPS-17 posts across Health, Social Welfare, C&W, PP&H, Urban Planning, and Environment.",
            body = "Issued Dec 8, 2026, BPSC Advt. 10/2026 invites online applications from Balochistan domicile holders for Pharmacist, Drug Inspector, Drug Analyst, Audiologist, Tutor/Head Nurse, SDO/Assistant Director (Civil & Mechanical), Speech Therapist, and Urban Planning positions.",
            category = "Government Jobs",
            organization = "Balochistan Public Service Commission (BPSC)",
            location = "Quetta & Balochistan Divisions",
            qualification = "Pharm-D, MBBS/BDS, BSc Engineering (Civil/Mech), BS/Master per post",
            eligibility = "Local/Domicile of Balochistan (Zonal & provincial merit quotas apply)",
            ageLimit = "18–28 / 21–30 years (+ provincial age relaxation per BPSC rules)",
            applicationProcedure = "Apply online via www.bpsc.gob.pk and submit the prescribed Treasury Challan before January 12, 2027.",
            publishedAt = "2026-12-08",
            deadline = "2027-01-12",
            lastCheckedAt = CHECKED_AT,
            sourceName = "BPSC Official Portal",
            sourceUrl = "https://www.bpsc.gob.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = true,
            isTrending = true,
            isBreaking = true,
            createdByAi = false,
            imageRes = R.drawable.editorial_civic_secretariat
        ),
        CityUpdate(
            id = "upd_fbr_customs_njp_dec2026",
            kind = UpdateKind.JOB,
            title = "FBR / Pakistan Customs Enforcement Balochistan Quota — 57 Regular Posts (NJP)",
            summary = "Collectorate of Customs Enforcement Quetta/Gadani invited Balochistan-domicile applications via NJP for 57 regular posts (BPS-01 to BPS-14).",
            body = "Advertised on National Job Portal (njp.gov.pk), Customs Enforcement Quetta & Gadani is recruiting Data Entry Operators (BPS-14), Stenotypists (BPS-14), UDC (BPS-13), LDC (BPS-11), Wireless Operators (BPS-09), Drivers (BPS-04), and BPS-01 posts.",
            category = "Federal / Forces",
            organization = "FBR / Collectorate of Customs Enforcement Quetta",
            location = "Quetta & Gadani (Balochistan Quota)",
            qualification = "Primary, Matric, Intermediate, or Bachelor depending on BPS post",
            eligibility = "Balochistan domicile holders matching post skill criteria",
            ageLimit = "18–25 / 18–30 years (+5 years federal general relaxation)",
            applicationProcedure = "Submit online application via National Job Portal (njp.gov.pk) before December 20, 2026.",
            publishedAt = "2026-12-05",
            deadline = "2026-12-20",
            lastCheckedAt = CHECKED_AT,
            sourceName = "National Job Portal (NJP)",
            sourceUrl = "https://njp.gov.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = true,
            isTrending = true,
            isBreaking = true,
            createdByAi = false,
            imageRes = R.drawable.editorial_civic_secretariat
        ),
        CityUpdate(
            id = "upd_asf_recruitment_portal",
            kind = UpdateKind.JOB,
            title = "Airports Security Force (ASF) Official Online Recruitment Portal",
            summary = "Federal aviation security recruitment portal covering Assistant Director, Inspector, ASI, and Corporal posts including Quetta Airport postings.",
            body = "Check joinasf.gov.pk directly for active recruitment announcements, physical test slips, and eligibility criteria.",
            category = "Federal / Forces",
            organization = "Airports Security Force (ASF)",
            location = "Quetta International Airport & Nationwide",
            qualification = "Matric, Intermediate, or Bachelor depending on post",
            eligibility = "Pakistani nationals meeting official physical & age standards",
            ageLimit = "Check active notice on joinasf.gov.pk",
            applicationProcedure = "Apply online on joinasf.gov.pk only during active intake batches.",
            publishedAt = null,
            deadline = "Check active notice on joinasf.gov.pk",
            lastCheckedAt = CHECKED_AT,
            sourceName = "Join ASF Official Portal",
            sourceUrl = "https://joinasf.gov.pk/",
            verificationStatus = VerificationStatus.UNCONFIRMED_DATE,
            isFeatured = false,
            isTrending = false,
            isBreaking = false,
            createdByAi = false,
            imageRes = R.drawable.editorial_civic_secretariat
        ),
        CityUpdate(
            id = "upd_bpsc_archived_cycle_2026",
            kind = UpdateKind.JOB,
            title = "Archived Notice: BPSC Earlier Consolidated Advertisement Cycle (Closed)",
            summary = "Previously closed provincial recruitment advertisement kept for shortlisted candidates checking test dates & interview roll numbers.",
            body = "Submissions for earlier closed BPSC cycles are archived; shortlisted candidates should check test/viva notices on bpsc.gob.pk.",
            category = "Government Jobs",
            organization = "Balochistan Public Service Commission (BPSC)",
            location = "Samungli Road, Quetta",
            qualification = "Per original BPSC cycle advertisement",
            eligibility = "Shortlisted candidates awaiting exam/interview schedules",
            ageLimit = "Closed cycle",
            applicationProcedure = "Monitor viva-voce schedules at www.bpsc.gob.pk.",
            publishedAt = null,
            deadline = "Closed (Archive Reference)",
            lastCheckedAt = CHECKED_AT,
            sourceName = "BPSC Official Archive",
            sourceUrl = "https://www.bpsc.gob.pk/",
            verificationStatus = VerificationStatus.EXPIRED,
            isFeatured = false,
            isTrending = false,
            isBreaking = false,
            createdByAi = false,
            imageRes = R.drawable.editorial_civic_secretariat
        ),
        CityUpdate(
            id = "upd_buitems_oas_admissions",
            kind = UpdateKind.EDUCATION,
            title = "BUITEMS Quetta Admissions & 50% Merit Fee Waiver Tracks (OAS)",
            summary = "Official BUITEMS portal for BS, MS/MPhil, and PhD admissions with 50% merit fee waivers on select programs and 25–100% need aid.",
            body = "BUITEMS processes degree applications online via oas.buitms.edu.pk and offers 50% merit tuition fee waivers on selected tracks (Mining, Geological, Textile, Physics, Chemistry, Math, Fine Arts) alongside UA&FA need aid.",
            category = "Universities",
            organization = "BUITEMS Quetta",
            location = "Takatu & City Campuses, Quetta",
            qualification = "FSc / A-Level / BS per degree track",
            eligibility = "Merit & entry test criteria per BUITEMS prospectus",
            applicationProcedure = "Submit online admission forms via https://oas.buitms.edu.pk/.",
            publishedAt = null,
            deadline = "Check current semester intake on OAS",
            lastCheckedAt = CHECKED_AT,
            sourceName = "BUITEMS Admissions Portal",
            sourceUrl = "https://oas.buitms.edu.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = true,
            isTrending = true,
            isBreaking = false,
            createdByAi = false,
            imageRes = R.drawable.img_education_civic_1797176511812
        ),
        CityUpdate(
            id = "upd_bbise_quetta_2026",
            kind = UpdateKind.EDUCATION,
            title = "BBISE Quetta Board 2026 SSC/HSSC Results, Digital DMCs & Recounting Portal",
            summary = "Board of Intermediate & Secondary Education (BISE) Quetta online services for 2026 Matric & Intermediate results, digital DMCs, and paper recounting.",
            body = "Students across Quetta and affiliated districts can check 2026 SSC/HSSC results, request paper recounting, and verify certificates via bbise.edu.pk.",
            category = "Educational Centers",
            organization = "BISE Quetta (BBISE)",
            location = "Samungli Road, Quetta",
            qualification = "SSC (Matric) & HSSC (Intermediate) Candidates",
            eligibility = "Regular & private students registered under BBISE Quetta",
            applicationProcedure = "Check roll number results, DMCs, and online challans at https://bbise.edu.pk/.",
            publishedAt = "2026-11-01",
            deadline = "Ongoing Board Portal Services",
            lastCheckedAt = CHECKED_AT,
            sourceName = "BBISE Quetta Official",
            sourceUrl = "https://bbise.edu.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = true,
            isTrending = true,
            isBreaking = true,
            createdByAi = false,
            imageRes = R.drawable.img_education_civic_1797176511812
        ),
        CityUpdate(
            id = "upd_uob_admissions_notices",
            kind = UpdateKind.EDUCATION,
            title = "University of Balochistan (UoB) Admissions & Financial Aid Notices",
            summary = "Official academic announcements for BS, Pharm.D, DPT, MS, and PhD programs alongside YDC & Financial Aid scholarships.",
            body = "The University of Balochistan publishes admission schedules, eligibility circulars, and scholarship calls directly at uob.edu.pk.",
            category = "Universities",
            organization = "University of Balochistan (UoB)",
            location = "Sariab Road, Quetta",
            qualification = "Intermediate / BS / MS per program",
            eligibility = "As per UoB official admission notice",
            publishedAt = null,
            deadline = "Check UoB official portal",
            lastCheckedAt = CHECKED_AT,
            sourceName = "University of Balochistan",
            sourceUrl = "https://uob.edu.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = false,
            isTrending = false,
            isBreaking = false,
            createdByAi = false,
            imageRes = R.drawable.img_education_civic_1797176511812
        ),
        CityUpdate(
            id = "upd_beef_scholarships",
            kind = UpdateKind.SCHOLARSHIP,
            title = "Balochistan Education Endowment Fund (BEEF) 2026 Merit & Need Scholarships",
            summary = "Provincial endowment grants for Balochistan students across SBBFFSP district toppers, Merit-cum-Need BS/MS/PhD, ADE, and CM Martyrs Memorial tracks.",
            body = "BEEF administers Shaheed Benazir Bhutto Fully Funded District Topper scholarships, Chief Minister Merit & Merit-cum-Need university scholarships, and Oxford Pakistan Programme awards. Check beef.org.pk for open windows.",
            category = "Provincial Scholarships",
            organization = "Balochistan Education Endowment Fund (BEEF)",
            location = "Quetta & All Balochistan Districts",
            qualification = "School, College, Undergraduate, ADE, MS & PhD students",
            eligibility = "Balochistan domicile/local students meeting merit & financial need criteria",
            applicationProcedure = "Review open 2026–27 schemes and download forms at https://beef.org.pk/.",
            publishedAt = null,
            deadline = "Check open 2026–27 scheme window on beef.org.pk",
            lastCheckedAt = CHECKED_AT,
            sourceName = "BEEF Official Portal",
            sourceUrl = "https://beef.org.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = true,
            isTrending = true,
            isBreaking = false,
            createdByAi = false,
            imageRes = R.drawable.img_education_civic_1797176511812
        ),
        CityUpdate(
            id = "upd_hec_scholarships",
            kind = UpdateKind.SCHOLARSHIP,
            title = "HEC Need-Based, National & Foreign Scholarship Portal",
            summary = "Official Higher Education Commission portal for Pakistani university students applying to Need-Based grants and international scholarships.",
            body = "Students enrolled at BUITEMS, UoB, SBKWU, and BUMHS can monitor active national and bilateral foreign scholarship calls directly at scholarship.hec.gov.pk.",
            category = "National Scholarships",
            organization = "Higher Education Commission (HEC) Pakistan",
            location = "Quetta & Nationwide",
            qualification = "Undergraduate, MS/MPhil, or PhD",
            eligibility = "Pakistani / AJK nationals per individual call",
            applicationProcedure = "Submit applications online at https://scholarship.hec.gov.pk/.",
            publishedAt = null,
            deadline = "Varies by active HEC scholarship call",
            lastCheckedAt = CHECKED_AT,
            sourceName = "HEC Scholarship Portal",
            sourceUrl = "https://scholarship.hec.gov.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = false,
            isTrending = true,
            isBreaking = false,
            createdByAi = false,
            imageRes = R.drawable.img_education_civic_1797176511812
        )
    )

    val locations = listOf(
        ExploreLocation(
            id = "loc_hanna_lake",
            name = "Hanna Lake",
            category = ExploreCategory.TOURIST_ATTRACTIONS,
            description = "Quetta’s iconic turquoise mountain reservoir located about 18 km east of the city center, popular for lakeside picnics, boating, and mountain views.",
            address = "Hanna Valley, approx. 18 km east of Quetta",
            area = "Hanna Valley",
            latitude = 30.2583,
            longitude = 67.0972,
            openingHours = "Daylight hours",
            contactNumber = null,
            sourceName = "Serena / Mulk Travel Guide",
            sourceUrl = "https://www.serenahotels.com/quetta",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_explore_hanna_1797176512452,
            isFeatured = true
        ),
        ExploreLocation(
            id = "loc_hazarganji_park",
            name = "Hazarganji-Chiltan National Park",
            category = ExploreCategory.PARKS,
            description = "Over 30,000-acre protected wildlife reserve about 20 km southwest of Quetta along the Quetta–Karachi Highway, protecting the rare Chiltan wild goat (Markhor).",
            address = "Quetta–Karachi Highway, ~20 km SW of Quetta",
            area = "Chiltan Range",
            latitude = 30.0880,
            longitude = 66.9350,
            openingHours = "Daylight hours",
            contactNumber = null,
            sourceName = "Visit Silk Road / Wildlife Info",
            sourceUrl = "https://www.visitsilkroad.org/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_quetta_hero_1797176511643,
            isFeatured = true
        ),
        ExploreLocation(
            id = "loc_urak_valley",
            name = "Urak Valley & Wali Tangi Dam",
            category = ExploreCategory.TOURIST_ATTRACTIONS,
            description = "Lush mountain valley past Hanna Lake lined with apple, apricot, and peach orchards leading toward scenic Wali Tangi Dam.",
            address = "Urak Road, beyond Hanna Lake, Quetta",
            area = "Urak Valley",
            latitude = 30.2735,
            longitude = 67.1750,
            openingHours = "Daylight hours",
            contactNumber = null,
            sourceName = "Serena Travel Guide",
            sourceUrl = "https://www.serenahotels.com/quetta",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_explore_hanna_1797176512452
        ),
        ExploreLocation(
            id = "loc_geological_museum",
            name = "Quetta Geological Museum",
            category = ExploreCategory.HISTORICAL_PLACES,
            description = "Geological Survey of Pakistan museum housing Balochistan minerals, gemstones, rocks, and prehistoric Baluchitherium fossil exhibits.",
            address = "Sariab Road, Quetta",
            area = "Sariab Road",
            latitude = 30.1658,
            longitude = 66.9935,
            openingHours = "Office hours (Check locally)",
            contactNumber = null,
            sourceName = "Mulk Travel Guide",
            sourceUrl = "https://www.mulk.pk/",
            verificationStatus = VerificationStatus.UNCONFIRMED_DATE,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_explore_heritage_1797176512050,
            isFeatured = true
        ),
        ExploreLocation(
            id = "loc_liaquat_bazaar",
            name = "Liaquat Bazaar & Shahrah-e-Iqbal",
            category = ExploreCategory.MARKETS,
            description = "Historic commercial heart of Quetta famous for Balochi mirror-work embroidery, hand-knotted rugs, copperware, and Balochistan almonds, pistachios, and chilgoza.",
            address = "Liaquat Bazaar / Shahrah-e-Iqbal, Quetta",
            area = "City Center",
            latitude = 30.1842,
            longitude = 67.0021,
            openingHours = "Morning to Evening",
            contactNumber = null,
            sourceName = "Quetta City Guide",
            sourceUrl = "https://www.kupi.com/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_explore_heritage_1797176512050
        ),
        ExploreLocation(
            id = "loc_serena_hotel",
            name = "Quetta Serena Hotel",
            category = ExploreCategory.HOTELS,
            description = "Premier hotel on Shahrah-e-Zarghoon blending modern hospitality with traditional Balochi architectural motifs, gardens, and dining.",
            address = "Shahrah-e-Zarghoon (Zarghun Road), Quetta 87300",
            area = "Zarghoon Road",
            latitude = 30.1981,
            longitude = 67.0152,
            openingHours = "24 Hours",
            contactNumber = "+92 81 2820071",
            sourceName = "Serena Hotels Official",
            sourceUrl = "https://www.serenahotels.com/quetta",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_explore_heritage_1797176512050,
            isFeatured = true
        ),
        ExploreLocation(
            id = "loc_lehri_sajji",
            name = "Lehri Sajji House",
            category = ExploreCategory.RESTAURANTS,
            description = "Well-known Quetta culinary landmark serving traditional Balochi sajji across central city branches.",
            address = "Prince Road / Jinnah Road / Sariab Road, Quetta",
            area = "Central Quetta",
            latitude = 30.1865,
            longitude = 67.0018,
            openingHours = "Lunch to Late Evening",
            contactNumber = "+92 307 3737866",
            sourceName = "TrueQuetta / Local Listings",
            sourceUrl = "https://www.truequetta.com/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_quetta_hero_1797176511643
        )
    )

    val emergencyFacilities = listOf(
        EmergencyFacility(
            id = "emg_rescue_1122",
            name = "Rescue 1122 / MERC 1122 Balochistan",
            category = EmergencyCategory.RESCUE_SERVICES,
            description = "24/7 pre-hospital emergency medical care, trauma response, highway rescue, and ambulance coordination across Balochistan.",
            address = "Quetta Regional Office, Balochistan",
            phone = "1122",
            availability = "24/7 Emergency (Office: 081-2863956)",
            is24Hours = true,
            sourceName = "MERC 1122 / PPHI Balochistan",
            sourceUrl = "https://erc1122.com.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT
        ),
        EmergencyFacility(
            id = "emg_sandeman_hospital",
            name = "Sandeman Provincial Hospital (Civil Hospital Quetta)",
            category = EmergencyCategory.HOSPITALS,
            description = "Major government teaching and referral hospital in central Quetta with a 24/7 emergency and trauma department.",
            address = "Jinnah Road / Central Quetta",
            phone = "081-9203162",
            availability = "24/7 Emergency & Trauma (Also: 0311-1222398)",
            is24Hours = true,
            sourceName = "Government of Balochistan / PGMI",
            sourceUrl = "https://balochistan.gov.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT
        ),
        EmergencyFacility(
            id = "emg_bmch_hospital",
            name = "Bolan Medical Complex Hospital (BMCH)",
            category = EmergencyCategory.HOSPITALS,
            description = "One of Balochistan’s largest public tertiary teaching and referral hospitals with a 24/7 emergency complex on Brewery Road.",
            address = "Brewery Road, Quetta",
            phone = "081-9202410",
            availability = "24/7 Emergency Complex (Also: 0311-1222398)",
            is24Hours = true,
            sourceName = "Government of Balochistan",
            sourceUrl = "https://balochistan.gov.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT
        ),
        EmergencyFacility(
            id = "emg_trauma_center",
            name = "Shaheed Benazir Bhutto Trauma & Emergency Response Institute",
            category = EmergencyCategory.EMERGENCY_SERVICES,
            description = "Specialized public trauma and emergency care facility serving Quetta.",
            address = "Quetta, Balochistan",
            phone = "1122",
            availability = "24/7 Trauma Care (Dial 1122 or Civil Hospital)",
            is24Hours = true,
            sourceName = "Government of Balochistan",
            sourceUrl = "https://balochistan.gov.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT
        ),
        EmergencyFacility(
            id = "emg_balochistan_police",
            name = "Balochistan Police Citizen Services",
            category = EmergencyCategory.POLICE_STATIONS,
            description = "Provincial police portal providing station directories, citizen complaints, criminal record checks, and driving license services.",
            address = "Quetta, Balochistan",
            phone = "15",
            availability = "24/7 Police Helpline",
            is24Hours = true,
            sourceName = "Balochistan Police Official",
            sourceUrl = "https://www.balochistanpolice.gov.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT
        )
    )

    val institutions = listOf(
        EducationInstitution(
            id = "edu_buitems",
            name = "BUITEMS — Balochistan University of IT, Engineering & Management Sciences",
            category = EducationCategory.UNIVERSITIES,
            description = "Public research university offering BS, MS/MPhil, and PhD programs across Engineering, IT, Management Sciences, Life Sciences, and Arts.",
            address = "Takatu & City Campuses, Quetta",
            contactInfo = "oas.buitms.edu.pk",
            websiteUrl = "https://www.buitms.edu.pk/",
            admissionsStatus = "Check OAS Portal",
            admissionsAnnouncement = "Admissions, entry tests, and UA&FA merit/need scholarships are published at oas.buitms.edu.pk.",
            sourceName = "BUITEMS Official",
            sourceUrl = "https://www.buitms.edu.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_education_civic_1797176511812
        ),
        EducationInstitution(
            id = "edu_uob",
            name = "University of Balochistan (UoB)",
            category = EducationCategory.UNIVERSITIES,
            description = "Oldest public university in Balochistan offering BS, Pharm.D, DPT, MA/MSc, MS, and PhD programs across sciences and humanities.",
            address = "Sariab Road, Quetta",
            contactInfo = "uob.edu.pk",
            websiteUrl = "https://uob.edu.pk/",
            admissionsStatus = "Check Official Portal",
            admissionsAnnouncement = "Admission schedules, eligibility notices, and BEEF/PEEF/HEC scholarship calls are posted on uob.edu.pk.",
            sourceName = "University of Balochistan",
            sourceUrl = "https://uob.edu.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_education_civic_1797176511812
        ),
        EducationInstitution(
            id = "edu_sbkwu",
            name = "Sardar Bahadur Khan Women's University (SBKWU)",
            category = EducationCategory.UNIVERSITIES,
            description = "Dedicated public women’s university in Quetta offering undergraduate and postgraduate programs across sciences, computing, and arts.",
            address = "Brewery Road, Quetta",
            contactInfo = "sbkwu.edu.pk",
            websiteUrl = "https://www.sbkwu.edu.pk/",
            admissionsStatus = "Check SBKWU Portal",
            admissionsAnnouncement = "Review active department admissions, fee schedules, and merit lists directly at sbkwu.edu.pk.",
            sourceName = "SBKWU Official",
            sourceUrl = "https://www.sbkwu.edu.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_education_civic_1797176511812
        ),
        EducationInstitution(
            id = "edu_bumhs",
            name = "Bolan University of Medical & Health Sciences (BUMHS)",
            category = EducationCategory.UNIVERSITIES,
            description = "Public medical and health sciences university overseeing MBBS, BDS, nursing, and allied health sciences across Balochistan.",
            address = "Brewery Road, Quetta",
            contactInfo = "bumhs.edu.pk",
            websiteUrl = "http://www.bumhs.edu.pk/",
            admissionsStatus = "Check Official Portal",
            admissionsAnnouncement = "MBBS/BDS and allied health admission notifications follow official BUMHS and PMDC schedules.",
            sourceName = "BUMHS Official",
            sourceUrl = "http://www.bumhs.edu.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.poster_education
        ),
        EducationInstitution(
            id = "edu_bbise_quetta",
            name = "BBISE Quetta — Board of Intermediate & Secondary Education",
            category = EducationCategory.EDUCATIONAL_CENTERS,
            description = "Provincial examination board managing Matric (SSC) and Intermediate (HSSC) examinations, 2026 result gazettes, digital DMCs, and paper recounting across Quetta & affiliated districts.",
            address = "Samungli Road, Quetta",
            contactInfo = "bbise.edu.pk",
            websiteUrl = "https://bbise.edu.pk/",
            admissionsStatus = "Results & Digital DMCs Active",
            admissionsAnnouncement = "2026 SSC/HSSC exam results, digital DMCs, and recounting verification are live at bbise.edu.pk.",
            sourceName = "BBISE Quetta Official",
            sourceUrl = "https://bbise.edu.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.poster_education
        )
    )

    val usefulAppsAndServices: List<UsefulAppService> = listOf(
        UsefulAppService(
            id = "svc_citizen_portal",
            name = "Pakistan Citizen Portal",
            category = "Citizen Services",
            channelType = UsefulServiceChannelType.ANDROID_APP,
            description = "Official federal & provincial grievance redressal and public service feedback app.",
            url = "https://play.google.com/store/apps/details?id=com.govpk.citizensportal",
            provider = "Prime Minister's Delivery Unit"
        ),
        UsefulAppService(
            id = "svc_pakid_nadra",
            name = "Pak Identity (PakID — NADRA)",
            category = "Travel & Identity",
            channelType = UsefulServiceChannelType.ANDROID_APP,
            description = "Official NADRA app for CNIC/CRC/FRC identity services and tracking.",
            url = "https://play.google.com/store/apps/details?id=pk.gov.nadra.pakid",
            provider = "NADRA Pakistan"
        ),
        UsefulAppService(
            id = "svc_balochistan_pkm",
            name = "Balochistan Police Khidmat Markaz (PKM)",
            category = "Utilities & Safety",
            channelType = UsefulServiceChannelType.ANDROID_APP,
            description = "Character certificate, learner permit, vehicle verification, and citizen police services in Balochistan.",
            url = "https://play.google.com/store/apps/details?id=pk.pitb.gov.bpcma",
            provider = "Balochistan Police / PITB"
        ),
        UsefulAppService(
            id = "svc_balochistan_women_safety",
            name = "Balochistan Women Safety App",
            category = "Utilities & Safety",
            channelType = UsefulServiceChannelType.ANDROID_APP,
            description = "Rapid emergency alert, location dispatch, and helpline access for women in Balochistan.",
            url = "https://play.google.com/store/apps/details?id=com.psca.ppic3.womensafetybalochistan",
            provider = "Government of Balochistan / PSCA"
        ),
        UsefulAppService(
            id = "svc_ndma_disaster",
            name = "PAK NDMA Disaster Alert",
            category = "Utilities & Safety",
            channelType = UsefulServiceChannelType.ANDROID_APP,
            description = "Early warnings for rain, floods, winter cold waves, and highway hazards.",
            url = "https://play.google.com/store/apps/details?id=com.mobileapp.ndmaalert",
            provider = "NDMA Pakistan"
        ),
        UsefulAppService(
            id = "svc_roshan_pakistan",
            name = "Roshan Pakistan (Electricity Billing & Feeders)",
            category = "Utilities & Safety",
            channelType = UsefulServiceChannelType.ANDROID_APP,
            description = "Official PITC/Ministry of Energy consumer app covering electricity bills and meter readings.",
            url = "https://play.google.com/store/apps/details?id=pitc.com.smartptw.onewindowapp",
            provider = "PITC / Power Division"
        ),
        UsefulAppService(
            id = "svc_power_smart",
            name = "Power Smart App (PITC)",
            category = "Utilities & Safety",
            channelType = UsefulServiceChannelType.ANDROID_APP,
            description = "Complaint lodging, feeder status, and consumer billing alerts.",
            url = "https://play.google.com/store/apps/details?id=com.powersmart",
            provider = "PITC"
        ),
        UsefulAppService(
            id = "svc_passport_asaan",
            name = "Passport Fee Asaan (DGIP)",
            category = "Travel & Identity",
            channelType = UsefulServiceChannelType.ANDROID_APP,
            description = "Official PSID fee payment generator for Pakistani passport applications.",
            url = "https://play.google.com/store/apps/details?id=com.dgip.epayment",
            provider = "DGIP Pakistan"
        ),
        UsefulAppService(
            id = "svc_pak_app_nitb",
            name = "PAK App (NITB Unified Government Portal)",
            category = "Citizen Services",
            channelType = UsefulServiceChannelType.ANDROID_APP,
            description = "National Information Technology Board mobile hub linking e-government portals.",
            url = "https://play.google.com/store/apps/details?id=com.nitb.pak.islamabad",
            provider = "NITB Pakistan"
        ),
        UsefulAppService(
            id = "svc_web_bbise",
            name = "BBISE Quetta Board Official Website",
            category = "Education & Boards",
            channelType = UsefulServiceChannelType.OFFICIAL_WEBSITE,
            description = "SSC/HSSC results, digital DMCs, recounting forms, and board circulars.",
            url = "https://bbise.edu.pk/",
            provider = "BISE Quetta"
        ),
        UsefulAppService(
            id = "svc_web_beef",
            name = "BEEF — Balochistan Education Endowment Fund",
            category = "Education & Boards",
            channelType = UsefulServiceChannelType.OFFICIAL_WEBSITE,
            description = "Provincial merit & need-based scholarship portals and student verification.",
            url = "https://beef.org.pk/",
            provider = "Government of Balochistan"
        ),
        UsefulAppService(
            id = "svc_web_buitems_oas",
            name = "BUITEMS Online Admissions (OAS)",
            category = "Education & Boards",
            channelType = UsefulServiceChannelType.OFFICIAL_WEBSITE,
            description = "BS/MS/PhD admissions portal, entry test dates, and 50% merit waivers.",
            url = "https://oas.buitms.edu.pk/",
            provider = "BUITEMS Quetta"
        ),
        UsefulAppService(
            id = "svc_web_bpsc",
            name = "BPSC Provincial Recruitment Portal",
            category = "Jobs & Careers",
            channelType = UsefulServiceChannelType.OFFICIAL_WEBSITE,
            description = "Provincial civil service, health, engineering, and lecturer vacancies.",
            url = "https://www.bpsc.gob.pk/",
            provider = "BPSC Quetta"
        ),
        UsefulAppService(
            id = "svc_web_njp",
            name = "National Job Portal (NJP Pakistan)",
            category = "Jobs & Careers",
            channelType = UsefulServiceChannelType.OFFICIAL_WEBSITE,
            description = "Federal ministry and Balochistan-quota online applications.",
            url = "https://njp.gov.pk/",
            provider = "Establishment Division / NITB"
        ),
        UsefulAppService(
            id = "svc_web_qesco",
            name = "QESCO Official Portal",
            category = "Utilities & Safety",
            channelType = UsefulServiceChannelType.OFFICIAL_WEBSITE,
            description = "Quetta Electric Supply Company billing links, load management, and new connections.",
            url = "https://www.qesco.com.pk/",
            provider = "QESCO Quetta"
        ),
        UsefulAppService(
            id = "svc_web_pdma",
            name = "PDMA Balochistan Disaster Advisories",
            category = "Utilities & Safety",
            channelType = UsefulServiceChannelType.OFFICIAL_WEBSITE,
            description = "Provincial flood, snow, and emergency preparedness advisories.",
            url = "https://pdma.gob.pk/",
            provider = "PDMA Balochistan"
        ),
        UsefulAppService(
            id = "svc_web_nhmp",
            name = "National Highways & Motorway Police (N-25 Alerts)",
            category = "Travel & Identity",
            channelType = UsefulServiceChannelType.OFFICIAL_WEBSITE,
            description = "Official inter-city highway travel advisories and helpline (130).",
            url = "https://nhmp.gov.pk/",
            provider = "NHMP Pakistan"
        ),
        UsefulAppService(
            id = "svc_web_gob",
            name = "Government of Balochistan Official Portal",
            category = "Citizen Services",
            channelType = UsefulServiceChannelType.OFFICIAL_WEBSITE,
            description = "Provincial departments, gazettes, public notices, and Quetta civic announcements.",
            url = "https://balochistan.gov.pk/",
            provider = "Government of Balochistan"
        )
    )

    val localBusinesses = listOf(
        LocalBusiness(
            id = "biz_serena_quetta",
            name = "Quetta Serena Hotel",
            category = BusinessCategory.HOTELS,
            description = "Premier hotel on Shahrah-e-Zarghoon combining Balochi architectural character with dining, health club, outdoor pool, and event facilities.",
            address = "Shahrah-e-Zarghoon (Zarghun Road), Quetta 87300",
            contactNumber = "+92 81 2820071",
            openingHours = "24 Hours",
            websiteOrSocial = "https://www.serenahotels.com/quetta",
            latitude = 30.1981,
            longitude = 67.0152,
            sourceName = "Serena Hotels Official",
            sourceUrl = "https://www.serenahotels.com/quetta",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_explore_heritage_1797176512050,
            isFeatured = true
        ),
        LocalBusiness(
            id = "biz_lehri_sajji",
            name = "Lehri Sajji House",
            category = BusinessCategory.RESTAURANTS,
            description = "Renowned Quetta restaurant specializing in traditional Balochi sajji and roasted dishes with branches on Prince Road, Jinnah Road, and Sariab Road.",
            address = "Prince Road / Jinnah Road / Sariab Road, Quetta",
            contactNumber = "+92 307 3737866",
            openingHours = "Lunch to Late Evening",
            websiteOrSocial = "https://www.truequetta.com/",
            latitude = 30.1865,
            longitude = 67.0018,
            sourceName = "Local Quetta Food Directories",
            sourceUrl = "https://www.truequetta.com/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_quetta_hero_1797176511643,
            isFeatured = true
        ),
        LocalBusiness(
            id = "biz_usmania_quetta",
            name = "Usmania Restaurant Quetta",
            category = BusinessCategory.RESTAURANTS,
            description = "Long-running family restaurant serving Pakistani and BBQ cuisine with branches on Khojak Road (Old Pishin Stop) and Airport Road.",
            address = "Khojak Road (Old Pishin Stop), Model Town, Quetta",
            contactNumber = "+92 333 1170216",
            openingHours = "12:00 PM – Midnight",
            websiteOrSocial = "https://www.truequetta.com/",
            latitude = 30.1942,
            longitude = 67.0112,
            sourceName = "Local Quetta Food Directories",
            sourceUrl = "https://www.truequetta.com/",
            verificationStatus = VerificationStatus.VERIFIED,
            lastCheckedAt = CHECKED_AT,
            imageRes = R.drawable.img_explore_heritage_1797176512050,
            isFeatured = true
        )
    )
}
