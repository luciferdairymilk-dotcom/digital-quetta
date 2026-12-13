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
import com.example.data.model.VerificationStatus
import com.example.data.remote.CityDirectoryBundle

/**
 * Real, researched Quetta & Balochistan baseline dataset matching /web and /supabase/seed.sql.
 * Dates/deadlines not confirmed in the verified source are kept null (`UNCONFIRMED_DATE`)
 * rather than fabricated.
 */
object SampleCityDataSource {

    private const val CHECKED_AT = "2026-12-13"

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
                    deadline = u.deadline,
                    lastCheckedAt = u.lastCheckedAt,
                    description = u.body,
                    sourceName = u.sourceName,
                    applicationUrl = u.sourceUrl,
                    employmentType = "Official Portal",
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
            createdByAi = false,
            imageRes = R.drawable.img_explore_heritage_1797176512050
        ),
        CityUpdate(
            id = "upd_reko_diq_security_response",
            kind = UpdateKind.NEWS,
            title = "Balochistan Government Refutes Fake Viral Strike Claims & Reviews Provincial Security",
            summary = "Provincial authorities and fact-checkers debunked unrelated circulating videos claiming strikes in Noshki while reviewing provincial security.",
            body = "Following regional security incidents in Chagai District, the Government of Balochistan and national media clarified that viral social-media claims alleging strikes in Noshki used unrelated footage and confirmed ongoing provincial security coordination.",
            category = "Civic Updates",
            organization = "Government of Balochistan / Express Tribune",
            location = "Quetta & Balochistan",
            qualification = null,
            eligibility = null,
            publishedAt = null,
            deadline = null,
            lastCheckedAt = CHECKED_AT,
            sourceName = "The Express Tribune",
            sourceUrl = "https://tribune.com.pk/",
            verificationStatus = VerificationStatus.UNCONFIRMED_DATE,
            isFeatured = false,
            isTrending = true,
            createdByAi = false,
            imageRes = R.drawable.img_quetta_hero_1797176511643
        ),
        CityUpdate(
            id = "upd_bpsc_jobs_portal",
            kind = UpdateKind.JOB,
            title = "Balochistan Public Service Commission (BPSC) Recruitment Portal",
            summary = "Official provincial portal for BPS-16 to BPS-21 civil service, lecturer, medical officer, and departmental advertisements.",
            body = "View current job advertisements, apply online, download written test syllabi, and monitor interview schedules directly on the official BPSC website (Samungli Road, Quetta).",
            category = "Government Jobs",
            organization = "Balochistan Public Service Commission (BPSC)",
            location = "Samungli Road, Quetta",
            qualification = "Bachelor / Master / Professional Degree (BPS-16 to BPS-21)",
            eligibility = "Balochistan domicile holders per active BPSC advertisement",
            publishedAt = null,
            deadline = "Check active advertisements on portal",
            lastCheckedAt = CHECKED_AT,
            sourceName = "BPSC Official Website",
            sourceUrl = "https://www.bpsc.gob.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = true,
            isTrending = true,
            createdByAi = false,
            imageRes = R.drawable.img_explore_heritage_1797176512050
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
            publishedAt = null,
            deadline = "Check active notice on joinasf.gov.pk",
            lastCheckedAt = CHECKED_AT,
            sourceName = "Join ASF Official Portal",
            sourceUrl = "https://joinasf.gov.pk/",
            verificationStatus = VerificationStatus.UNCONFIRMED_DATE,
            isFeatured = false,
            isTrending = false,
            createdByAi = false,
            imageRes = R.drawable.img_quetta_hero_1797176511643
        ),
        CityUpdate(
            id = "upd_buitems_oas_admissions",
            kind = UpdateKind.EDUCATION,
            title = "BUITEMS Quetta Online Admissions & Entry Test Portal (OAS)",
            summary = "Official BUITEMS portal for BS, MS/MPhil, and PhD admissions across Engineering, IT, Management Sciences, Life Sciences, and Arts.",
            body = "BUITEMS processes degree applications online via oas.buitms.edu.pk, followed by university/NTS entry tests and merit list announcements.",
            category = "Universities",
            organization = "BUITEMS Quetta",
            location = "Takatu & City Campuses, Quetta",
            qualification = "FSc / A-Level / BS per degree track",
            eligibility = "Merit & entry test criteria per BUITEMS prospectus",
            publishedAt = null,
            deadline = "Check current semester intake on OAS",
            lastCheckedAt = CHECKED_AT,
            sourceName = "BUITEMS Admissions Portal",
            sourceUrl = "https://oas.buitms.edu.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = true,
            isTrending = true,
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
            createdByAi = false,
            imageRes = R.drawable.img_education_civic_1797176511812
        ),
        CityUpdate(
            id = "upd_beef_scholarships",
            kind = UpdateKind.SCHOLARSHIP,
            title = "Balochistan Education Endowment Fund (BEEF) Merit & Need Scholarships",
            summary = "Provincial endowment grants for Balochistan students across Matric/Inter district toppers, local universities, PhD tracks, and Oxford Pakistan Programme.",
            body = "BEEF administers Shaheed Benazir Bhutto District Topper scholarships, Chief Minister Merit Scholarships (CMSPP), PEEF allocations, and partner grants. Check beef.org.pk for open windows.",
            category = "Provincial Scholarships",
            organization = "Balochistan Education Endowment Fund (BEEF)",
            location = "Quetta & All Balochistan Districts",
            qualification = "School, College, Undergraduate, MS & PhD students",
            eligibility = "Balochistan domicile/local students meeting merit & financial need criteria",
            publishedAt = null,
            deadline = "Check open scheme window on beef.org.pk",
            lastCheckedAt = CHECKED_AT,
            sourceName = "BEEF Official Portal",
            sourceUrl = "https://beef.org.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = true,
            isTrending = true,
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
            publishedAt = null,
            deadline = "Varies by active HEC scholarship call",
            lastCheckedAt = CHECKED_AT,
            sourceName = "HEC Scholarship Portal",
            sourceUrl = "https://scholarship.hec.gov.pk/",
            verificationStatus = VerificationStatus.VERIFIED,
            isFeatured = false,
            isTrending = true,
            createdByAi = false,
            imageRes = R.drawable.img_education_civic_1797176511812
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
            createdByAi = false,
            imageRes = R.drawable.img_explore_heritage_1797176512050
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
            imageRes = R.drawable.img_education_civic_1797176511812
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
