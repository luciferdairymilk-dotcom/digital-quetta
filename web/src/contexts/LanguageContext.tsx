import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';

export type AppLanguage = 'en' | 'ur';

const LANG_STORAGE_KEY = 'dq_lang';

const DICTIONARY: Record<AppLanguage, Record<string, string>> = {
  en: {
    brandName: 'Digital Quetta',
    brandTagline: 'Quetta, Connected.',
    skipToContent: 'Skip to content',
    navHome: 'Home',
    navExplore: 'Explore Quetta',
    navNews: 'News',
    navJobs: 'Jobs',
    navEducation: 'Education',
    navScholarships: 'Scholarships',
    navEmergency: 'Emergency',
    navBusinesses: 'Businesses',
    navServices: 'Services',
    navFounder: 'Founder',
    navAbout: 'About',
    navContact: 'Contact',
    navDisclaimer: 'Disclaimer',
    getApp: 'Get App',
    getAndroidApp: 'Get Android App',
    breakingBadge: 'BREAKING NEWS',
    tickerPause: 'Pause ticker',
    tickerPlay: 'Resume ticker',
    heroLocBadge: 'Quetta, Balochistan, Pakistan',
    heroWelcomeUr: 'خوش آمدید · کوئٹہ',
    heroTitle: 'QUETTA, CONNECTED.',
    heroSubtitle: 'One City. One Platform. Verified Civic Intelligence.',
    heroCopy:
      'Verified Quetta news, BPSC/FPSC/NJP jobs, BUITEMS & UoB admissions, BEEF scholarships, traffic & QESCO advisories, 24/7 Rescue 1122 healthcare, local businesses, and mountain landmarks.',
    heroCtaExplorePulse: 'Explore Quetta Pulse',
    heroCtaPlaces: 'Places & Landmarks',
    heroStatLandmarks: 'Verified Landmarks',
    heroStatUniversities: 'Major Universities',
    heroStatPulse: 'Quetta Pulse Feeds',
    heroStatEmergency: 'Rescue 1122 & Police 15',
    heroInstantSearchBadge: 'Instant City Search',
    heroSyncBadge: 'Android & Web Sync',
    heroSearchHeading: 'Search across Quetta',
    heroSearchSub:
      'Find BPSC/FPSC jobs, BUITEMS, BEEF scholarships, Rescue 1122, Hanna Lake, Ziarat, or Liaquat Bazaar.',
    heroSearchPlaceholder: 'Try BPSC, BUITEMS, Hanna, Ziarat, BEEF…',
    quickAccessTitle: 'Quick Civic Access Hub',
    quickAccessSub: 'Emergency care, government portals, careers, education, markets, traffic, and weather in one tap',
    qaEmergency: 'Emergency Services',
    qaHealthcare: 'Healthcare',
    qaGovServices: 'Government Services',
    qaJobs: 'Jobs',
    qaEducation: 'Education',
    qaBusinesses: 'Local Businesses',
    qaTraffic: 'Traffic Updates',
    qaWeather: 'Weather',
    qaHospitals: 'Hospitals',
    qaPolice: 'Police 15',
    qaRescue: 'Rescue 1122',
    qaUtilities: 'Utilities',
    trendingNowBadge: 'Trending Now',
    importantNoticesTitle: 'Important Announcements & Active Notices',
    fullNewsWireLink: 'Full News Wire →',
    latestNewsEyebrow: 'Verified Editorial Wire',
    latestNewsTitle: 'Latest Quetta & Balochistan News',
    latestNewsDesc:
      'Verified civic reporting across health campaigns, QESCO power restoration, urban flyovers, regional cricket, and official fact-checks.',
    allNewsBtn: 'All News & Bulletins',
    featuredStoryBadge: 'Featured Report',
    readStoryBtn: 'Read Full Story',
    officialSourceBtn: 'Official Source',
    pulseEyebrow: 'Signature Civic Wire',
    pulseTitle: 'Quetta Pulse — Multi-Source City Intelligence',
    pulseDesc:
      'Verified bulletins across News, Jobs, Education, Scholarships, Government Notices, Traffic, Weather, Electricity, Water, Business, Technology, Events, and Emergency Alerts.',
    refreshFeedBtn: 'Refresh Feed',
    syncingBtn: 'Syncing…',
    allSourcesBtn: 'All Sources & Wire',
    readBriefBtn: 'Read Brief',
    exploreFullSectionBtn: 'Explore Full Section',
    opportunitiesEyebrow: 'Careers & Academic Growth',
    opportunitiesTitle: 'Latest Jobs, Education & Scholarships',
    opportunitiesDesc:
      'Active BPSC, FPSC, NJP, ASF recruitment portals, university admissions, and merit/need scholarships synced from one shared database.',
    allJobsBtn: 'All Jobs',
    allScholarshipsBtn: 'All Scholarships',
    govtFederalJobs: 'Government, Federal & Forces Jobs',
    scholarshipsAdmissions: 'Scholarships & University Admissions',
    viewPortalLink: 'View Portal →',
    universitiesLink: 'Universities →',
    officialLinkText: 'Official Link',
    applyVerifyText: 'Apply / Verify',
    opsEyebrow: 'Live Civic Infrastructure',
    opsTitle: 'Weather, Traffic, Utilities, Tech & Emergency Hub',
    opsDesc:
      'Daily Quetta conditions, official utility portals, highway advisories, university R&D hubs, community events, and 24/7 dispatch lines.',
    landmarksEyebrow: 'Landmarks, Valleys & Heritage',
    landmarksTitle: 'Popular Places & City Guide',
    landmarksDesc:
      'From Hanna Lake and Hazarganji-Chiltan National Park to Liaquat Bazaar and Quaid-e-Azam Residency in Ziarat.',
    fullExploreBtn: 'Full Explore Directory',
    viewDetailsBtn: 'View Details',
    mapBtn: 'Map',
    pillarsEyebrow: 'Every Civic Pillar',
    pillarsTitle: 'Explore Digital Quetta by Category',
    pillarsDesc:
      'Direct entry points across tourism, public safety, higher education, scholarships, careers, and Quetta commerce.',
    openSectionBtn: 'Open Section',
    bizEyebrow: 'Local Economy & Hospitality',
    bizTitle: 'Featured Quetta Businesses & Dining',
    bizDesc:
      'Trusted hospitality, cuisine, and commercial establishments across Shahrah-e-Zarghoon, Jinnah Road, and Model Town.',
    allBizBtn: 'All Businesses',
    viewProfileBtn: 'View Profile',
    directionsBtn: 'Directions',
    androidEyebrow: 'Native Android & Web Ecosystem',
    androidTitle: 'Built for Android. Connected Everywhere.',
    androidDesc:
      'Digital Quetta pairs a native Kotlin & Jetpack Compose Android application with this responsive platform—both synchronized with the same Supabase database.',
    platformArchBtn: 'Platform Architecture',
    availableInV1: 'Available in v1.0',
    plannedFuture: 'Planned Future Releases',
    readFounderProfile: 'Read Founder Profile',
    chatWhatsApp: 'Chat with Founder on WhatsApp',
    aboutDigitalQuetta: 'About Digital Quetta',
    quettaFactsHeading: 'Quetta Profile & Platform Facts',
    roadmapEyebrow: 'Transparent Roadmap',
    roadmapTitle: 'Coming Next to Digital Quetta',
    roadmapDesc:
      'Capabilities below are clearly marked as upcoming releases, separate from currently verified live services.',
    upcomingReleaseBadge: 'Upcoming Release',
    newsHeroEyebrow: 'Civic Wire',
    newsHeroTitle: 'News & Announcements',
    newsHeroDesc:
      'Quetta infrastructure projects, QESCO utility portals, Balochistan notifications, and verified news RSS feeds with source attribution and timestamps.',
    jobsHeroEyebrow: 'Careers Portal',
    jobsHeroTitle: 'Jobs & Careers',
    jobsHeroDesc:
      'Balochistan Public Service Commission (BPSC), FPSC, National Job Portal (NJP), ASF, and verified career notices synced from the shared backend.',
    eduHeroEyebrow: 'Academic Hub',
    eduHeroTitle: 'Education Directory',
    eduHeroDesc:
      "BUITEMS, University of Balochistan (UoB), Sardar Bahadur Khan Women's University (SBKWU), Bolan University of Medical & Health Sciences (BUMHS), and official admissions notices.",
    schHeroEyebrow: 'Student Financial Aid',
    schHeroTitle: 'Scholarships & Endowments',
    schHeroDesc:
      'Provincial Balochistan Education Endowment Fund (BEEF), Higher Education Commission (HEC), and university scholarship portals.',
    emgHeroEyebrow: 'Public Safety & Care',
    emgHeroTitle: 'Emergency & Healthcare',
    emgHeroDesc:
      'Rescue 1122, Sandeman Provincial Civil Hospital, Bolan Medical Complex (BMCH), Trauma Center, and Balochistan Police citizen helplines.',
    bizHeroEyebrow: 'Local Economy & Markets',
    bizHeroTitle: 'Local Businesses',
    bizHeroDesc:
      'Verified Quetta hospitality, traditional Balochi cuisine, and established commercial destinations synced with the shared directory.',
    expHeroEyebrow: 'Locations & Heritage',
    expHeroTitle: 'Explore Quetta & Balochistan',
    expHeroDesc:
      'Lakes, wildlife sanctuaries, historic residencies, bazaars, dining, hospitality, and regional heritage landmarks.',
    svcHeroEyebrow: 'Civic Portal',
    svcHeroTitle: 'Services & Platform Capabilities',
    svcHeroDesc:
      "Direct access to Quetta's essential city directories, Admin publishing controls, and transparent live vs planned capability readiness.",
    aboutHeroEyebrow: 'About the Platform',
    aboutHeroTitle: 'About Digital Quetta',
    getAppHeroEyebrow: 'Official Mobile Distribution',
    getAppHeroTitle: 'Download Digital Quetta App',
    postersTitle: 'Digital Quetta Logos & Promotional Posters',
    postersDesc:
      'Official Deep Navy & Mountain Blue logo lockups and ready-to-share promotional posters in English and Urdu for Quetta communities.',
    postersEnglishTab: 'English Posters (7)',
    postersUrduTab: 'اردو پوسٹرز (7)',
    downloadJpgBtn: 'Download JPG',
    editableSvgBtn: 'Editable SVG',
    footerDirectories: 'City Directories',
    footerLegal: 'Platform, Legal & Founder',
    footerContact: 'Community & Contact',
    privacyPolicy: 'Privacy Policy',
    termsOfUse: 'Terms of Use',
    disclaimerLabel: 'Public Information Disclaimer',
    shareLabel: 'Share',
    copiedLabel: 'Link Copied',
    loadMore: 'Load More',
    langSwitchAria: 'Switch language to Urdu',
  },
  ur: {
    brandName: 'ڈیجیٹل کوئٹہ',
    brandTagline: 'کوئٹہ، منسلک۔',
    skipToContent: 'اصل مواد پر جائیں',
    navHome: 'صفحہ اول',
    navExplore: 'سیر و سیاحت',
    navNews: 'خبریں',
    navJobs: 'ملازمتیں',
    navEducation: 'تعلیم',
    navScholarships: 'وظائف',
    navEmergency: 'ایمرجنسی',
    navBusinesses: 'کاروبار',
    navServices: 'سہولیات',
    navFounder: 'بانی',
    navAbout: 'تعارف',
    navContact: 'رابطہ',
    navDisclaimer: 'اعلانِ دستبرداری',
    getApp: 'ایپ حاصل کریں',
    getAndroidApp: 'اینڈرائیڈ ایپ ڈاؤن لوڈ',
    breakingBadge: 'اہم خبریں',
    tickerPause: 'پٹی روکیں',
    tickerPlay: 'پٹی چلائیں',
    heroLocBadge: 'کوئٹہ، بلوچستان، پاکستان',
    heroWelcomeUr: 'خوش آمدید · کوئٹہ',
    heroTitle: 'کوئٹہ، منسلک۔',
    heroSubtitle: 'ایک شہر۔ ایک ڈیجیٹل پلیٹ فارم۔ تصدیق شدہ شہری معلومات۔',
    heroCopy:
      'کوئٹہ کی تازہ خبریں، بی پی ایس سی اور ایف پی ایس سی ملازمتیں، بیوٹمز اور یونیورسٹی آف بلوچستان داخلے، بیف وظائف، ٹریفک و کیسکو اطلاعات، 24/7 ریسکیو 1122، مقامی کاروبار اور تاریخی مقامات۔',
    heroCtaExplorePulse: 'کوئٹہ پلس دیکھیں',
    heroCtaPlaces: 'مقامات و سیاحت',
    heroStatLandmarks: 'تصدیق شدہ مقامات',
    heroStatUniversities: 'بڑی جامعات',
    heroStatPulse: 'کوئٹہ پلس فیڈز',
    heroStatEmergency: 'ریسکیو 1122 و پولیس 15',
    heroInstantSearchBadge: 'فوری شہری تلاش',
    heroSyncBadge: 'اینڈرائیڈ و ویب ہم آہنگی',
    heroSearchHeading: 'کوئٹہ میں تلاش کریں',
    heroSearchSub:
      'بی پی ایس سی ملازمتیں، بیوٹمز، بیف وظائف، ریسکیو 1122، ہنہ جھیل، زیارت اور لیاقت بازار تلاش کریں۔',
    heroSearchPlaceholder: 'بی پی ایس سی، بیوٹمز، ہنہ، زیارت، 1122 تلاش کریں…',
    quickAccessTitle: 'فوری شہری رسائی مرکز',
    quickAccessSub: 'ہنگامی خدمات، صحت، سرکاری پورٹلز، ملازمتیں، تعلیم، کاروبار، ٹریفک اور موسم ایک کلک پر',
    qaEmergency: 'ایمرجنسی خدمات',
    qaHealthcare: 'صحت و ہسپتال',
    qaGovServices: 'سرکاری سہولیات',
    qaJobs: 'ملازمتیں',
    qaEducation: 'تعلیم',
    qaBusinesses: 'مقامی کاروبار',
    qaTraffic: 'ٹریفک اپ ڈیٹس',
    qaWeather: 'موسم',
    qaHospitals: 'ہسپتال',
    qaPolice: 'پولیس 15',
    qaRescue: 'ریسکیو 1122',
    qaUtilities: 'بجلی و پانی',
    trendingNowBadge: 'اس وقت نمایاں',
    importantNoticesTitle: 'اہم اعلانات اور تازہ نوٹس',
    fullNewsWireLink: 'مکمل نیوز فیڈ ←',
    latestNewsEyebrow: 'تصدیق شدہ ایڈیٹوریل نیوز',
    latestNewsTitle: 'کوئٹہ اور بلوچستان کی تازہ خبریں',
    latestNewsDesc:
      'انسدادِ پولیو مہم، کیسکو 220 کے وی گرڈ بحالی، کوئٹہ فلائی اوورز، بگٹی اسٹیڈیم کرکٹ اور سرکاری حقائق پر مبنی خبریں۔',
    allNewsBtn: 'تمام خبریں اور بلیٹنز',
    featuredStoryBadge: 'نمایاں خبر',
    readStoryBtn: 'مکمل خبر پڑھیں',
    officialSourceBtn: 'اصل سرکاری لنک',
    pulseEyebrow: 'شہری اطلاعات کا مرکز',
    pulseTitle: 'کوئٹہ پلس — ہمہ جہت شہری خبریں و الرٹس',
    pulseDesc:
      'خبریں، ملازمتیں، تعلیم، وظائف، سرکاری نوٹس، ٹریفک، موسم، بجلی، پانی، کاروبار، ٹیکنالوجی، تقریبات اور ہنگامی الرٹس۔',
    refreshFeedBtn: 'فیڈ تازہ کریں',
    syncingBtn: 'اپ ڈیٹ ہو رہا ہے…',
    allSourcesBtn: 'تمام ذرائع اور فیڈ',
    readBriefBtn: 'مختصر تفصیل',
    exploreFullSectionBtn: 'مکمل سیکشن دیکھیں',
    opportunitiesEyebrow: 'روزگار اور تعلیمی ترقی',
    opportunitiesTitle: 'تازہ ملازمتیں، تعلیم اور وظائف',
    opportunitiesDesc:
      'بی پی ایس سی، ایف پی ایس سی، این جے پی اور اے ایس ایف ملازمتیں، جامعات کے داخلے اور بیف وظائف مشترکہ ڈیٹابیس سے۔',
    allJobsBtn: 'تمام ملازمتیں',
    allScholarshipsBtn: 'تمام وظائف',
    govtFederalJobs: 'صوبائی، وفاقی و فورسز ملازمتیں',
    scholarshipsAdmissions: 'وظائف اور جامعات کے داخلے',
    viewPortalLink: 'پورٹل دیکھیں ←',
    universitiesLink: 'جامعات ←',
    officialLinkText: 'سرکاری لنک',
    applyVerifyText: 'درخواست / تصدیق',
    opsEyebrow: 'براہِ راست شہری نظام',
    opsTitle: 'موسم، ٹریفک، بجلی و پانی، ٹیکنالوجی اور ایمرجنسی',
    opsDesc:
      'کوئٹہ کا موسم، سرکاری یوٹیلیٹی پورٹلز، این 25 شاہراہ کی صورتحال، یونیورسٹی ریسرچ اور 24/7 ہنگامی ہیلپ لائنز۔',
    landmarksEyebrow: 'سیاحت، وادیاں اور ثقافت',
    landmarksTitle: 'مشہور مقامات اور کوئٹہ سٹی گائیڈ',
    landmarksDesc: 'ہنہ جھیل، ہزارگنجی چلتن نیشنل پارک، لیاقت بازار اور قائداعظم ریذیڈنسی زیارت۔',
    fullExploreBtn: 'مکمل سیاحتی ڈائریکٹری',
    viewDetailsBtn: 'تفصیلات دیکھیں',
    mapBtn: 'نقشہ',
    pillarsEyebrow: 'شہری شعبہ جات',
    pillarsTitle: 'ڈیجیٹل کوئٹہ زمرہ جات کے مطابق',
    pillarsDesc: 'سیاحت، عوامی تحفظ، اعلیٰ تعلیم، وظائف، روزگار اور مقامی تجارت تک فوری رسائی۔',
    openSectionBtn: 'سیکشن کھولیں',
    bizEyebrow: 'مقامی معیشت و مہمان نوازی',
    bizTitle: 'کوئٹہ کے نمایاں کاروبار اور ریستوران',
    bizDesc: 'شاہراہِ زرغون، جناح روڈ اور ماڈل ٹاؤن کے معتبر ہوٹل، روایتی کھانے اور تجارتی مراکز۔',
    allBizBtn: 'تمام کاروبار',
    viewProfileBtn: 'پروفائل دیکھیں',
    directionsBtn: 'راستہ دیکھیں',
    androidEyebrow: 'مقامی اینڈرائیڈ و ویب سسٹم',
    androidTitle: 'اینڈرائیڈ کے لیے تیار۔ ہر جگہ منسلک۔',
    androidDesc:
      'ڈیجیٹل کوئٹہ جدید کوٹلن اور جیٹ پیک کمپوز اینڈرائیڈ ایپ کو اس ویب پلیٹ فارم کے ساتھ ایک ہی سوپابیس ڈیٹابیس پر جوڑتا ہے۔',
    platformArchBtn: 'پلیٹ فارم کا ڈھانچہ',
    availableInV1: 'ورژن 1.0 میں دستیاب',
    plannedFuture: 'مستقبل کے منصوبے',
    readFounderProfile: 'بانی کا تعارف پڑھیں',
    chatWhatsApp: 'بانی سے واٹس ایپ پر رابطہ کریں',
    aboutDigitalQuetta: 'ڈیجیٹل کوئٹہ کا تعارف',
    quettaFactsHeading: 'کوئٹہ پروفائل اور پلیٹ فارم حقائق',
    roadmapEyebrow: 'شفاف روڈ میپ',
    roadmapTitle: 'ڈیجیٹل کوئٹہ کے آنے والے فیچرز',
    roadmapDesc: 'نیچے دی گئی سہولیات آئندہ مرحلوں کے لیے ہیں اور موجودہ لائیو سروسز سے الگ رکھی گئی ہیں۔',
    upcomingReleaseBadge: 'آئندہ فیچر',
    newsHeroEyebrow: 'شہری خبریں',
    newsHeroTitle: 'خبریں اور سرکاری اعلانات',
    newsHeroDesc:
      'کوئٹہ کے ترقیاتی منصوبے، کیسکو بجلی، بلوچستان سرکاری نوٹس اور تصدیق شدہ نیوز فیڈز اصل ذرائع کے ساتھ۔',
    jobsHeroEyebrow: 'روزگار پورٹل',
    jobsHeroTitle: 'ملازمتیں اور کیریئر',
    jobsHeroDesc: 'بلوچستان پبلک سروس کمیشن (BPSC)، ایف پی ایس سی، نیشنل جاب پورٹل اور اے ایس ایف کی تصدیق شدہ آسامیاں۔',
    eduHeroEyebrow: 'تعلیمی مرکز',
    eduHeroTitle: 'تعلیمی ڈائریکٹری',
    eduHeroDesc: 'بیوٹمز، یونیورسٹی آف بلوچستان، سردار بہادر خان ویمن یونیورسٹی، بولان میڈیکل یونیورسٹی اور داخلہ نوٹس۔',
    schHeroEyebrow: 'طلباء کی مالی معاونت',
    schHeroTitle: 'وظائف اور انڈومنٹ فنڈز',
    schHeroDesc: 'بلوچستان ایجوکیشن انڈومنٹ فنڈ (BEEF)، ایچ ای سی وظائف اور یونیورسٹی اسکالرشپ پورٹلز۔',
    emgHeroEyebrow: 'عوامی تحفظ و صحت',
    emgHeroTitle: 'ایمرجنسی اور ہسپتال',
    emgHeroDesc: 'ریسکیو 1122، سنڈیمن سول ہسپتال، بولان میڈیکل کمپلیکس، ٹراما سینٹر اور بلوچستان پولیس ہیلپ لائن 15۔',
    bizHeroEyebrow: 'مقامی معیشت و بازار',
    bizHeroTitle: 'مقامی کاروبار',
    bizHeroDesc: 'کوئٹہ کے معتبر ہوٹل، روایتی بلوچی سجی اور تجارتی مراکز۔',
    expHeroEyebrow: 'مقامات و ثقافت',
    expHeroTitle: 'کوئٹہ اور بلوچستان کی سیر',
    expHeroDesc: 'جھیلیں، نیشنل پارک، تاریخی عمارات، بازار اور وادیٔ زیارت کی مکمل گائیڈ۔',
    svcHeroEyebrow: 'شہری پورٹل',
    svcHeroTitle: 'سہولیات اور پلیٹ فارم کی صلاحیتیں',
    svcHeroDesc: 'کوئٹہ کی تمام شہری ڈائریکٹریز، ایڈمن کنٹرولز اور پلیٹ فارم کے فیچرز تک براہِ راست رسائی۔',
    aboutHeroEyebrow: 'پلیٹ فارم کا تعارف',
    aboutHeroTitle: 'ڈیجیٹل کوئٹہ کے بارے میں',
    getAppHeroEyebrow: 'آفیشل موبائل ایپ',
    getAppHeroTitle: 'ڈیجیٹل کوئٹہ ایپ ڈاؤن لوڈ کریں',
    postersTitle: 'ڈیجیٹل کوئٹہ لوگوز اور پروموشنل پوسٹرز',
    postersDesc: 'انگریزی اور اردو میں آفیشل لوگو اور کوئٹہ کمیونٹی کے لیے تیار کردہ پوسٹرز۔',
    postersEnglishTab: 'انگریزی پوسٹرز (7)',
    postersUrduTab: 'اردو پوسٹرز (7)',
    downloadJpgBtn: 'JPG ڈاؤن لوڈ',
    editableSvgBtn: 'قابلِ ترمیم SVG',
    footerDirectories: 'شہری ڈائریکٹری',
    footerLegal: 'پلیٹ فارم، قوانین و بانی',
    footerContact: 'کمیونٹی و رابطہ',
    privacyPolicy: 'پرائیویسی پالیسی',
    termsOfUse: 'شرائطِ استعمال',
    disclaimerLabel: 'معلومات کا اعلانِ دستبرداری',
    shareLabel: 'شیئر کریں',
    copiedLabel: 'لنک کاپی ہو گیا',
    loadMore: 'مزید دیکھیں',
    langSwitchAria: 'انگریزی زبان منتخب کریں',
  },
};

interface LanguageContextValue {
  language: AppLanguage;
  isUrdu: boolean;
  dir: 'ltr' | 'rtl';
  setLanguage: (lang: AppLanguage) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    if (typeof window === 'undefined') return 'en';
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    return stored === 'ur' ? 'ur' : 'en';
  });

  useEffect(() => {
    const dir = language === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    }
  }, [language]);

  const setLanguage = useCallback((lang: AppLanguage) => {
    setLanguageState(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'en' ? 'ur' : 'en'));
  }, []);

  const t = useCallback(
    (key: string) => {
      return DICTIONARY[language][key] ?? DICTIONARY.en[key] ?? key;
    },
    [language],
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        isUrdu: language === 'ur',
        dir: language === 'ur' ? 'rtl' : 'ltr',
        setLanguage,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      language: 'en',
      isUrdu: false,
      dir: 'ltr',
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: (key) => DICTIONARY.en[key] ?? key,
    };
  }
  return ctx;
}
