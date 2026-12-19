import { MEDIA } from './siteContent';

export type PageId =
  | 'about'
  | 'director'
  | 'bog'
  | 'finance-committee'
  | 'bwc'
  | 'senate'
  | 'registrar'
  | 'former-directors'
  | 'vision'
  | 'org-structure'
  | 'academics'
  | 'admissions'
  | 'academic-calendar'
  | 'events-calendar'
  | 'examinations'
  | 'erp'
  | 'goal'
  | 'scholarships'
  | 'departments'
  | 'centres'
  | 'facilities'
  | 'department-detail'
  | 'research'
  | 'thrust-areas'
  | 'funded-projects'
  | 'patents'
  | 'publications'
  | 'consultancy'
  | 'mous'
  | 'continuing-education'
  | 'campus-life'
  | 'hostels'
  | 'library'
  | 'medical'
  | 'clubs'
  | 'sports'
  | 'guest-house'
  | 'achievements'
  | 'placements'
  | 'alumni'
  | 'notices'
  | 'tenders'
  | 'jobs'
  | 'downloads'
  | 'directories'
  | 'visit'
  | 'rti'
  | 'anti-ragging'
  | 'icc'
  | 'counselling-cell'
  | 'sc-st-cell'
  | 'bis'
  | 'it-policies'
  | 'website-policies'
  | 'accessibility'
  | 'feedback'
  | 'sitemap';

export interface RoadmapStep {
  id: string;
  step: string;
  title: string;
  subtitle?: string;
}

export interface PageDownload {
  title: string;
  ref?: string;
  format: string;
  size: string;
  lang: string;
  updated: string;
}

export interface PageSectionCard {
  title: string;
  badge?: string;
  description: string;
  meta?: string;
  pageId?: PageId;
  param?: string;
}

export interface PageTableData {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface PageContentSection {
  id: string;
  stepLabel?: string;
  title: string;
  intro?: string;
  paragraphs?: string[];
  bullets?: string[];
  cards?: PageSectionCard[];
  table?: PageTableData;
  downloads?: PageDownload[];
  callout?: {
    title: string;
    body: string;
    ctaLabel?: string;
    ctaPageId?: PageId;
  };
}

export interface PageDefinition {
  id: PageId;
  section: string;
  title: string;
  subtitle: string;
  heroImage?: string;
  lastUpdated: string;
  contentOwner: string;
  keyStats?: { value: string; label: string }[];
  roadmapTitle?: string;
  roadmap: RoadmapStep[];
  sections: PageContentSection[];
  quickLinks?: { label: string; pageId: PageId; param?: string }[];
  contact?: {
    office: string;
    email: string;
    phone: string;
    location?: string;
  };
}

export const LAST_SITE_UPDATED = '19 Dec 2026';

export const WIM_CONTACT = {
  role: 'Web Information Manager (WIM)',
  office: 'Computer Services Centre · NIT Srinagar (Shabir Mustafa, Web Developer)',
  email: 'mshabir@nitsri.ac.in',
  phone: '+91-8899028328 · +91-194-2422032',
  address: 'Hazratbal, Srinagar, Jammu & Kashmir 190006, India',
};

export const CAMPUS_COORDS = {
  lat: 34.1259,
  lng: 74.8398,
  label: 'Hazratbal, Srinagar · 34.1259° N, 74.8398° E',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=National+Institute+of+Technology+Srinagar+Hazratbal',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=74.8285%2C34.1195%2C74.8510%2C34.1325&layer=mapnik&marker=34.1259%2C74.8398',
};

export const PAGE_CATALOG: Record<Exclude<PageId, 'department-detail'>, PageDefinition> = {
  // ---------------- ABOUT & GOVERNANCE ----------------
  about: {
    id: 'about',
    section: 'About',
    title: 'About NIT Srinagar',
    subtitle:
      'Established in 1960 as Regional Engineering College Srinagar and declared an Institute of National Importance under the NIT Act, 2007.',
    heroImage: MEDIA.heroPoster,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of the Registrar',
    keyStats: [
      { value: '1960', label: 'Established' },
      { value: '#73', label: 'NIRF Engg. 2025' },
      { value: '12 + 5', label: 'Depts. & Centres' },
      { value: '68+', label: 'Acres Campus' },
    ],
    roadmapTitle: 'Institute Overview',
    roadmap: [
      { id: 'overview', step: '01', title: 'Heritage & Mandate', subtitle: 'REC to INI transition' },
      { id: 'facts', step: '02', title: 'Location & Campus', subtitle: 'Hazratbal beside Dal Lake' },
      { id: 'governance', step: '03', title: 'Statutory Bodies', subtitle: 'BoG, Senate & Committees' },
      { id: 'docs', step: '04', title: 'Acts & Annual Reports', subtitle: 'Official downloads' },
    ],
    sections: [
      {
        id: 'overview',
        title: 'Heritage & National Mandate',
        paragraphs: [
          'National Institute of Technology Srinagar is one of India’s premier technical institutions under the Ministry of Education, Government of India. Founded during the Second Five-Year Plan in 1960 as Regional Engineering College Srinagar, it transitioned into a National Institute of Technology in 2003 and was recognized as an Institute of National Importance by an Act of Parliament in 2007.',
          'The institute offers undergraduate (B.Tech), postgraduate (M.Tech, M.Sc., MBA, MTIEM), and doctoral (Ph.D.) programmes across twelve academic departments and five specialized centres.',
        ],
      },
      {
        id: 'facts',
        title: 'Campus Setting on Dal Lake',
        paragraphs: [
          'Located on the western banks of Dal Lake in Hazratbal beneath the Zabarwan Himalayan range, the residential campus houses academic blocks, centralized laboratories, student hostels, faculty quarters, a modern Central Library, a Medical Unit, sports grounds, and a guest house.',
        ],
        cards: [
          { title: 'Vision & Mission', description: 'Institutional motto, long-term goals, and core values.', pageId: 'vision' },
          { title: 'Organisation Structure', description: 'Reporting lines across BoG, Director, Deans, and HoDs.', pageId: 'org-structure' },
          { title: 'Director’s Desk', description: 'Leadership note and strategic priorities for NIT Srinagar.', pageId: 'director' },
          { title: 'Visit & Campus Map', description: 'How to reach Hazratbal from Srinagar Airport and Railway Station.', pageId: 'visit' },
        ],
      },
      {
        id: 'governance',
        title: 'Statutory Governance Framework',
        cards: [
          { title: 'Board of Governors (BoG)', badge: 'Apex Body', description: 'Highest policy-making and executive council of the institute.', pageId: 'bog' },
          { title: 'Senate', badge: 'Academic', description: 'Responsible for academic standards, curricula, and degrees.', pageId: 'senate' },
          { title: 'Finance Committee', badge: 'Statutory', description: 'Reviews annual budgets, audits, and capital expenditure.', pageId: 'finance-committee' },
          { title: 'Building & Works Committee', badge: 'Infrastructure', description: 'Oversees campus master planning and civil/electrical works.', pageId: 'bwc' },
        ],
      },
      {
        id: 'docs',
        title: 'Acts, Statutes & Annual Reports',
        downloads: [
          { title: 'NITSER Act 2007 & First Statutes', ref: 'MOE/NIT/2007', format: 'PDF', size: '1.4 MB', lang: 'English / Hindi', updated: '02 Dec 2026' },
          { title: 'Annual Report 2025–26', ref: 'NITSRI/AR/2026', format: 'PDF', size: '6.8 MB', lang: 'English', updated: '15 Nov 2026' },
          { title: 'Institute Strategic Plan 2025–2030', ref: 'NITSRI/SP/2025', format: 'PDF', size: '2.1 MB', lang: 'English', updated: '10 Oct 2026' },
        ],
      },
    ],
    quickLinks: [
      { label: 'Admissions 2026', pageId: 'admissions' },
      { label: 'All Departments', pageId: 'departments' },
      { label: 'RTI Disclosures', pageId: 'rti' },
    ],
    contact: { office: 'Office of the Registrar', email: 'registrar@nitsri.ac.in', phone: '+91-194-2420475', location: 'Directorate Block, Ground Floor' },
  },

  director: {
    id: 'director',
    section: 'About · Leadership',
    title: 'Director’s Desk — Prof. Anurag Misra',
    subtitle: 'Official message from Prof. Anurag Misra, Director, National Institute of Technology Srinagar.',
    heroImage: MEDIA.heroPoster,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Director’s Secretariat',
    roadmap: [
      { id: 'message', step: '01', title: 'Director’s Message' },
      { id: 'priorities', step: '02', title: 'Institutional Priorities' },
      { id: 'secretariat', step: '03', title: 'Secretariat & Contact' },
    ],
    sections: [
      {
        id: 'message',
        title: 'Welcome to NIT Srinagar',
        paragraphs: [
          'Welcome to NIT Srinagar, an institute of national importance serving the region for the past six decades. At NIT Srinagar, we firmly believe in nurturing a holistic learning environment that enables students to not only excel academically but also develop essential life skills, a spirit of inquiry, and a commitment to ethical practices.',
          'We are committed to providing state-of-the-art infrastructure and world-class facilities to our students and faculty. Our laboratories, research centres, and library are equipped with the latest technology and resources, allowing our students and researchers to achieve excellence in education, research, and innovation.',
          'As an institute located in the beautiful valley of Kashmir, we are blessed with a rich cultural heritage and a scenic environment. We extend a warm invitation to prospective students, researchers, exchange students from other NITs & IITs, and industry partners to explore the myriad opportunities available at NIT Srinagar.',
        ],
      },
      {
        id: 'priorities',
        title: 'Institutional Priorities',
        cards: [
          { title: 'Academic Modernization', description: 'Outcome-based curricula aligned with NEP 2020 and industry needs.', badge: 'Academics' },
          { title: 'High-Altitude Research', description: 'Strengthening CRF, Water Resources Management Centre, and iDream.', badge: 'Research' },
          { title: 'Innovation & Incubation', description: 'Expanding IIEDC mentoring, patents, and student-led startups.', badge: 'IIEDC' },
          { title: 'Inclusive Residential Life', description: 'Safe hostels, 24×7 medical care, counselling, and Samarth digital services.', badge: 'Welfare' },
        ],
      },
      {
        id: 'secretariat',
        title: 'Office of the Director',
        table: {
          caption: 'Director’s Secretariat contact details from nitsri.ac.in',
          headers: ['Designation', 'Office', 'Email / Phone'],
          rows: [
            ['Prof. Anurag Misra — Director', 'Directorate Block, Hazratbal', 'director@nitsri.ac.in · 0194-2422032 (Ext. 2101)'],
            ['Fax', 'Director’s Secretariat', '0194-2420475'],
          ],
        },
      },
    ],
    quickLinks: [
      { label: 'Board of Governors', pageId: 'bog' },
      { label: 'Former Directors', pageId: 'former-directors' },
      { label: 'Vision & Mission', pageId: 'vision' },
    ],
    contact: { office: 'Director’s Secretariat', email: 'director@nitsri.ac.in', phone: '0194-2422032' },
  },

  bog: {
    id: 'bog',
    section: 'About · Governance',
    title: 'Board of Governors (BoG)',
    subtitle: 'Apex executive and policy-making authority constituted under the NITSER Act, 2007.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of the Registrar',
    roadmap: [
      { id: 'role', step: '01', title: 'Statutory Mandate' },
      { id: 'composition', step: '02', title: 'Composition' },
      { id: 'minutes', step: '03', title: 'Meeting Minutes' },
    ],
    sections: [
      {
        id: 'role',
        title: 'Role & Powers',
        paragraphs: [
          'The Board of Governors is responsible for the general superintendence, direction, and control of the affairs of NIT Srinagar. It approves strategic policies, academic posts, annual budgets, and statutory regulations in accordance with the NITSER Act and Ministry of Education directives.',
        ],
      },
      {
        id: 'composition',
        title: 'Composition of the Board of Governors (BoG)',
        table: {
          caption: 'Official Board of Governors composition sourced from nitsri.ac.in',
          headers: ['Role', 'Member & Affiliation', 'Statutory Clause'],
          rows: [
            ['Chairperson', 'Dr. Milind Kamble — NIT Srinagar, Hazratbal, Kashmir 190006', 'Sub Sec. 15 of Sec. 17, First Statutes'],
            ['Ex-Officio Member', 'Prof. Anurag Misra — Director, NIT Srinagar', 'Sec. 11(b), NIT Act 2007'],
            ['Member', 'Shri Govind Jaiswal, IAS — Joint Secretary (NITs), Ministry of Education, GoI', 'Sec. 11(c), NIT Act 2007'],
            ['Member', 'Mr. Sanjog Kapoor — Joint Secretary & Financial Advisor, Ministry of Education, GoI', 'Sec. 11(c), NIT Act 2007'],
            ['Member', 'Prof. (HAG) Roohie Naaz Mir — Dept. of CSE, NIT Srinagar', 'Sec. 11(f), NIT Act 2007'],
            ['Member', 'Dr. Ghulam Rasool Begh — Associate Professor, Dept. of ECE, NIT Srinagar', 'Sec. 11(f), NIT Act 2007'],
            ['Member', 'Prof. Manoj Singh Gaur — Director, IIT Jammu', 'Sec. 11(g), NIT Act 2007'],
            ['Member Secretary', 'Prof. Atikur Rehman — Registrar, NIT Srinagar', 'Sec. 18(2), NIT Act 2007'],
          ],
        },
      },
      {
        id: 'minutes',
        title: 'Published BoG Minutes & Agenda',
        downloads: [
          { title: 'Minutes of the 128th Meeting of the Board of Governors', ref: 'NITSRI/BOG/128', format: 'PDF', size: '1.2 MB', lang: 'English', updated: '18 Nov 2026' },
          { title: 'Minutes of the 127th Meeting of the Board of Governors', ref: 'NITSRI/BOG/127', format: 'PDF', size: '980 KB', lang: 'English', updated: '22 Aug 2026' },
          { title: 'Minutes of the 126th Meeting of the Board of Governors', ref: 'NITSRI/BOG/126', format: 'PDF', size: '1.1 MB', lang: 'English', updated: '15 May 2026' },
        ],
      },
    ],
    quickLinks: [
      { label: 'Finance Committee', pageId: 'finance-committee' },
      { label: 'BWC Committee', pageId: 'bwc' },
      { label: 'Senate', pageId: 'senate' },
    ],
  },

  'finance-committee': {
    id: 'finance-committee',
    section: 'About · Governance',
    title: 'Finance Committee',
    subtitle: 'Statutory body overseeing budgets, accounts, audit paras, and financial governance.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Accounts & Finance Section',
    roadmap: [
      { id: 'mandate', step: '01', title: 'Responsibilities' },
      { id: 'members', step: '02', title: 'Composition' },
      { id: 'reports', step: '03', title: 'Minutes & Audit Reports' },
    ],
    sections: [
      {
        id: 'mandate',
        title: 'Key Responsibilities',
        bullets: [
          'Examine annual accounts and budget estimates prepared by the institute and recommend them to the BoG.',
          'Review financial proposals involving capital grants, recurring expenditure, and resource generation.',
          'Monitor compliance with GFR norms, CAG audit observations, and statutory tax filings.',
        ],
      },
      {
        id: 'members',
        title: 'Composition of the Finance Committee (FC)',
        table: {
          caption: 'Official Finance Committee composition sourced from nitsri.ac.in',
          headers: ['Position', 'Member & Representation'],
          rows: [
            ['Chairperson', 'Dr. Milind Kamble — Chairperson, BoG, NIT Srinagar'],
            ['Member (GoI Nominee)', 'Shri Govind Jaiswal, IAS — Joint Secretary, Ministry of Education, New Delhi'],
            ['Member (GoI Nominee)', 'Mr. Sanjog Kapoor — Joint Secretary & Financial Advisor, Ministry of Education, Shastri Bhawan'],
            ['Member (BoG Nominee)', 'Prof. Manoj Singh Gaur — Director, IIT Jammu'],
            ['Member (BoG Nominee)', 'Prof. (HAG) Roohie Naaz Mir — Dept. of CSE, NIT Srinagar'],
            ['Director (Ex-Officio)', 'Prof. Anurag Misra — Director, NIT Srinagar'],
            ['Member Secretary', 'Prof. Atikur Rehman — Registrar, NIT Srinagar'],
          ],
        },
      },
      {
        id: 'reports',
        title: 'Financial Reports & Minutes',
        downloads: [
          { title: 'Annual Accounts & Separate Audit Report (2025–26)', ref: 'NITSRI/FIN/AR-26', format: 'PDF', size: '3.4 MB', lang: 'English', updated: '05 Dec 2026' },
          { title: 'Finance Committee Meeting Minutes — 56th Session', ref: 'NITSRI/FC/56', format: 'PDF', size: '840 KB', lang: 'English', updated: '12 Nov 2026' },
        ],
      },
    ],
    quickLinks: [
      { label: 'Board of Governors', pageId: 'bog' },
      { label: 'RTI & Audit Disclosures', pageId: 'rti' },
    ],
  },

  bwc: {
    id: 'bwc',
    section: 'About · Governance',
    title: 'Building & Works Committee (BWC)',
    subtitle: 'Advisory and supervisory committee for campus master planning, civil works, and utilities.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Estate & Works Division',
    roadmap: [
      { id: 'scope', step: '01', title: 'Scope of Work' },
      { id: 'projects', step: '02', title: 'Active Campus Works' },
      { id: 'minutes', step: '03', title: 'Committee Minutes' },
    ],
    sections: [
      {
        id: 'scope',
        title: 'Scope & Oversight',
        paragraphs: [
          'The Building & Works Committee advises the Board of Governors on all major construction, modernization, renovation, electrical, and campus sustainability projects executed in coordination with CPWD and institute engineers.',
        ],
      },
      {
        id: 'projects',
        title: 'Composition of the Buildings & Works Committee (BWC)',
        table: {
          caption: 'Official BWC composition sourced from nitsri.ac.in',
          headers: ['Role', 'Member & Affiliation'],
          rows: [
            ['Chairman', 'Prof. Anurag Misra — Director, NIT Srinagar'],
            ['Member (MoE)', 'Shri Heera Lal — Director / Deputy Secretary (NITs), Ministry of Education, New Delhi'],
            ['Member (IFD)', 'Ms. R. Mythili — Integrated Finance Division, Government of India, Shastri Bhawan'],
            ['BoG Nominee', 'Smt. Bilkies Jelani — Chief Town Planner, Kashmir'],
            ['Dean (P&D)', 'Dean, Planning & Development, NIT Srinagar'],
            ['CPWD Nominee', 'Er. Kamlesh Chandra — Superintending Engineer (Civil), CPWD Srinagar'],
            ['Member Secretary', 'Prof. Atikur Rehman — Registrar, NIT Srinagar'],
          ],
        },
      },
      {
        id: 'minutes',
        title: 'Minutes & Tenders',
        downloads: [
          { title: 'BWC 48th Meeting Minutes', ref: 'NITSRI/BWC/48', format: 'PDF', size: '920 KB', lang: 'English', updated: '02 Nov 2026' },
        ],
        callout: {
          title: 'Active Estate & Works Tenders',
          body: 'View published procurement notices and CPPP tender schedules in the Tenders portal.',
          ctaLabel: 'Open Tenders Portal',
          ctaPageId: 'tenders',
        },
      },
    ],
    quickLinks: [
      { label: 'Tenders & Procurement', pageId: 'tenders' },
      { label: 'Campus Facilities', pageId: 'facilities' },
    ],
  },

  senate: {
    id: 'senate',
    section: 'About · Governance',
    title: 'The Senate',
    subtitle: 'Principal academic body responsible for maintenance of educational standards, instruction, and examinations.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of Dean (Academic Affairs)',
    roadmap: [
      { id: 'charter', step: '01', title: 'Academic Charter' },
      { id: 'functions', step: '02', title: 'Core Functions' },
      { id: 'minutes', step: '03', title: 'Senate Minutes' },
    ],
    sections: [
      {
        id: 'charter',
        title: 'Academic Charter',
        paragraphs: [
          'Chaired by the Director, the Senate comprises all Professors of the institute, external academic experts, and the Registrar as Member Secretary. It approves curricula, credit structures, academic calendars, evaluation norms, and award of degrees.',
        ],
      },
      {
        id: 'functions',
        title: 'Composition of the Senate',
        table: {
          caption: 'Key Senate leadership and external members sourced from nitsri.ac.in',
          headers: ['Role', 'Member & Affiliation'],
          rows: [
            ['Chairman (Ex-Officio)', 'Prof. Anurag Misra — Director, NIT Srinagar'],
            ['External Member', 'Prof. Jalil Akhtar — Dept. of Electrical Engineering, IIT Kanpur'],
            ['External Member', 'Prof. Jawar Singh — Dept. of Electrical Engineering, IIT Kanpur'],
            ['External Member', 'Ms. Suman Chandrawat — CEO, Craftico Creations Pvt. Ltd.'],
            ['Industry / Academic Nominee', 'Prof. Aneesa Shafi — Dept. of Sociology, University of Kashmir'],
            ['Special Invitee (Alumnus)', 'Er. Mufti Musharib Gul — Dy. General Manager, BSNL Srinagar'],
            ['Members', 'All Institute Professors & Statutory Staff Representatives'],
            ['Secretary', 'Prof. Atikur Rehman — Registrar, NIT Srinagar'],
          ],
        },
      },
      {
        id: 'minutes',
        title: 'Senate Minutes & Ordinances',
        downloads: [
          { title: 'Minutes of the 94th Senate Meeting', ref: 'NITSRI/SEN/94', format: 'PDF', size: '1.3 MB', lang: 'English', updated: '29 Nov 2026' },
          { title: 'Revised B.Tech Academic Ordinances (2026)', ref: 'NITSRI/ORD/UG-26', format: 'PDF', size: '2.0 MB', lang: 'English', updated: '14 Aug 2026' },
        ],
      },
    ],
    quickLinks: [
      { label: 'Academic Affairs', pageId: 'academics' },
      { label: 'Academic Calendar', pageId: 'academic-calendar' },
    ],
  },

  registrar: {
    id: 'registrar',
    section: 'About · Leadership',
    title: 'Registrar & Central Administration',
    subtitle: 'Custodian of statutory records, establishment, estate, procurement, and administrative coordination.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of the Registrar',
    roadmap: [
      { id: 'office', step: '01', title: 'Office Overview' },
      { id: 'sections', step: '02', title: 'Administrative Sections' },
      { id: 'directory', step: '03', title: 'Key Contacts' },
    ],
    sections: [
      {
        id: 'office',
        title: 'Role of the Registrar',
        paragraphs: [
          'The Registrar serves as the ex-officio Member Secretary to the Board of Governors, Senate, Finance Committee, and Building & Works Committee, overseeing administrative compliance, human resources, legal affairs, and campus services.',
        ],
      },
      {
        id: 'sections',
        title: 'Central Administrative Sections',
        cards: [
          { title: 'Establishment Section', description: 'Faculty & staff appointments, service records, and office orders.', pageId: 'notices' },
          { title: 'Central Purchase Unit (CPU)', description: 'Procurement, GeM, CPPP tendering, and inventory management.', pageId: 'tenders' },
          { title: 'Accounts & Finance', description: 'Payroll, student fee accounting, grants, and statutory audits.', pageId: 'finance-committee' },
          { title: 'Estate & Works Division', description: 'Campus maintenance, utilities, horticulture, and civil works.', pageId: 'bwc' },
        ],
      },
      {
        id: 'directory',
        title: 'Administrative Contacts',
        table: {
          caption: 'Central Administration offices sourced from nitsri.ac.in',
          headers: ['Section / Role', 'Email', 'Phone'],
          rows: [
            ['Prof. Atikur Rehman — Registrar', 'registrar@nitsri.ac.in', '0194-2421347 · +91-8082169335'],
            ['Director’s Office', 'director@nitsri.ac.in', '0194-2422032'],
            ['General Institute Enquiry', 'info@nitsri.ac.in', '0194-2422032'],
            ['Fax', 'Office of the Registrar', '0194-2420475'],
          ],
        },
      },
    ],
    quickLinks: [
      { label: 'Organisation Structure', pageId: 'org-structure' },
      { label: 'Telephone Directory', pageId: 'directories' },
    ],
  },

  'former-directors': {
    id: 'former-directors',
    section: 'About · Leadership',
    title: 'Former Principals & Directors',
    subtitle: 'Leaders who shaped REC Srinagar and NIT Srinagar since 1960.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Director’s Secretariat',
    roadmap: [
      { id: 'timeline', step: '01', title: 'Leadership Timeline' },
      { id: 'legacy', step: '02', title: 'Institutional Legacy' },
    ],
    sections: [
      {
        id: 'timeline',
        title: 'Official Roll of Former Directors (2002–Present)',
        intro: 'Verified chronological tenure list published on nitsri.ac.in.',
        table: {
          caption: 'Former Directors of NIT Srinagar',
          headers: ['Name', 'From', 'To'],
          rows: [
            ['Prof. A. M. Wani', '30-04-2002', '30-09-2003'],
            ['Prof. M. Y. Khan', '01-10-2003', '07-12-2003'],
            ['Dr. (Mrs.) S. K. Pandey', '08-12-2003', '03-12-2004'],
            ['Shri P. K. Tripathi', '09-12-2004', '26-09-2005'],
            ['Shri M. M. Bhat', '26-09-2005', '18-06-2006'],
            ['Shri A. K. Angurana', '19-06-2006', '23-12-2006'],
            ['Prof. R. K. Wanchoo', '23-12-2006', '03-02-2009'],
            ['Prof. M. S. Mubashshir', '03-02-2009', '30-04-2011'],
            ['Prof. U. C. Ray', '30-04-2011', '16-10-2011'],
            ['Prof. Rajat Gupta', '17-10-2011', '16-10-2016'],
            ['Prof. A. R. Dar', '17-10-2016', '06-08-2017'],
            ['Prof. Manoj Singh Gaur', '06-08-2017', '08-11-2017'],
            ['Prof. Rakesh Sehgal', '09-11-2017', '08-05-2023'],
            ['Prof. Sudhakar Yedla', '11-05-2023', '09-01-2024'],
            ['Prof. A. Ravinder Nath', '10-01-2024', '22-10-2024'],
            ['Prof. Binod Kumar Kanaujia', '23-10-2024', 'Former'],
          ],
        },
      },
      {
        id: 'legacy',
        title: 'Six Decades of Milestones',
        bullets: [
          '1960: Established as Regional Engineering College (REC) Srinagar during the Second Five-Year Plan.',
          '2003: Converted to National Institute of Technology (NIT) Srinagar.',
          '2007: Declared an Institute of National Importance under the NIT Act, 2007 by Parliament of India.',
          '2025–26: Ongoing academic expansion across 12 departments, 5 centres, and Samarth ERP governance.',
        ],
      },
    ],
    quickLinks: [{ label: 'Director’s Desk', pageId: 'director' }, { label: 'About NIT Srinagar', pageId: 'about' }],
  },

  vision: {
    id: 'vision',
    section: 'About',
    title: 'Vision & Mission',
    subtitle: 'Guiding principles powering academic excellence, research, and societal contribution.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of the Registrar',
    roadmap: [
      { id: 'vision', step: '01', title: 'Our Vision' },
      { id: 'mission', step: '02', title: 'Core Mission' },
      { id: 'values', step: '03', title: 'Core Values' },
    ],
    sections: [
      {
        id: 'vision',
        title: 'Vision of the Institution',
        callout: {
          title: 'Official Institute Vision',
          body: 'To establish a unique identity of a pioneer technical Institute by developing a high quality technical manpower and technological resources that aim at economic and social development of the nation as a whole and the region, in particular.',
        },
      },
      {
        id: 'mission',
        title: 'Mission of the Institution',
        bullets: [
          'M1. To create a strong and transformative technical educational environment in which fresh ideas, moral principles, research and excellence nurture with international standards.',
          'M2. To prepare technically educated and broadly talented engineers, future innovators and entrepreneurs, graduates with understanding of the needs and problems of the industry, the society, the state and the nation.',
          'M3. To inculcate the highest degree of confidence, professionalism, academic excellence and engineering ethics in budding engineers.',
        ],
      },
      {
        id: 'values',
        title: 'Institutional Values',
        cards: [
          { title: 'Academic Rigor', description: 'Uncompromising quality in teaching, assessment, and research.' },
          { title: 'Integrity & Transparency', description: 'Accountable governance aligned with statutory norms.' },
          { title: 'Inclusivity', description: 'Equal opportunity and supportive campus life for all learners.' },
        ],
      },
    ],
    quickLinks: [{ label: 'About NIT Srinagar', pageId: 'about' }, { label: 'Departments', pageId: 'departments' }],
  },

  'org-structure': {
    id: 'org-structure',
    section: 'About · Governance',
    title: 'Organisation Structure',
    subtitle: 'Formal administrative hierarchy from the Director across Deans & Associate Deans, 12 Heads of Departments, Professors-in-Charge & Coordinators, CVO, and Guest House Incharge.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of the Registrar',
    keyStats: [
      { value: '26', label: 'Deans & Assoc. Deans' },
      { value: '12', label: 'Heads of Departments' },
      { value: '28', label: 'PICs & Coordinators' },
      { value: '2', label: 'Vigilance & Incharges' },
    ],
    roadmapTitle: 'Hierarchy Navigation',
    roadmap: [
      { id: 'org-deans', step: '01', title: 'Deans & Assoc. Deans', subtitle: '6 Deans · 20 Associate Deans' },
      { id: 'org-hods', step: '02', title: 'Heads of Departments', subtitle: '12 Academic Departments' },
      { id: 'org-pics', step: '03', title: 'PICs & Coordinators', subtitle: '7 PICs · 21 Coordinators' },
      { id: 'org-vigilance', step: '04', title: 'CVO & Incharges', subtitle: 'Vigilance & Guest House' },
      { id: 'hierarchy', step: '05', title: 'Governance Tiers', subtitle: 'Visitor to Central Sections' },
      { id: 'deans', step: '06', title: 'Portfolio Directory', subtitle: 'Quick links by office' },
    ],
    sections: [
      {
        id: 'hierarchy',
        title: 'Institute Governance Tiers',
        table: {
          caption: 'Key governance tiers at NIT Srinagar',
          headers: ['Tier', 'Authority / Body', 'Primary Domain'],
          rows: [
            ['1. Visitor', 'Hon’ble President of India', 'Constitutional Head'],
            ['2. Apex Policy', 'Board of Governors (BoG)', 'Governance & Strategic Oversight'],
            ['3. Statutory Committees', 'Senate · Finance Committee · BWC', 'Academics · Finance · Works'],
            ['4. Executive Head', 'Director, NIT Srinagar', 'Academic & Administrative Leadership'],
            ['5. Academic Portfolios', 'Deans & Heads of Department (HoDs)', 'Teaching, Research, Welfare & Planning'],
            ['6. Administration', 'Registrar & Central Sections', 'Establishment, Estate, Purchase & Accounts'],
          ],
        },
      },
      {
        id: 'deans',
        title: 'Academic & Administrative Portfolios',
        cards: [
          { title: 'Dean (Academic Affairs)', description: 'Programmes, curricula, calendar, admissions, and examinations.', pageId: 'academics' },
          { title: 'Dean (Research & Consultancy)', description: 'Sponsored grants, CRF, patents, MoUs, and Ph.D. research.', pageId: 'research' },
          { title: 'Dean (Students’ Welfare)', description: 'Hostels, scholarships, clubs, counselling, and anti-ragging.', pageId: 'campus-life' },
          { title: 'Dean (Planning & Development)', description: 'Infrastructure growth, BWC coordination, and institutional ranking.', pageId: 'bwc' },
          { title: 'Dean (Alumni & Corporate Relations)', description: 'Alumni engagement, corporate partnerships, and outreach.', pageId: 'alumni' },
          { title: 'Dean (Faculty Welfare)', description: 'Faculty development, recruitment norms, and welfare.', pageId: 'registrar' },
        ],
      },
    ],
    quickLinks: [
      { label: 'Board of Governors', pageId: 'bog' },
      { label: 'All Departments', pageId: 'departments' },
      { label: 'Telephone Directory', pageId: 'directories' },
    ],
  },

  // ---------------- ACADEMICS & ADMISSIONS ----------------
  academics: {
    id: 'academics',
    section: 'Academics',
    title: 'Academic Affairs',
    subtitle: 'Comprehensive overview of programmes, ordinances, credit system, examinations, and student portals at NIT Srinagar.',
    heroImage: MEDIA.library,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of Dean (Academic Affairs)',
    keyStats: [
      { value: '12', label: 'Departments' },
      { value: 'UG · PG · PhD', label: 'Degree Levels' },
      { value: '2', label: 'Semesters / Year' },
      { value: 'Samarth', label: 'ERP Platform' },
    ],
    roadmapTitle: 'Academic Roadmap',
    roadmap: [
      { id: 'overview', step: '01', title: 'Academic Overview' },
      { id: 'pathways', step: '02', title: 'Degree Programmes' },
      { id: 'calendar', step: '03', title: 'Calendar & Exams' },
      { id: 'services', step: '04', title: 'Student Services' },
    ],
    sections: [
      {
        id: 'overview',
        title: 'Outcome-Based Education',
        paragraphs: [
          'The Office of the Dean (Academic Affairs) oversees academic regulations, semester registrations, curriculum modernization, scholarships, and examinations across all engineering, science, humanities, and management cohorts.',
        ],
      },
      {
        id: 'pathways',
        title: 'Explore Degree Levels',
        cards: [
          { title: 'B.Tech (Undergraduate)', badge: 'JoSAA / CSAB', description: 'Four-year programmes across 8 core engineering disciplines.', pageId: 'admissions' },
          { title: 'M.Tech / M.Sc. / MBA / MTIEM', badge: 'CCMT / CCMN', description: 'Specialized postgraduate degrees across departments.', pageId: 'admissions' },
          { title: 'Ph.D. (Doctoral)', badge: 'Full / Sponsored', description: 'Research degrees with institute fellowships and CRF access.', pageId: 'admissions' },
          { title: 'All 12 Departments', badge: 'Directory', description: 'Browse every department, curriculum focus, and head office.', pageId: 'departments' },
        ],
      },
      {
        id: 'calendar',
        title: 'Calendar, Exams & Ordinances',
        cards: [
          { title: 'Academic Calendar', description: 'Autumn & Spring semester dates, holidays, and exam windows.', pageId: 'academic-calendar' },
          { title: 'Examinations & Results', description: 'Date sheets, grading norms, re-evaluation, and backlog rules.', pageId: 'examinations' },
          { title: 'Scholarships', description: 'NSP, merit-cum-means, and tuition remission guidelines.', pageId: 'scholarships' },
          { title: 'Events Calendar', description: 'Conferences, workshops, winter schools, and convocations.', pageId: 'events-calendar' },
        ],
      },
      {
        id: 'services',
        title: 'Digital Academic Platforms',
        cards: [
          { title: 'Samarth ERP Portal', description: 'Online course registration, attendance, grades, and fee remittance.', pageId: 'erp' },
          { title: 'GOAL Portal', description: 'Guided Online Academic Learning & digital resources.', pageId: 'goal' },
        ],
      },
    ],
    quickLinks: [
      { label: 'Admissions Roadmap', pageId: 'admissions' },
      { label: 'Academic Notices', pageId: 'notices' },
    ],
  },

  admissions: {
    id: 'admissions',
    section: 'Academics · Admissions',
    title: 'Admissions 2026 — Where to Start',
    subtitle: 'Clear step-by-step roadmap for B.Tech, M.Tech, M.Sc., MBA, MTIEM, and Ph.D. applicants joining NIT Srinagar.',
    heroImage: MEDIA.heroPoster,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Admissions Cell · Dean (Academic Affairs)',
    keyStats: [
      { value: 'JoSAA', label: 'B.Tech Channel' },
      { value: 'CCMT / CCMN', label: 'M.Tech / M.Sc.' },
      { value: 'Samarth', label: 'Ph.D. Portal' },
      { value: 'HS / OS / DASA', label: 'Seat Quotas' },
    ],
    roadmapTitle: 'Admission to Enrolled',
    roadmap: [
      { id: 'step-1', step: '01', title: 'Select Programme', subtitle: 'UG · PG · Ph.D.' },
      { id: 'step-2', step: '02', title: 'Qualify Entrance', subtitle: 'JEE / GATE / JAM / CAT' },
      { id: 'step-3', step: '03', title: 'Apply & Counselling', subtitle: 'JoSAA / CCMT / Samarth' },
      { id: 'step-4', step: '04', title: 'Verify Documents', subtitle: 'Checklist & Proofs' },
      { id: 'step-5', step: '05', title: 'Pay Fee & Register', subtitle: 'Online Samarth ERP' },
      { id: 'step-6', step: '06', title: 'Report & Enrolled', subtitle: 'Hostel, ID & Classes' },
    ],
    sections: [
      {
        id: 'step-1',
        stepLabel: 'Step 01 · Start Here',
        title: 'Choose Your Programme Level',
        intro: 'Select the admission pathway that matches your academic background.',
        table: {
          caption: 'Overview of admission pathways at NIT Srinagar',
          headers: ['Programme', 'Duration', 'Qualifying Exam', 'Counselling / Portal'],
          rows: [
            ['B.Tech (8 branches)', '4 Years (8 Sem.)', 'JEE Main Paper 1', 'JoSAA / CSAB / DASA'],
            ['M.Tech', '2 Years (4 Sem.)', 'GATE', 'CCMT (or Institute Non-GATE)'],
            ['M.Sc. (Physics, Chem., Maths)', '2 Years (4 Sem.)', 'IIT-JAM', 'CCMN'],
            ['MBA / MTIEM', '2 Years (4 Sem.)', 'CAT / MAT / CMAT / Test', 'Institute Samarth Portal'],
            ['Ph.D. (Full-Time / Sponsored)', '3–5 Years', 'GATE / NET / JRF / Inst. Test', 'nitsriadmission.samarth.edu.in'],
          ],
        },
      },
      {
        id: 'step-2',
        stepLabel: 'Step 02',
        title: 'Verify Eligibility, Reservation & Seat Quotas',
        bullets: [
          'B.Tech seats follow Government of India reservation policies with 50% Home State (Jammu & Kashmir & Ladakh as notified) and 50% Other State quotas.',
          'International and NRI applicants may apply through Direct Admission of Students Abroad (DASA).',
          'Ph.D. applicants should review department-specific eligibility criteria, minimum CGPA/percentage requirements, and NOC rules for sponsored candidates.',
        ],
      },
      {
        id: 'step-3',
        stepLabel: 'Step 03',
        title: 'Complete Counselling & Seat Acceptance',
        paragraphs: [
          'Register on the relevant centralized counselling portal (JoSAA/CSAB for B.Tech, CCMT for M.Tech, CCMN for M.Sc.) and list NIT Srinagar programme choices in order of preference.',
          'After seat allotment, pay the seat acceptance fee online, upload required certificates within the round deadline, and download your Provisional Admission Letter.',
        ],
      },
      {
        id: 'step-4',
        stepLabel: 'Step 04',
        title: 'Prepare Mandatory Document Checklist',
        bullets: [
          'Provisional Seat Allotment Letter & JEE/GATE/JAM/NET Scorecard.',
          'Class X & XII mark sheets, degree/provisional certificates (for PG & Ph.D.), and Transfer/Migration Certificate.',
          'Valid Government Photo ID, Category Certificate (SC/ST/OBC-NCL/EWS/PwD in GoI format where applicable).',
          'Medical Fitness Certificate & signed Anti-Ragging Undertaking.',
        ],
        downloads: [
          { title: 'Online Admission Registration for Provisionally Admitted B.Tech Students 2026', ref: 'NITSRI/ADM/UG-26', format: 'PDF', size: '680 KB', lang: 'English', updated: '24 Aug 2026' },
          { title: 'Documents Required During Physical Reporting — Admission 2026', ref: 'NITSRI/ADM/DOC-26', format: 'PDF', size: '490 KB', lang: 'English', updated: '20 Aug 2026' },
          { title: 'Fee Structure for B.Tech / M.Tech / M.Sc. / MBA Batch 2026', ref: 'NITSRI/FEE/2026', format: 'PDF', size: '780 KB', lang: 'English', updated: '18 Aug 2026' },
          { title: 'Round 3 Provisional Selection List of M.Tech Programme (Autumn 2026)', ref: 'NITSRI/PG/R3-26', format: 'PDF', size: '920 KB', lang: 'English', updated: '14 Aug 2026' },
        ],
      },
      {
        id: 'step-5',
        stepLabel: 'Step 05',
        title: 'Institute Online Registration & Fee Remittance',
        paragraphs: [
          'Once centralized seat allotment is confirmed, complete institute pre-registration on the Samarth ERP portal and remit the balance institute/mess fee strictly via the official digital payment gateway.',
        ],
        callout: {
          title: 'Scholarships & Fee Waivers',
          body: 'Students eligible for SC/ST/PwD or family-income-based tuition remission under Ministry of Education norms can submit income proofs during registration.',
          ctaLabel: 'View Scholarships',
          ctaPageId: 'scholarships',
        },
      },
      {
        id: 'step-6',
        stepLabel: 'Step 06',
        title: 'Physical Reporting, Hostel Allotment & Orientation',
        paragraphs: [
          'Report in person at the Hazratbal campus on the scheduled date carrying originals and one self-attested set of all documents. Hostel rooms and mess accounts are allotted after verification, followed by the institute Orientation Programme.',
        ],
        cards: [
          { title: 'Visit & How to Reach', description: 'Directions from Srinagar Airport, Railway Station & Lal Chowk.', pageId: 'visit' },
          { title: 'Hostels & Mess Guide', description: 'Residential halls, rules, and essentials for incoming students.', pageId: 'hostels' },
          { title: 'Anti-Ragging Undertaking', description: 'Mandatory safety norms and 24×7 helpline details.', pageId: 'anti-ragging' },
        ],
      },
    ],
    quickLinks: [
      { label: 'Admission Notices', pageId: 'notices' },
      { label: 'Samarth ERP', pageId: 'erp' },
      { label: 'Academic Calendar', pageId: 'academic-calendar' },
    ],
    contact: { office: 'Admissions Cell', email: 'admissions@nitsri.ac.in', phone: '+91-194-2420475 (Ext. 2080)' },
  },

  'academic-calendar': {
    id: 'academic-calendar',
    section: 'Academics',
    title: 'Academic Calendar 2026–27',
    subtitle: 'Senate-approved semester dates, course registration windows, holidays, and examination schedules.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of Dean (Academic Affairs)',
    roadmap: [
      { id: 'autumn', step: '01', title: 'Autumn 2026 Highlights' },
      { id: 'spring', step: '02', title: 'Spring 2027 Key Dates' },
      { id: 'downloads', step: '03', title: 'Calendar PDFs' },
    ],
    sections: [
      {
        id: 'autumn',
        title: 'Autumn Semester 2026',
        table: {
          caption: 'Key milestones for Autumn 2026',
          headers: ['Milestone', 'Date / Window'],
          rows: [
            ['End-Term Examinations', '01 Dec – 15 Dec 2026'],
            ['Winter Recess', '20 Dec 2026 – 10 Jan 2027'],
            ['Result Moderation & Publication', 'By 08 Jan 2027'],
          ],
        },
      },
      {
        id: 'spring',
        title: 'Spring Semester 2027',
        table: {
          caption: 'Key milestones for Spring 2027',
          headers: ['Milestone', 'Date / Window'],
          rows: [
            ['Online Course Registration (Samarth)', '11 Jan – 15 Jan 2027'],
            ['Commencement of Classes', '18 Jan 2027'],
            ['Mid-Term Examinations', '10 Feb – 17 Feb 2027'],
            ['Last Teaching Day', '07 May 2027'],
            ['End-Semester Examinations', '12 May – 26 May 2027'],
          ],
        },
      },
      {
        id: 'downloads',
        title: 'Official Downloads',
        downloads: [
          { title: 'Academic Calendar 2026–27 (All Programmes)', ref: 'NITSRI/ACAD/CAL-26', format: 'PDF', size: '680 KB', lang: 'English', updated: '28 Nov 2026' },
          { title: 'List of Closed & Restricted Holidays 2027', ref: 'NITSRI/REG/ORD-284', format: 'PDF', size: '410 KB', lang: 'English / Hindi', updated: '10 Nov 2026' },
        ],
      },
    ],
    quickLinks: [{ label: 'Examinations & Results', pageId: 'examinations' }, { label: 'Events Calendar', pageId: 'events-calendar' }],
  },

  'events-calendar': {
    id: 'events-calendar',
    section: 'Academics · Happenings',
    title: 'Institute Events Calendar',
    subtitle: 'Upcoming conferences, workshops, winter schools, holidays, and academic symposia at NIT Srinagar.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Public Relations & Academic Affairs',
    roadmap: [
      { id: 'upcoming', step: '01', title: 'Upcoming Schedule' },
      { id: 'hosting', step: '02', title: 'Host an Event' },
    ],
    sections: [
      {
        id: 'upcoming',
        title: 'Scheduled Events & Holidays',
        table: {
          caption: 'Upcoming institute calendar events',
          headers: ['Date', 'Event', 'Category', 'Venue'],
          rows: [
            ['23 Dec 2026', 'National Conference on Sustainable Energy Systems', 'Conference', 'Main Auditorium'],
            ['25 Dec 2026', 'Christmas', 'Holiday', 'Institute Closed'],
            ['11 Jan 2027', 'Winter School on Himalayan Glaciology', 'Workshop', 'WRM Seminar Hall'],
            ['26 Jan 2027', 'Republic Day Celebrations', 'Holiday', 'Central Lawn'],
            ['10 Feb 2027', 'Mid-term Examinations', 'Exams', 'Academic Blocks'],
            ['22 Feb 2027', 'Annual Research Scholars’ Colloquium', 'Workshop', 'Common Hall'],
          ],
        },
      },
      {
        id: 'hosting',
        title: 'Booking Seminar Halls & Auditorium',
        paragraphs: [
          'Academic departments, student clubs, and research centres organizing conferences, FDPs, or guest lectures may submit hall reservation requisitions via the Dean (Academic Affairs) or Estate Office at least 14 days in advance.',
        ],
      },
    ],
    quickLinks: [{ label: 'Notices & Circulars', pageId: 'notices' }, { label: 'Academic Calendar', pageId: 'academic-calendar' }],
  },

  examinations: {
    id: 'examinations',
    section: 'Academics',
    title: 'Examinations & Results',
    subtitle: 'Assessment rules, date sheets, backlog registration, grade sheets, and re-evaluation procedures.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Examination Section',
    roadmapTitle: 'Exam to Transcript',
    roadmap: [
      { id: 'rules', step: '01', title: 'Check Rules & Dates', subtitle: 'Grading, schedule & admit card' },
      { id: 'reeval', step: '02', title: 'Paper Viewing / Backlogs', subtitle: 'Inspect scripts or re-register' },
      { id: 'forms', step: '03', title: 'Download Transcript', subtitle: 'Forms, migration & grade cards' },
    ],
    sections: [
      {
        id: 'rules',
        title: 'Evaluation & Grading Guidelines',
        bullets: [
          'Continuous evaluation comprises mid-semester exams, quizzes, lab assessments, assignments, and end-semester exams.',
          'Relative / absolute letter grading (10-point SGPA/CGPA scale) is governed by the respective Senate ordinances.',
          'Provisional grade cards and transcripts are generated digitally through Samarth ERP.',
        ],
      },
      {
        id: 'reeval',
        title: 'Paper Viewing & Special Backlog Registration',
        paragraphs: [
          'Students wishing to inspect evaluated answer scripts may apply within five working days of provisional result declaration through their Head of Department. Eligible backlog candidates register during notified windows.',
        ],
      },
      {
        id: 'forms',
        title: 'Examination Downloads',
        downloads: [
          { title: 'Special Backlog Registration Notice (2019–2022 Batches)', ref: 'NITSRI/EXAM/224', format: 'PDF', size: '510 KB', lang: 'English', updated: '06 Dec 2026' },
          { title: 'Guidelines for Viewing Evaluated Answer Scripts', ref: 'NITSRI/EXAM/210', format: 'PDF', size: '390 KB', lang: 'English', updated: '21 Nov 2026' },
          { title: 'Official Transcript & Migration Application Form', ref: 'NITSRI/EXAM/TR-01', format: 'PDF', size: '280 KB', lang: 'English', updated: '05 Oct 2026' },
        ],
      },
    ],
    quickLinks: [{ label: 'Samarth ERP', pageId: 'erp' }, { label: 'Academic Notices', pageId: 'notices' }],
  },

  erp: {
    id: 'erp',
    section: 'Academics · Digital Services',
    title: 'Samarth ERP & eOffice',
    subtitle: 'Integrated digital governance platform for students, faculty, and administrative staff.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Computer Services Centre',
    roadmapTitle: 'Portal Onboarding',
    roadmap: [
      { id: 'modules', step: '01', title: 'Explore Modules', subtitle: 'Student, Ph.D., eOffice & fees' },
      { id: 'howto', step: '02', title: 'First-Time Login', subtitle: 'Institute email & MFA setup' },
      { id: 'help', step: '03', title: 'Get Support', subtitle: 'Resets & ticket escalation' },
    ],
    sections: [
      {
        id: 'modules',
        title: 'Key Services Available on Samarth',
        cards: [
          { title: 'Student Lifecycle', description: 'Semester registration, attendance, admit cards, grades, and fees.' },
          { title: 'Ph.D. Admissions', description: 'Online application submission, tracking, and interview calls.' },
          { title: 'Employee & eOffice', description: 'Leave management, payroll, service book, and digital file tracking.' },
          { title: 'Procurement & Accounts', description: 'Integrated billing and audit-ready financial records.' },
        ],
      },
      {
        id: 'howto',
        title: 'How to Access',
        bullets: [
          'Use your institute-issued @nitsri.ac.in email credentials to authenticate.',
          'Never share passwords or OTPs; enable multi-factor verification where prompted.',
          'Report login lockouts or mismatched course registrations to the ERP Help Desk.',
        ],
      },
      {
        id: 'help',
        title: 'ERP Help Desk',
        callout: {
          title: 'Computer Services Centre Support',
          body: 'For password resets, portal access, or fee reconciliation issues, email erp@nitsri.ac.in or submit a ticket through the Feedback page.',
          ctaLabel: 'Open Feedback & Support',
          ctaPageId: 'feedback',
        },
      },
    ],
    quickLinks: [{ label: 'IT & Cyber Policies', pageId: 'it-policies' }, { label: 'Admissions Portal', pageId: 'admissions' }],
  },

  goal: {
    id: 'goal',
    section: 'Academics · Digital Learning',
    title: 'GOAL & E-Learning Resources',
    subtitle: 'Digital courseware, LMS links, Swayam/NPTEL credit transfers, and remote library tools.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Computer Services Centre & Central Library',
    roadmap: [
      { id: 'overview', step: '01', title: 'Digital Learning Hub' },
      { id: 'platforms', step: '02', title: 'Supported Platforms' },
    ],
    sections: [
      {
        id: 'overview',
        title: 'Online Course Access',
        paragraphs: [
          'NIT Srinagar integrates national digital learning ecosystems with classroom instruction so students can access lecture notes, recorded seminars, assignments, and recognized online elective credits.',
        ],
      },
      {
        id: 'platforms',
        title: 'National & Institute Resources',
        cards: [
          { title: 'SWAYAM / NPTEL', description: 'Approved MOOC electives eligible for credit transfer per Senate norms.' },
          { title: 'Central Library E-Resources', description: 'IEEE, ScienceDirect, Springer, Turnitin, and Koha OPAC.', pageId: 'library' },
          { title: 'Samarth Course Portal', description: 'Semester enrolment and internal academic notices.', pageId: 'erp' },
        ],
      },
    ],
    quickLinks: [{ label: 'Central Library', pageId: 'library' }, { label: 'Samarth ERP', pageId: 'erp' }],
  },

  scholarships: {
    id: 'scholarships',
    section: 'Academics · Welfare',
    title: 'Scholarships & Financial Aid',
    subtitle: 'Central Sector, State/UT, merit-cum-means, and tuition remission schemes for eligible students.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Scholarship Cell · Dean (Students’ Welfare)',
    roadmapTitle: 'Aid to Disbursement',
    roadmap: [
      { id: 'schemes', step: '01', title: 'Check Eligible Scheme', subtitle: 'NSP, remission & state aid' },
      { id: 'apply', step: '02', title: 'Apply & Verify (NSP)', subtitle: 'Portal submission & institute check' },
      { id: 'docs', step: '03', title: 'View Latest Circulars', subtitle: 'Deadlines & release notices' },
    ],
    sections: [
      {
        id: 'schemes',
        title: 'Available Scholarship Categories',
        table: {
          caption: 'Key scholarships supported at NIT Srinagar',
          headers: ['Scheme / Portal', 'Target Group', 'Mode'],
          rows: [
            ['National Scholarship Portal (NSP)', 'Central Sector, Top-Class SC/ST, Post-Matric', 'Annual Online'],
            ['Institute Tuition Remission', 'Eligible EWS / Family Income Brackets', 'Semester Verification'],
            ['J&K & State Government Schemes', 'Domicile merit & reserved category students', 'Online / State Portal'],
            ['Institute / Ph.D. Assistantships', 'GATE/NET qualified M.Tech & Ph.D. scholars', 'Monthly Stipend'],
          ],
        },
      },
      {
        id: 'apply',
        title: 'Verification Workflow',
        bullets: [
          'Submit fresh or renewal applications on NSP before the notified cutoff date.',
          'Complete institute-level biometric/document verification at the Scholarship Cell.',
          'Keep active Aadhaar-seeded bank accounts linked for Direct Benefit Transfer (DBT).',
        ],
      },
      {
        id: 'docs',
        title: 'Latest Scholarship Circulars',
        downloads: [
          { title: 'NSP Renewal Verification Deadline Extension Notice', ref: 'NITSRI/SW/142', format: 'PDF', size: '340 KB', lang: 'English', updated: '08 Dec 2026' },
          { title: 'Income Certificate Format for Tuition Fee Remission', ref: 'NITSRI/SW/FEE-04', format: 'PDF', size: '210 KB', lang: 'English / Hindi', updated: '18 Aug 2026' },
        ],
      },
    ],
    quickLinks: [{ label: 'Student Notifications', pageId: 'notices' }, { label: 'Counselling Cell', pageId: 'counselling-cell' }],
  },

  // ---------------- DEPARTMENTS, CENTRES & FACILITIES ----------------
  departments: {
    id: 'departments',
    section: 'Academics · Directory',
    title: 'All Departments',
    subtitle: 'Eight engineering departments, three applied science departments, and Humanities, Social Sciences & Management — plus specialized centres.',
    heroImage: MEDIA.campus2,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of Dean (Academic Affairs)',
    keyStats: [
      { value: '8', label: 'Engineering' },
      { value: '4', label: 'Sciences & HSS&M' },
      { value: '5', label: 'Research Centres' },
      { value: '200+', label: 'Faculty' },
    ],
    roadmapTitle: 'Browse Units',
    roadmap: [
      { id: 'engineering', step: '01', title: 'Engineering (8)' },
      { id: 'sciences', step: '02', title: 'Sciences & HSS&M (4)' },
      { id: 'centres-link', step: '03', title: 'Centres & Facilities' },
    ],
    sections: [
      {
        id: 'engineering',
        title: 'Engineering Departments',
        intro: 'Select any department to open its full overview, programmes, laboratories, and focus areas.',
        cards: [], // Rendered dynamically from DEPARTMENTS in InstitutePage
      },
      {
        id: 'sciences',
        title: 'Sciences, Humanities & Management',
        cards: [], // Rendered dynamically
      },
      {
        id: 'centres-link',
        title: 'Specialized Centres & Shared Facilities',
        cards: [
          { title: 'View All Research Centres', badge: '5 Centres', description: 'CRF, IIEDC, Water Resources, CSC & iDream Centre of Excellence.', pageId: 'centres' },
          { title: 'View All Campus Facilities', badge: 'Amenities', description: 'Central Library, Hostels, Medical Unit, Sports, Workshop & Guest House.', pageId: 'facilities' },
        ],
      },
    ],
    quickLinks: [
      { label: 'Research Centres', pageId: 'centres' },
      { label: 'Campus Facilities', pageId: 'facilities' },
      { label: 'Admissions 2026', pageId: 'admissions' },
    ],
  },

  centres: {
    id: 'centres',
    section: 'Departments & Centres',
    title: 'Specialized Centres',
    subtitle: 'Interdisciplinary research, computing, incubation, hydrology, and skill development hubs serving the campus and region.',
    heroImage: MEDIA.research,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of Dean (Research & Consultancy)',
    roadmap: [
      { id: 'list', step: '01', title: 'All Centres (5)' },
      { id: 'access', step: '02', title: 'Booking & Collaboration' },
    ],
    sections: [
      {
        id: 'list',
        title: 'Research & Service Centres',
        intro: 'Click any centre to view instrumentation, mandate, and focus areas.',
        cards: [], // Rendered dynamically from DEPARTMENTS category='centres'
      },
      {
        id: 'access',
        title: 'Centres Leadership Directory',
        table: {
          caption: 'Official Centre Heads and emails sourced from nitsri.ac.in',
          headers: ['Centre', 'Head / Chairman', 'Email'],
          rows: [
            ['Computer Services Centre (CSC)', 'Prof. Najeeb-ud-Din', 'cmcsc@nitsri.ac.in'],
            ['Water Resources Management Centre (WRM)', 'Prof. Abdul Qayoom Dar', 'wrmc@nitsri.ac.in'],
            ['Innovation, Incubation & Entrepreneurship (IIEDC)', 'Prof. Babar Ahmad', 'babar@nitsri.ac.in'],
            ['Central Research Facility Centre (CRFC)', 'Dr. Shahid Saleem', 'shahid@nitsri.ac.in'],
            ['iDream Centre of Excellence', 'Dr. Kowsar Majid', 'kowsar@nitsri.ac.in'],
          ],
        },
        paragraphs: [
          'Academic institutions, startups, and industry teams may request analytical testing slots at the Central Research Facility or technical consultancy through the Water Resources Management Centre.',
        ],
        callout: {
          title: 'Collaborate With NIT Srinagar',
          body: 'Explore sponsored research, MoUs, and testing services coordinated by Dean (R&C).',
          ctaLabel: 'Consultancy & Industry',
          ctaPageId: 'consultancy',
        },
      },
    ],
    quickLinks: [
      { label: 'All Departments', pageId: 'departments' },
      { label: 'Campus Facilities', pageId: 'facilities' },
    ],
  },

  facilities: {
    id: 'facilities',
    section: 'Campus Infrastructure',
    title: 'Campus Facilities',
    subtitle: 'Academic, residential, healthcare, computing, procurement, and recreational amenities across the Hazratbal campus.',
    heroImage: MEDIA.campus1,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Estate & Campus Services',
    roadmap: [
      { id: 'academic-fac', step: '01', title: 'Academic & Digital' },
      { id: 'residential', step: '02', title: 'Residential & Welfare' },
      { id: 'operations', step: '03', title: 'Workshops & Operations' },
    ],
    sections: [
      {
        id: 'academic-fac',
        title: 'Academic, Library & Digital Facilities',
        cards: [
          { title: 'Central Library (LIRC)', badge: 'Prof. Hamida-un-Nisa', description: 'Koha & RFID automated library with Turnitin, Grammarly, Shodhganga & APC Support (ONOS).', pageId: 'library' },
          { title: 'Computer Services Centre', badge: 'Dr. M. Ahsan Chishti', description: 'Data Center, Network Team, Web Team, campus fibre backbone & central labs.', pageId: 'department-detail', param: 'csc' },
          { title: 'Central Research Facility', badge: 'Dr. Shahid Saleem', description: 'Sophisticated characterization & spectroscopy instrumentation (CRFC).', pageId: 'department-detail', param: 'crf' },
        ],
      },
      {
        id: 'residential',
        title: 'Residential, Health & Sports Amenities',
        cards: [
          { title: 'Hostels & Dining', badge: 'Dean SW & Wardens', description: 'On-campus boys’ & girls’ hostels with managed dining messes & heating.', pageId: 'hostels' },
          { title: 'Medical Unit', badge: 'OPD · 24×7 Care', description: 'OPD, Pharmacy, X-Ray & ECG, Pathology Lab, Ward, Dental & Mental Health Counseling.', pageId: 'medical' },
          { title: 'Sports & Gymkhana', badge: 'Dr. Tanveer Rasool', description: 'Playgrounds, indoor courts, gymnasium, and Inter-NIT teams.', pageId: 'sports' },
          { title: 'Institute Guest House', badge: 'Dr. Omkar Singh', description: 'Accommodation for visiting faculty, examiners, and official guests.', pageId: 'guest-house' },
        ],
      },
      {
        id: 'operations',
        title: 'Technical Support & Administration',
        cards: [
          { title: 'Central Workshop', description: 'Fabrication, carpentry, machining, foundry, and prototyping support for labs.' },
          { title: 'Central Purchase Unit (CPU)', description: 'Transparent procurement and tendering through GeM and CPPP.', pageId: 'tenders' },
          { title: 'Samarth ERP & eOffice', description: 'Paperless academic records, leave, and institutional workflows.', pageId: 'erp' },
          { title: 'Bank, ATM & Post Office', description: 'On-campus banking, ATM services, and postal counter for residents.' },
        ],
      },
    ],
    quickLinks: [
      { label: 'Visit the Campus', pageId: 'visit' },
      { label: 'Campus Life', pageId: 'campus-life' },
    ],
  },

  // ---------------- RESEARCH ----------------
  research: {
    id: 'research',
    section: 'Research & Outreach',
    title: 'Research & Consultancy',
    subtitle: 'High-altitude engineering, sustainable materials, hydrology, computing, patents, and industry partnerships.',
    heroImage: MEDIA.research,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of Dean (Research & Consultancy)',
    keyStats: [
      { value: '5', label: 'Research Centres' },
      { value: 'DST · SERB', label: 'Major Agencies' },
      { value: 'CRF', label: 'Central Facility' },
      { value: 'IIEDC', label: 'Startup Hub' },
    ],
    roadmap: [
      { id: 'overview', step: '01', title: 'Research Ecosystem' },
      { id: 'pillars', step: '02', title: 'Explore Research Areas' },
      { id: 'opportunities', step: '03', title: 'Scholar & Project Roles' },
    ],
    sections: [
      {
        id: 'overview',
        title: 'Research Shaped by the Himalayas',
        paragraphs: [
          'The Office of the Dean (Research & Consultancy) promotes externally funded research, interdisciplinary centres, patent protection, consultancy services, and industry collaborations with national laboratories and global universities.',
        ],
      },
      {
        id: 'pillars',
        title: 'Research Portfolio',
        cards: [
          { title: 'Thrust Areas', description: 'Cold-climate materials, seismic resilience, clean energy & AI.', pageId: 'thrust-areas' },
          { title: 'Funded Projects', description: 'DST, SERB, DBT, MoE, and DRDO sponsored grants.', pageId: 'funded-projects' },
          { title: 'Patents & IP', description: 'Filed, published, and granted intellectual property.', pageId: 'patents' },
          { title: 'Publications', description: 'Peer-reviewed journals, books, and conference proceedings.', pageId: 'publications' },
          { title: 'Consultancy & Industry', description: 'Technical testing, audits, and advisory for J&K and India.', pageId: 'consultancy' },
          { title: 'Collaborations & MoUs', description: 'Academic partnerships with IITs, NITs, and agencies.', pageId: 'mous' },
        ],
      },
      {
        id: 'opportunities',
        title: 'Doctoral & Project Opportunities',
        cards: [
          { title: 'Ph.D. Admissions 2026–27', description: 'Join full-time or sponsored doctoral programmes.', pageId: 'admissions' },
          { title: 'JRF / SRF & Project Positions', description: 'Open research associate and fellowship vacancies.', pageId: 'jobs' },
          { title: 'Continuing Education & FDPs', description: 'Short-term courses, winter schools, and workshops.', pageId: 'continuing-education' },
        ],
      },
    ],
    quickLinks: [{ label: 'Research Centres', pageId: 'centres' }, { label: 'Jobs & JRF', pageId: 'jobs' }],
  },

  'thrust-areas': {
    id: 'thrust-areas',
    section: 'Research',
    title: 'Research Thrust Areas',
    subtitle: 'Priority scientific and engineering themes where NIT Srinagar concentrates labs and grants.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Dean (Research & Consultancy)',
    roadmap: [{ id: 'themes', step: '01', title: 'Core Themes' }],
    sections: [
      {
        id: 'themes',
        title: 'Priority Domains',
        cards: [
          { title: 'Himalayan Hydrology & Climate', description: 'Glaciology, Dal Lake ecology, snowmelt forecasting, and watershed resilience.' },
          { title: 'Seismic & Infrastructure Engineering', description: 'Earthquake-resistant structures, slope stability, and mountain highways.' },
          { title: 'Advanced & Cold-Climate Materials', description: 'Nanomaterials, corrosion resistance, and aerospace alloys.' },
          { title: 'Clean Energy & Smart Grids', description: 'Micro-hydro, high-altitude solar systems, and power electronics.' },
          { title: 'AI, IoT & Cybersecurity', description: 'Machine learning, wireless networks, remote sensing, and embedded systems.' },
          { title: 'Green Process Engineering', description: 'Catalysis, wastewater purification, and sustainable chemical processing.' },
        ],
      },
    ],
    quickLinks: [{ label: 'Central Research Facility', pageId: 'department-detail', param: 'crf' }, { label: 'Funded Projects', pageId: 'funded-projects' }],
  },

  'funded-projects': {
    id: 'funded-projects',
    section: 'Research',
    title: 'Funded Projects & Sponsored Grants',
    subtitle: 'Externally funded research grants driving innovation across engineering and science departments.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Dean (Research & Consultancy)',
    roadmap: [{ id: 'agencies', step: '01', title: 'Funding Agencies' }, { id: 'guidelines', step: '02', title: 'Proposal Guidelines' }],
    sections: [
      {
        id: 'agencies',
        title: 'Partnering Agencies',
        bullets: [
          'Department of Science & Technology (DST) & Anusandhan National Research Foundation (ANRF/SERB)',
          'Ministry of Education (SPARC, IMPRINT, STARS) & AICTE',
          'Defence Research & Development Organisation (DRDO) & ISRO',
          'Ministry of Jal Shakti, Bureau of Indian Standards (BIS), and J&K Science & Technology Council',
        ],
      },
      {
        id: 'guidelines',
        title: 'Grant Administration & Forms',
        downloads: [
          { title: 'Sponsored Project Submission & Overhead Guidelines', ref: 'NITSRI/RDC/PRJ-01', format: 'PDF', size: '560 KB', lang: 'English', updated: '14 Oct 2026' },
        ],
      },
    ],
    quickLinks: [{ label: 'JRF / SRF Positions', pageId: 'jobs' }, { label: 'Research Overview', pageId: 'research' }],
  },

  patents: {
    id: 'patents',
    section: 'Research',
    title: 'Patents & Intellectual Property',
    subtitle: 'Technology disclosures, IPR support, and patents filed/granted by NIT Srinagar faculty and scholars.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'IIEDC & Dean (R&C)',
    roadmap: [{ id: 'ipr', step: '01', title: 'IPR Cell & Support' }, { id: 'process', step: '02', title: 'Filing Roadmap' }],
    sections: [
      {
        id: 'ipr',
        title: 'Intellectual Property Cell',
        paragraphs: [
          'Through the Innovation, Incubation & Entrepreneurship Development Centre (IIEDC), NIT Srinagar supports prior-art search, patent drafting, filing reimbursements, and technology commercialization.',
        ],
      },
      {
        id: 'process',
        title: 'Patent Filing Process',
        bullets: [
          'Submit Invention Disclosure Form (IDF) to the IPR coordinator.',
          'Complete prior-art novelty assessment and technical review.',
          'File provisional/complete specification with the Indian Patent Office.',
        ],
      },
    ],
    quickLinks: [{ label: 'IIEDC Centre', pageId: 'department-detail', param: 'iiedc' }, { label: 'Publications', pageId: 'publications' }],
  },

  publications: {
    id: 'publications',
    section: 'Research',
    title: 'Publications & Research Output',
    subtitle: 'Scholarly journals, monographs, and conference papers indexed in Scopus, Web of Science, and IEEE Xplore.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Dean (R&C) & Central Library',
    roadmap: [{ id: 'access', step: '01', title: 'Digital Repositories' }],
    sections: [
      {
        id: 'access',
        title: 'Scholarly Indexing & Ethics',
        paragraphs: [
          'Faculty and doctoral scholars publish across leading peer-reviewed journals in engineering, physical sciences, and management. Research integrity is supported by Central Library anti-plagiarism platforms including Turnitin.',
        ],
        cards: [
          { title: 'Central Library E-Resources', description: 'Access IEEE, ScienceDirect, Springer & institutional theses.', pageId: 'library' },
          { title: 'Annual Report Archive', description: 'Department-wise yearly publication summaries.', pageId: 'about' },
        ],
      },
    ],
    quickLinks: [{ label: 'Central Library', pageId: 'library' }, { label: 'Patents', pageId: 'patents' }],
  },

  consultancy: {
    id: 'consultancy',
    section: 'Research · Industry',
    title: 'Consultancy & Testing Services',
    subtitle: 'Specialized structural, geotechnical, material, water-quality, and energy audits for public & private sectors.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Dean (Research & Consultancy)',
    roadmap: [{ id: 'services', step: '01', title: 'Testing Domains' }, { id: 'engage', step: '02', title: 'How to Engage' }],
    sections: [
      {
        id: 'services',
        title: 'Key Consultancy Capabilities',
        bullets: [
          'Civil Engineering: Concrete/material testing, bridge audits, seismic & landslide assessments.',
          'Water Resources: Watershed mapping, hydrological modelling, and water-quality analysis.',
          'Electrical & Mechanical: Power system studies, energy audits, and cold-climate design.',
          'CRF & Metallurgy: Spectroscopy, microscopy, corrosion, and failure diagnostics.',
        ],
      },
      {
        id: 'engage',
        title: 'Initiate a Consultancy Request',
        paragraphs: [
          'Government departments, PSUs, and industry partners may write to the Office of the Dean (Research & Consultancy) at deanresearch@nitsri.ac.in with project scope and testing specifications.',
        ],
      },
    ],
    quickLinks: [{ label: 'Collaborations & MoUs', pageId: 'mous' }, { label: 'Placements', pageId: 'placements' }],
  },

  mous: {
    id: 'mous',
    section: 'Research · Industry',
    title: 'Collaborations & MoUs',
    subtitle: 'Active academic, scientific, and industry Memoranda of Understanding.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Dean (Research & Consultancy)',
    roadmap: [{ id: 'overview', step: '01', title: 'Partnership Scope' }],
    sections: [
      {
        id: 'overview',
        title: 'Strategic Partnerships',
        paragraphs: [
          'NIT Srinagar maintains active MoUs with premier IITs, NITs, national research organizations, J&K higher-education institutions (including joint training programmes such as GCW MA Road), and industry partners for faculty exchange, student internships, and joint labs.',
        ],
      },
    ],
    quickLinks: [{ label: 'Consultancy', pageId: 'consultancy' }, { label: 'Research Overview', pageId: 'research' }],
  },

  'continuing-education': {
    id: 'continuing-education',
    section: 'Research · Outreach',
    title: 'Continuing Education & FDPs',
    subtitle: 'Short-term courses, Faculty Development Programmes, winter schools, and national workshops.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Academic Affairs & R&C',
    roadmap: [{ id: 'programmes', step: '01', title: 'Upcoming & Ongoing' }],
    sections: [
      {
        id: 'programmes',
        title: 'Workshops & Training Programmes',
        bullets: [
          'Winter School on Himalayan Glaciology (January 2027, Water Resources Centre).',
          'Five-day courses in chemical engineering modelling, AI/ML training, and sustainable energy.',
          'BIS standards awareness programmes and quality workshops for undergraduate engineers.',
        ],
      },
    ],
    quickLinks: [{ label: 'Events Calendar', pageId: 'events-calendar' }, { label: 'Notices', pageId: 'notices' }],
  },

  // ---------------- CAMPUS LIFE ----------------
  'campus-life': {
    id: 'campus-life',
    section: 'Campus Life',
    title: 'Campus Life at Hazratbal',
    subtitle: 'Residential life beside Dal Lake combining hostels, sports, student clubs, library, healthcare, and cultural traditions.',
    heroImage: MEDIA.campus2,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of Dean (Students’ Welfare)',
    roadmap: [
      { id: 'living', step: '01', title: 'Residential Living' },
      { id: 'activities', step: '02', title: 'Clubs, Sports & Culture' },
      { id: 'support', step: '03', title: 'Safety & Support' },
    ],
    sections: [
      {
        id: 'living',
        title: 'Living on Campus',
        cards: [
          { title: 'Hostels & Dining', description: 'Safe residential halls and mess facilities for students.', pageId: 'hostels' },
          { title: 'Central Library (LIRC)', description: 'RFID-automated study halls & digital databases.', pageId: 'library' },
          { title: 'Medical Unit', description: 'On-campus doctors, dispensary, and 24×7 ambulance.', pageId: 'medical' },
          { title: 'Guest House', description: 'Visitor accommodation near Dal Lake.', pageId: 'guest-house' },
        ],
      },
      {
        id: 'activities',
        title: 'Student Engagement',
        cards: [
          { title: 'Clubs & Societies', description: 'Technical, robotics, IEEE, coding, literary & music clubs.', pageId: 'clubs' },
          { title: 'Sports & Gymkhana', description: 'Playgrounds, courts, fitness & Inter-NIT squads.', pageId: 'sports' },
          { title: 'Student Achievements', description: 'National awards, festivals & technical milestones.', pageId: 'achievements' },
        ],
      },
      {
        id: 'support',
        title: 'Welfare & Statutory Safety',
        cards: [
          { title: 'Anti-Ragging & Helpline', description: 'Zero-tolerance policy & 1800-180-5522 helpline.', pageId: 'anti-ragging' },
          { title: 'Counselling & Grievance Cell', description: 'Academic mentoring and wellness support.', pageId: 'counselling-cell' },
          { title: 'Internal Complaints Committee', description: 'PoSH Act 2013 compliance & women’s safety.', pageId: 'icc' },
        ],
      },
    ],
    quickLinks: [{ label: 'Campus Facilities', pageId: 'facilities' }, { label: 'Visit Campus', pageId: 'visit' }],
  },

  hostels: {
    id: 'hostels',
    section: 'Campus Life',
    title: 'Hostels & Mess Facilities',
    subtitle: 'Fully residential campus managed by the Dean (Students’ Welfare), Chief Warden, and hostel wardens.',
    heroImage: MEDIA.campus1,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Chief Warden Office',
    roadmap: [{ id: 'overview', step: '01', title: 'Residential Overview' }, { id: 'rules', step: '02', title: 'Rules & Mess Rebate' }],
    sections: [
      {
        id: 'overview',
        title: 'Student Hostels & Administration',
        paragraphs: [
          'NIT Srinagar is a residential institute offering on-campus hostel accommodation for UG, PG, and Ph.D. scholars with Wi-Fi connectivity, common rooms, reading areas, central heating support in winter, and dining messes.',
        ],
        table: {
          caption: 'Official Hostel & Mess administration contacts from nitsri.ac.in',
          headers: ['Portfolio', 'Officer', 'Official Email / Phone'],
          rows: [
            ['Dean Students’ Welfare', 'Prof. Mohammad Abid Bazaz', 'deanstudentswelfare@nitsri.ac.in · +91-8713812200'],
            ['Associate Dean, Boys’ Hostel', 'Dr. Maktedar Shrikant Shivaji', 'assocdean.boyshostel@nitsri.ac.in'],
            ['Associate Dean, Girls’ Hostel', 'Dr. Fatima Jalid', 'assocdean.girlshostel@nitsri.ac.in'],
            ['Associate Dean, Students’ Mess', 'Dr. Shashikant Kumar', 'assocdean.mess@nitsri.ac.in'],
            ['Chairman, Students’ Mess', 'Prof. Abdul Hamid Bhat', 'chairmanstudentmess@nitsri.net · +91-9419077713'],
          ],
        },
      },
      {
        id: 'rules',
        title: 'Mess, Leave & Anti-Ragging Norms',
        bullets: [
          'Boarders leaving campus during vacations must register departure with their respective warden at least 48 hours in advance for mess rebate.',
          'Quiet hours, visitor timings, and anti-ragging undertakings are strictly enforced across all halls.',
        ],
      },
    ],
    quickLinks: [{ label: 'Anti-Ragging Policy', pageId: 'anti-ragging' }, { label: 'Medical Unit', pageId: 'medical' }],
    contact: { office: 'Hostel Administration', email: 'deanstudentswelfare@nitsri.ac.in', phone: '+91-8713812200' },
  },

  library: {
    id: 'library',
    section: 'Campus Facilities',
    title: 'Central Library (LIRC)',
    subtitle: 'Library and Information Resource Centre established in 1960 with 68,000+ documents, Koha automation, and RFID access.',
    heroImage: MEDIA.library,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Central Library',
    keyStats: [
      { value: '68,000+', label: 'Books & Volumes' },
      { value: 'RFID', label: 'Automation' },
      { value: 'Koha', label: 'Library Software' },
      { value: '11 PM', label: 'Exam Hours' },
    ],
    roadmap: [{ id: 'collections', step: '01', title: 'Collections & Tech' }, { id: 'eresources', step: '02', title: 'Digital Databases' }],
    sections: [
      {
        id: 'collections',
        title: 'Print & Reading Facilities',
        paragraphs: [
          'Serving as the academic heart of NIT Srinagar, the Central Library hosts textbooks, reference volumes, bound journals, doctoral theses, and quiet reading halls with extended evening hours during examinations.',
        ],
      },
      {
        id: 'eresources',
        title: 'Research Support Tools & E-Resources',
        bullets: [
          'Turnitin anti-plagiarism & Grammarly academic writing support.',
          'Reference Management Tools, Shodhganga thesis repository & APC Support (ONOS).',
          'IEEE Xplore Digital Library, ScienceDirect, SpringerLink & Koha OPAC (opac.nitsri.ac.in).',
        ],
      },
    ],
    quickLinks: [{ label: 'GOAL E-Learning', pageId: 'goal' }, { label: 'Publications', pageId: 'publications' }],
    contact: { office: 'Prof. Hamida-un-Nisa Chisti · Chairman LIRC', email: 'chairman_lirc@nitsri.ac.in', phone: '0194-2422032' },
  },

  medical: {
    id: 'medical',
    section: 'Campus Facilities',
    title: 'Medical Unit',
    subtitle: 'On-campus primary healthcare clinic, dispensary, and 24×7 ambulance support for students and staff.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Health & Wellness · Medical Unit',
    roadmap: [{ id: 'services', step: '01', title: 'Clinical & Wellness Services' }],
    sections: [
      {
        id: 'services',
        title: 'Clinical Facilities & Mental Health Support',
        cards: [
          { title: 'OPD & Observation Ward', description: 'Outpatient consultation by resident medical officers, nursing staff & observation beds.' },
          { title: 'Pharmacy & Diagnostics', description: 'Dispensing pharmacy, X-Ray & ECG services, Pathology & Biochemistry Lab.' },
          { title: 'Dental Facility', description: 'On-campus dental check-up and primary care services.' },
          { title: 'Mental Health Counseling', description: 'Confidential student & staff wellness and group counselling sessions.' },
        ],
      },
    ],
    quickLinks: [{ label: 'Counselling Cell', pageId: 'counselling-cell' }, { label: 'Hostels', pageId: 'hostels' }],
    contact: { office: 'Prof. Gausia Qazi · PIC Health & Wellness', email: 'info@nitsri.ac.in', phone: '0194-2422032' },
  },

  clubs: {
    id: 'clubs',
    section: 'Campus Life',
    title: 'Clubs & Societies',
    subtitle: 'Student-run technical chapters, coding communities, cultural troupes, literary circles, and social initiatives.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Students’ Gymkhana',
    roadmap: [{ id: 'technical', step: '01', title: 'Technical & Innovation' }, { id: 'cultural', step: '02', title: 'Cultural & Social' }],
    sections: [
      {
        id: 'technical',
        title: 'Technical Clubs & Professional Chapters',
        cards: [
          { title: 'IEEE & ACM Chapters', description: 'Workshops, coding challenges, and technical paper presentations.' },
          { title: 'Robotics, SAE & Aero Clubs', description: 'Hands-on prototyping and national engineering competitions.' },
          { title: 'BIS Standards Club', description: 'Quality awareness and standardization competitions.', pageId: 'bis' },
        ],
      },
      {
        id: 'cultural',
        title: 'Arts, Music, Literary & Outreach',
        bullets: [
          'Music & Performing Arts ensembles representing NIT Srinagar at national conclave events.',
          'Annual cultural festival (Rangreza), debating, photography, and heritage clubs.',
          'NSS & community outreach drives across Srinagar.',
        ],
      },
    ],
    quickLinks: [{ label: 'Achievements', pageId: 'achievements' }, { label: 'Sports', pageId: 'sports' }],
  },

  sports: {
    id: 'sports',
    section: 'Campus Life',
    title: 'Sports & Students’ Gymkhana',
    subtitle: 'Outdoor grounds, indoor courts, fitness facilities, and Inter-NIT athletic representation.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Physical Education & Sports Section',
    roadmap: [{ id: 'venues', step: '01', title: 'Sports Infrastructure' }],
    sections: [
      {
        id: 'venues',
        title: 'Athletic Facilities',
        bullets: [
          'Football, cricket, and athletics grounds on campus.',
          'Basketball, volleyball, badminton, and table tennis courts.',
          'Student gymnasium and regular Inter-NIT, state, and inter-hostel tournaments.',
        ],
      },
    ],
    quickLinks: [{ label: 'Achievements', pageId: 'achievements' }, { label: 'Campus Life', pageId: 'campus-life' }],
    contact: { office: 'Dr. Tanveer Rasool Dar · Assoc. Dean Sports', email: 'assocdean.sports@nitsri.ac.in', phone: '0194-2422032' },
  },

  'guest-house': {
    id: 'guest-house',
    section: 'Campus Facilities',
    title: 'Institute Guest House',
    subtitle: 'Visitor accommodation for official institute guests, external examiners, conference speakers, and alumni.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Estate & Guest House Office',
    roadmap: [{ id: 'booking', step: '01', title: 'Booking Procedure' }],
    sections: [
      {
        id: 'booking',
        title: 'Reservation & Location',
        paragraphs: [
          'Located within the serene Hazratbal campus overlooking the Himalayan foothills, the Guest House offers dining and furnished rooms for visiting academicians and official delegations. Bookings are processed through the sponsoring department or Registrar office.',
        ],
      },
    ],
    quickLinks: [{ label: 'Visit & Directions', pageId: 'visit' }, { label: 'Campus Facilities', pageId: 'facilities' }],
    contact: { office: 'Dr. Omkar Singh · Incharge Guest House', email: 'info@nitsri.ac.in', phone: '0194-2422032' },
  },

  achievements: {
    id: 'achievements',
    section: 'Campus Life',
    title: 'Student & Institute Achievements',
    subtitle: 'Highlights across sports, music, cultural representation, hackathons, and technical innovation.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Dean (Students’ Welfare)',
    roadmap: [{ id: 'highlights', step: '01', title: 'Key Highlights' }],
    sections: [
      {
        id: 'highlights',
        title: 'Recent Accolades',
        cards: [
          { title: 'National Wellbeing Conclave', description: 'Cultural delegation showcased J&K’s heritage, music, and crafts.' },
          { title: 'Inter-NIT Sports', description: 'Medals and team qualifications across national athletic meets.' },
          { title: 'IIEDC Prototypes', description: '18+ student-led hardware, robotics, and climate-tech prototypes showcased.' },
          { title: 'BIS Standards Quiz', description: 'Undergraduate teams awarded ₹25,000 in quality awareness competitions.' },
        ],
      },
    ],
    quickLinks: [{ label: 'Clubs & Societies', pageId: 'clubs' }, { label: 'Placements', pageId: 'placements' }],
  },

  placements: {
    id: 'placements',
    section: 'Career & Industry',
    title: 'Training & Placement Cell',
    subtitle: 'Connecting NIT Srinagar graduates with leading software firms, core engineering organizations, and PSUs.',
    heroImage: MEDIA.auditorium,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Training & Placement Department',
    keyStats: [
      { value: '₹10.3–11', label: 'LPA UG Median' },
      { value: '₹35+ LPA', label: 'Top Offers' },
      { value: 'Tech + Core', label: 'PSU Drives' },
      { value: '6-Month', label: 'Internships' },
    ],
    roadmapTitle: 'Recruiter Journey',
    roadmap: [
      { id: 'overview', step: '01', title: 'Explore Cohorts', subtitle: 'UG, PG & Interns' },
      { id: 'recruit', step: '02', title: 'JNF → Campus Drive', subtitle: 'Talks & Interviews' },
      { id: 'downloads', step: '03', title: 'Brochure & Offers', subtitle: 'Final Onboarding' },
    ],
    sections: [
      {
        id: 'overview',
        title: 'Corporate Relations & Career Readiness',
        paragraphs: [
          'The Training & Placement Department manages summer internships, pre-placement talks, technical assessments, and final recruitment drives across B.Tech, M.Tech, M.Sc., and MBA cohorts.',
        ],
      },
      {
        id: 'recruit',
        title: 'How to Recruit From NIT Srinagar',
        bullets: [
          'Submit a Job Notification Form (JNF) or Internship Notification Form (INF) to the T&P office.',
          'Coordinate pre-placement talk and assessment dates (hybrid or on-campus in the Main Auditorium).',
          'Conduct technical/HR interviews with dedicated placement student coordinators.',
        ],
      },
      {
        id: 'downloads',
        title: 'Placement Brochure & Contacts',
        downloads: [
          { title: 'Training & Placement Brochure 2026–27', ref: 'NITSRI/TP/BR-26', format: 'PDF', size: '4.1 MB', lang: 'English', updated: '01 Nov 2026' },
        ],
      },
    ],
    quickLinks: [{ label: 'Alumni Relations', pageId: 'alumni' }, { label: 'Recruitment Notices', pageId: 'jobs' }],
    contact: { office: 'Training & Placement Cell', email: 'placements@nitsri.ac.in', phone: '+91-194-2420475 (Ext. 2300)' },
  },

  alumni: {
    id: 'alumni',
    section: 'Institute · Network',
    title: 'Alumni Relations',
    subtitle: 'Global community of REC & NIT Srinagar graduates across industry, academia, civil services, and startups.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Dean (Alumni & Corporate Relations)',
    roadmap: [{ id: 'connect', step: '01', title: 'SANGAM 3.0 & Alumni' }],
    sections: [
      {
        id: 'connect',
        title: 'Engage With Your Alma Mater — SANGAM 3.0',
        cards: [
          { title: 'SANGAM 3.0 Alumni Assembly', description: 'Flagship alumni academic assembly, awards, sponsorships, and volunteer coordination.', badge: 'Active' },
          { title: 'Alumni Registration & Feedback', description: 'Update your batch profile or share institutional feedback with deanalumni@nitsri.net.' },
          { title: 'Campus Visits & Reunions', description: 'Coordinate batch meets, outreach book drives, and Guest House bookings.', pageId: 'guest-house' },
        ],
        downloads: [
          { title: 'Sponsorship & Volunteers Call for SANGAM 3.0', ref: 'NITSRI/ALUM/2026', format: 'PDF', size: '640 KB', lang: 'English', updated: '02 Jun 2026' },
          { title: 'Sangam Awards and Appreciations Notification', ref: 'NITSRI/ALUM/AWD', format: 'PDF', size: '510 KB', lang: 'English', updated: '02 Jun 2026' },
        ],
      },
    ],
    quickLinks: [{ label: 'Training & Placements', pageId: 'placements' }, { label: 'Visit Campus', pageId: 'visit' }],
  },

  // ---------------- NOTICES, TENDERS, JOBS & DIRECTORIES ----------------
  notices: {
    id: 'notices',
    section: 'Information Desk',
    title: 'Notices, Circulars & Orders',
    subtitle: 'Official searchable repository of admissions, academic, tender, student welfare, and establishment orders.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Public Relations & Central Sections',
    roadmap: [{ id: 'archive', step: '01', title: 'Filter & Search Archive' }],
    sections: [
      {
        id: 'archive',
        title: 'Official Circular Archive',
        intro: 'All published notifications include reference numbers, issuing office, and file metadata in compliance with GIGW 3.0.',
        // Interactive tabbed archive rendered directly in InstitutePage
      },
    ],
    quickLinks: [{ label: 'Tenders', pageId: 'tenders' }, { label: 'Jobs & Recruitment', pageId: 'jobs' }, { label: 'Downloads', pageId: 'downloads' }],
  },

  tenders: {
    id: 'tenders',
    section: 'Governance · Procurement',
    title: 'Tenders & Procurement',
    subtitle: 'Open e-tenders, corrigenda, and GeM/CPPP procurement notices issued by the Central Purchase Unit.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Central Purchase Unit (CPU)',
    roadmapTitle: 'Vendor Bidding Journey',
    roadmap: [
      { id: 'active', step: '01', title: 'Review Active Tenders', subtitle: 'Download bid PDFs' },
      { id: 'guidelines', step: '02', title: 'Submit on CPPP / GeM', subtitle: 'EMD & Bid Award' },
    ],
    sections: [
      {
        id: 'active',
        title: 'Latest Published Tenders',
        downloads: [
          { title: 'Fixation of Annual Rate Contract for Chemicals, Reagents, Labware & Glassware (FY 2026–27 & 2027–28)', ref: 'NITSRI/CPU/2026/CHM', format: 'PDF', size: '1.1 MB', lang: 'English', updated: '01 Dec 2026' },
          { title: 'Tender Notice for Fixation of Rate Contract for Stationery Items (2025–26 & 2026–27)', ref: 'NITSRI/CPU/2026/STN', format: 'PDF', size: '940 KB', lang: 'English', updated: '24 Nov 2026' },
          { title: 'Pre-Bid Meeting: Procurement of Interactive Panels (22 No.) & PA Lectern Powered Podium (20 No.)', ref: 'NITSRI/CPU/2026/AV', format: 'PDF', size: '820 KB', lang: 'English', updated: '18 Nov 2026' },
          { title: 'Tender Notice for Supply & Refilling of Commercial LPG Cylinders / Students Group Insurance', ref: 'NITSRI/CPU/2026/LPG', format: 'PDF', size: '760 KB', lang: 'English', updated: '12 Nov 2026' },
          { title: 'Auction Notice for Contracting Institute Night Canteen & Scrap Items', ref: 'NITSRI/CPU/2026/AUC', format: 'PDF', size: '540 KB', lang: 'English', updated: '08 Nov 2026' },
        ],
      },
      {
        id: 'guidelines',
        title: 'Vendor Submission Guidelines',
        bullets: [
          'All tenders above statutory thresholds are published on the Central Public Procurement Portal (eprocure.gov.in) and GeM.',
          'Bidders must monitor corrigenda notices prior to submission deadlines.',
        ],
      },
    ],
    quickLinks: [{ label: 'Notices Archive', pageId: 'notices' }, { label: 'BWC Committee', pageId: 'bwc' }],
  },

  jobs: {
    id: 'jobs',
    section: 'Careers',
    title: 'Recruitment & Jobs',
    subtitle: 'Faculty, non-teaching, JRF/SRF, and project staff openings notified by NIT Srinagar.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Establishment Section',
    roadmapTitle: 'Application Journey',
    roadmap: [{ id: 'openings', step: '01', title: 'Check Notice → Apply', subtitle: 'Shortlist & Interview' }],
    sections: [
      {
        id: 'openings',
        title: 'Recruitment Categories & Live Openings',
        cards: [
          { title: 'Faculty Positions', badge: 'Open', description: 'HAG Scale Professors, Permanent Faculty, Guest Faculty & Temporary Faculty across departments.' },
          { title: 'Non-Faculty Positions', badge: 'Rolling', description: 'Permanent, Temporary, and Compassionate Appointment notifications.' },
          { title: 'Research Positions', badge: 'Projects', description: 'Junior Research Fellow (JRF), Research Associate, Research Assistant & Project Associate.' },
          { title: 'Other Administrative Posts', badge: 'Active', description: 'Advertisement for post of Accounts Officer (GIF), NIT Srinagar.' },
        ],
        downloads: [
          { title: 'Advertisement for Post of Accounts Officer (GIF), NIT Srinagar', ref: 'NITSRI/EST/2026/AO-GIF', format: 'PDF', size: '620 KB', lang: 'English', updated: '29 Nov 2026' },
          { title: 'Temporary Faculty Engagement Notices (CSE, IT, ECE, EE, Chemical, MME, Maths, HSS&M)', ref: 'NITSRI/EST/2026/TF', format: 'PDF', size: '880 KB', lang: 'English', updated: '18 Nov 2026' },
        ],
      },
    ],
    quickLinks: [{ label: 'All Notices', pageId: 'notices' }, { label: 'Research & Funded Projects', pageId: 'funded-projects' }],
  },

  downloads: {
    id: 'downloads',
    section: 'Resources',
    title: 'Forms & Official Downloads',
    subtitle: 'Standard student, academic, examination, scholarship, and administrative forms with accessible file metadata.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Academic & Administrative Sections',
    roadmap: [{ id: 'forms', step: '01', title: 'Key Forms (PDF)' }],
    sections: [
      {
        id: 'forms',
        title: 'Downloadable Forms',
        downloads: [
          { title: 'Choice Form for Ph.D. Departmental Counselling', ref: 'NITSRI/ACAD/PHD-409', format: 'PDF', size: '420 KB', lang: 'English', updated: '07 Dec 2026' },
          { title: 'Academic Calendar 2026–27', ref: 'NITSRI/ACAD/CAL-26', format: 'PDF', size: '680 KB', lang: 'English', updated: '28 Nov 2026' },
          { title: 'Official Transcript & Migration Form', ref: 'NITSRI/EXAM/TR-01', format: 'PDF', size: '280 KB', lang: 'English', updated: '05 Oct 2026' },
          { title: 'Income Certificate Format (Fee Remission)', ref: 'NITSRI/SW/FEE-04', format: 'PDF', size: '210 KB', lang: 'English / Hindi', updated: '18 Aug 2026' },
          { title: 'Hostel Leave & Mess Rebate Form', ref: 'NITSRI/HOSTEL/09', format: 'PDF', size: '190 KB', lang: 'English', updated: '04 Dec 2026' },
        ],
      },
    ],
    quickLinks: [{ label: 'Notices Archive', pageId: 'notices' }, { label: 'Admissions', pageId: 'admissions' }],
  },

  directories: {
    id: 'directories',
    section: 'Contact & Directory',
    title: 'Telephone & Email Directory',
    subtitle: 'Key institute offices, statutory officers, Deans, and helpline extensions.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Office of the Registrar',
    roadmap: [{ id: 'contacts', step: '01', title: 'Office Directory' }, { id: 'helplines', step: '02', title: 'Emergency Helplines' }],
    sections: [
      {
        id: 'contacts',
        title: 'Central Offices, Deans & Administrative Officers',
        table: {
          caption: 'Official leadership and administrative directory sourced from nitsri.ac.in/Pages/Admins.aspx',
          headers: ['Office / Role', 'Email', 'Phone / Extension'],
          rows: [
            ['Director — Prof. Anurag Misra', 'director@nitsri.ac.in', '0194-2422032 (Fax: 0194-2420475)'],
            ['Registrar — Prof. Atikur Rehman', 'registrar@nitsri.ac.in', '0194-2421347 · +91-8082169335'],
            ['Dean Academic Affairs — Prof. B. A. Mir', 'DeanAcadAffairs@nitsri.ac.in', '0194-2422032'],
            ['Dean Research & Consultancy — Prof. Kowsar Majid', 'deanresearch@nitsri.ac.in', '0194-2422032'],
            ['Dean Students’ Welfare — Prof. Mohammad Abid Bazaz', 'deanstudentswelfare@nitsri.ac.in', '+91-8713812200'],
            ['Dean Faculty Welfare — Prof. Manzoor Ahmad Ahangar', 'deanfaculty@nitsri.ac.in', '+91-9419404659'],
            ['Dean Planning & Development — Prof. J. A. Bhat', 'dean.planning@nitsri.ac.in', '0194-2422032'],
            ['Dean Alumni & Corporate Relations — Prof. Adnan Qayoom', 'deanalumni@nitsri.net', '0194-2422032'],
            ['Deputy Registrar (Accounts) — Mrs. Nazia Nazir', 'nazia.qadri@nitsri.ac.in', '+91-9419977678'],
            ['Deputy Registrar (Admin.) — Mr. Faisal Irshad Ganai', 'faisal.ganai@nitsri.ac.in', '+91-9906693991'],
            ['Asst. Registrar (Admin. / PIO) — Mr. Mubashir A. Wani', 'mubashir.wani@nitsri.ac.in', '+91-9858498580'],
            ['Asst. Registrar (Academics) — Mr. Mohammad Iqbal Dar', 'aracademics@nitsri.ac.in', '+91-9419530797'],
            ['Asst. Registrar (Accounts) — Mr. Shahid Hamid Najar', 'shahid.hamid@nitsri.ac.in', '+91-9858701701'],
            ['Asst. Registrar (S&P) — Mr. Hakim Mohammad Amin', 'arregistrarsp@nitsri.ac.in', '+91-9419018862'],
            ['Public Relations Officer — Mr. Mohammad Irfan', 'irfan.pro@nitsri.ac.in', '+91-6006423237'],
            ['Chairman NIRF — Prof. Najeeb-ud-Din', 'najeeb@nitsri.net', '0194-2422032'],
            ['Chairman NBA — Prof. Manzoor Ahmad Ahanger', 'manzoorahangar@nitsri.ac.in', '0194-2422032'],
            ['Chairman LIRC — Prof. Hamida-un-Nisa Chisti', 'chairman_lirc@nitsri.ac.in', '0194-2422032'],
            ['Web Information Manager — Shabir Mustafa', 'mshabir@nitsri.ac.in', '+91-8899028328'],
            ['General Institute Enquiry', 'info@nitsri.ac.in', '0194-2422032'],
          ],
        },
      },
      {
        id: 'helplines',
        title: 'Statutory & Emergency Helplines',
        table: {
          caption: '24×7 student safety and medical helplines',
          headers: ['Service', 'Contact / Helpline'],
          rows: [
            ['National Anti-Ragging Helpline', '1800-180-5522 (Toll Free)'],
            ['Campus Medical Unit / Ambulance', '+91-194-2420475 (Ext. 2400)'],
            ['Main Security Gate', '+91-194-2420475 (Ext. 2500)'],
          ],
        },
      },
    ],
    quickLinks: [{ label: 'Visit Campus', pageId: 'visit' }, { label: 'Feedback & Grievance', pageId: 'feedback' }],
  },

  visit: {
    id: 'visit',
    section: 'Contact us',
    title: 'Visit Campus & Help Desk',
    subtitle: 'National Institute of Technology Srinagar, Hazratbal, Srinagar 190006, Jammu & Kashmir, India.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Estate & Public Relations Office',
    roadmap: [
      { id: 'map', step: '01', title: 'Campus Map & Address' },
      { id: 'reach', step: '02', title: 'How to Reach' },
      { id: 'contact', step: '03', title: 'Help Desk Contacts' },
    ],
    sections: [
      {
        id: 'map',
        title: 'Location on Dal Lake (Hazratbal)',
        paragraphs: [
          'Coordinates: 34.1259° N, 74.8398° E · Located adjacent to Hazratbal Shrine and University of Kashmir on the serene western shore of Dal Lake.',
        ],
        // Live OpenStreetMap embed + direct Google Maps button rendered in InstitutePage
      },
      {
        id: 'reach',
        title: 'Distance & Connectivity',
        table: {
          caption: 'Approximate distances from major transit hubs',
          headers: ['Transit Point', 'Approx. Distance', 'Travel Time'],
          rows: [
            ['Sheikh ul-Alam International Airport (SXR)', '~20 km', '40–50 min by cab'],
            ['Srinagar Railway Station (Nowgam)', '~16 km', '35–45 min by cab'],
            ['Lal Chowk (City Centre)', '~9 km', '20–30 min by bus / cab'],
          ],
        },
      },
      {
        id: 'contact',
        title: 'Institute Help Desk',
        cards: [
          { title: 'General Enquiries', description: 'registrar@nitsri.ac.in · +91-194-2420475 (Mon–Fri, 09:00–17:30 IST)' },
          { title: 'Guest House Desk', description: 'Booking info for official visitors & examiners.', pageId: 'guest-house' },
          { title: 'Feedback & Grievance', description: 'Submit an official enquiry or website feedback.', pageId: 'feedback' },
        ],
      },
    ],
    quickLinks: [{ label: 'Telephone Directory', pageId: 'directories' }, { label: 'Feedback Form', pageId: 'feedback' }],
  },

  // ---------------- MANDATORY GIGW 3.0 & STATUTORY PAGES ----------------
  rti: {
    id: 'rti',
    section: 'Compliance · Statutory',
    title: 'Right to Information (RTI)',
    subtitle: 'Proactive disclosures under Section 4(1)(b) of the RTI Act, 2005, CPIO details, Annual Accounts, and CAG audit paras.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Central Public Information Officer (CPIO)',
    roadmapTitle: 'Filing to Disclosure',
    roadmap: [
      { id: 'officers', step: '01', title: 'Contact CPIO / FAA', subtitle: 'Identify officer & filing channel' },
      { id: 'disclosures', step: '02', title: 'Check Sec. 4(1)(b)', subtitle: 'Review proactive manuals first' },
      { id: 'audit', step: '03', title: 'Accounts & Audit Paras', subtitle: 'Annual reports, CAG & PAC status' },
    ],
    sections: [
      {
        id: 'officers',
        title: 'Designated RTI Authorities',
        table: {
          caption: 'RTI Officers at NIT Srinagar',
          headers: ['Role', 'Office', 'Contact'],
          rows: [
            ['Central Public Information Officer (CPIO)', 'Office of the Registrar', 'cpio@nitsri.ac.in · +91-194-2420475'],
            ['First Appellate Authority (FAA)', 'Directorate Block', 'faa@nitsri.ac.in · +91-194-2422032'],
          ],
        },
      },
      {
        id: 'disclosures',
        title: 'Proactive Disclosure Manuals',
        downloads: [
          { title: 'RTI Section 4(1)(b) Proactive Disclosure Manual (Updated)', ref: 'NITSRI/RTI/2026', format: 'PDF', size: '2.4 MB', lang: 'English', updated: '10 Dec 2026' },
          { title: 'Organisation Functions, Duties & Powers Directory', ref: 'NITSRI/RTI/ORG-01', format: 'PDF', size: '820 KB', lang: 'English', updated: '01 Nov 2026' },
        ],
      },
      {
        id: 'audit',
        title: 'Annual Account Reports, CAG & PAC Audit Paras',
        downloads: [
          { title: 'Annual Accounts & Audit Report 2025–26', ref: 'NITSRI/FIN/AR-26', format: 'PDF', size: '3.4 MB', lang: 'English', updated: '05 Dec 2026' },
          { title: 'CAG & PAC Audit Paras Compliance Status', ref: 'NITSRI/AUDIT/2026', format: 'PDF', size: '1.1 MB', lang: 'English', updated: '20 Nov 2026' },
        ],
      },
    ],
    quickLinks: [{ label: 'Website Policies', pageId: 'website-policies' }, { label: 'Feedback & Grievance', pageId: 'feedback' }],
  },

  'anti-ragging': {
    id: 'anti-ragging',
    section: 'Compliance · Student Safety',
    title: 'Anti-Ragging Policy & Squad',
    subtitle: 'Zero-tolerance commitment under UGC regulations with 24×7 helpline and mandatory student undertaking.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Proctorial Board & Dean (Students’ Welfare)',
    roadmapTitle: 'Report & Safety Steps',
    roadmap: [
      { id: 'helpline', step: '01', title: 'Call 24×7 Helpline', subtitle: '1800-180-5522 confidential report' },
      { id: 'undertaking', step: '02', title: 'Undertaking & Squad', subtitle: 'Mandatory rules & committee' },
    ],
    sections: [
      {
        id: 'helpline',
        title: '24×7 Anti-Ragging Helpline',
        callout: {
          title: 'Report Ragging Immediately',
          body: 'National Anti-Ragging Helpline (Toll-Free): 1800-180-5522 · Email: helpline@antiragging.in · All reports are handled confidentially with immediate action by the Anti-Ragging Squad.',
        },
      },
      {
        id: 'undertaking',
        title: 'Rules & Reconstituted Committee',
        downloads: [
          { title: 'Office Order: Reconstitution of Anti-Ragging Committee (2026–27)', ref: 'NITSRI/REG/ORD-298', format: 'PDF', size: '540 KB', lang: 'English', updated: '19 Nov 2026' },
        ],
      },
    ],
    quickLinks: [{ label: 'ICC (PoSH)', pageId: 'icc' }, { label: 'Counselling Cell', pageId: 'counselling-cell' }],
  },

  icc: {
    id: 'icc',
    section: 'Compliance · Statutory',
    title: 'Internal Complaints Committee (ICC)',
    subtitle: 'Safe, respectful, and gender-just campus under the PoSH Act, 2013 and Women Empowerment Cell.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Presiding Officer, ICC',
    roadmap: [{ id: 'mandate', step: '01', title: 'PoSH Act Mandate' }, { id: 'contact', step: '02', title: 'Confidential Reporting' }],
    sections: [
      {
        id: 'mandate',
        title: 'Safe Workplace & Women Empowerment',
        paragraphs: [
          'Constituted in compliance with the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013, the ICC conducts awareness programmes, promotes gender equity, and redresses complaints confidentially and time-bound.',
        ],
      },
      {
        id: 'contact',
        title: 'ICC Orders & Reporting',
        downloads: [
          { title: 'ICC & Women Empowerment Committee Order 2026–27', ref: 'NITSRI/REG/ICC-26', format: 'PDF', size: '470 KB', lang: 'English', updated: '19 Nov 2026' },
        ],
        callout: {
          title: 'Need Confidential Support?',
          body: 'Write directly to icc@nitsri.ac.in or contact the Office of the Presiding Officer.',
          ctaLabel: 'Grievance Form',
          ctaPageId: 'feedback',
        },
      },
    ],
    quickLinks: [{ label: 'Anti-Ragging', pageId: 'anti-ragging' }, { label: 'SC/ST/OBC/PwD Cell', pageId: 'sc-st-cell' }],
  },

  'counselling-cell': {
    id: 'counselling-cell',
    section: 'Student Welfare',
    title: 'Counselling & Grievance Redressal Cell',
    subtitle: 'Confidential mental wellness support, academic mentoring, and structured student grievance handling.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Dean (Students’ Welfare)',
    roadmap: [{ id: 'support', step: '01', title: 'Support Services' }],
    sections: [
      {
        id: 'support',
        title: 'How the Cell Supports Students',
        bullets: [
          'One-on-one confidential psychological counselling and stress management.',
          'First-year faculty & peer mentorship programme for smooth hostel transition.',
          'Transparent Student Grievance Redressal Committee aligned with AICTE/UGC norms.',
        ],
        callout: {
          title: 'Submit a Feedback or Grievance',
          body: 'File an accessible online ticket with instant reference number tracking.',
          ctaLabel: 'Open Feedback Form',
          ctaPageId: 'feedback',
        },
      },
    ],
    quickLinks: [{ label: 'Medical Unit', pageId: 'medical' }, { label: 'Anti-Ragging', pageId: 'anti-ragging' }],
  },

  'sc-st-cell': {
    id: 'sc-st-cell',
    section: 'Compliance · Equal Opportunity',
    title: 'SC / ST / OBC / PwD Cell',
    subtitle: 'Ensuring equal opportunity, reservation compliance, accessibility support, and scholarship facilitation.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Liaison Officer, Equal Opportunity Cell',
    roadmap: [{ id: 'mandate', step: '01', title: 'Mandate & Welfare' }],
    sections: [
      {
        id: 'mandate',
        title: 'Key Functions',
        bullets: [
          'Monitor proper implementation of GoI reservation and roster guidelines.',
          'Assist eligible students with NSP, Top-Class Education, and state scholarships.',
          'Coordinate accessible infrastructure and assistive technology for Divyangjan (PwD) students and staff.',
        ],
      },
    ],
    quickLinks: [{ label: 'Accessibility Statement', pageId: 'accessibility' }, { label: 'Scholarships', pageId: 'scholarships' }],
  },

  bis: {
    id: 'bis',
    section: 'Compliance · Standards',
    title: 'BIS Standards Club',
    subtitle: 'Bureau of Indian Standards academic partnership promoting quality literacy and standardization.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'BIS Mentor Faculty',
    roadmap: [{ id: 'overview', step: '01', title: 'Activities' }],
    sections: [
      {
        id: 'overview',
        title: 'Standardization & Student Outreach',
        paragraphs: [
          'NIT Srinagar hosts an active BIS Standards Club conducting awareness workshops, standard-writing competitions, quiz awards (including ₹25,000 cash prizes), and industry visits.',
        ],
      },
    ],
    quickLinks: [{ label: 'Clubs & Societies', pageId: 'clubs' }, { label: 'Achievements', pageId: 'achievements' }],
  },

  'it-policies': {
    id: 'it-policies',
    section: 'Compliance · Digital',
    title: 'IT & Cyber Security Policies',
    subtitle: 'Acceptable use policy, campus network security, institutional email guidelines, and CERT-In alignment.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: 'Computer Services Centre',
    roadmap: [{ id: 'policy', step: '01', title: 'Policy Highlights' }],
    sections: [
      {
        id: 'policy',
        title: 'Campus Digital Governance',
        bullets: [
          'All institutional portals follow HTTPS encryption, periodic security audits, and role-based access control.',
          'Official communications must use @nitsri.ac.in accounts rather than personal webmail.',
          'Users must report phishing or cyber incidents promptly to security@nitsri.ac.in.',
        ],
      },
    ],
    quickLinks: [{ label: 'Website Policies', pageId: 'website-policies' }, { label: 'Samarth ERP', pageId: 'erp' }],
  },

  'website-policies': {
    id: 'website-policies',
    section: 'GIGW 3.0 Compliance',
    title: 'Website Policies & Disclosures',
    subtitle: 'Mandatory policies under Guidelines for Indian Government Websites & Apps (GIGW 3.0).',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: WIM_CONTACT.role,
    roadmap: [
      { id: 'copyright', step: '01', title: 'Copyright Policy' },
      { id: 'privacy', step: '02', title: 'Privacy Policy' },
      { id: 'hyperlink', step: '03', title: 'Hyperlinking Policy' },
      { id: 'terms', step: '04', title: 'Terms & Disclaimer' },
      { id: 'security', step: '05', title: 'Security & Contingency' },
      { id: 'cmap', step: '06', title: 'Content Review & Archival' },
    ],
    sections: [
      {
        id: 'copyright',
        title: 'Copyright Policy',
        paragraphs: [
          'Material featured on this website may be reproduced free of charge in any format or media without requiring specific permission, provided the material is reproduced accurately, not used in a derogatory manner or misleading context, and the source (National Institute of Technology Srinagar) is prominently acknowledged. Third-party copyrighted items require permission from respective copyright holders.',
        ],
      },
      {
        id: 'privacy',
        title: 'Privacy Policy',
        paragraphs: [
          'This portal does not automatically capture personal information (name, phone number, email) unless voluntarily submitted through feedback, admission, or grievance forms. Submitted data is used strictly for institutional response and is never sold or shared with commercial third parties.',
        ],
      },
      {
        id: 'hyperlink',
        title: 'Hyperlinking Policy',
        paragraphs: [
          'External links to Government of India portals (e.g., india.gov.in, nirfindia.org, josaa.nic.in) are provided solely for user convenience. External websites open in a new tab with clear indicators; NIT Srinagar does not control external privacy policies. Linking to this portal does not require prior permission, provided pages are not loaded inside unauthorized frames.',
        ],
      },
      {
        id: 'terms',
        title: 'Terms of Use & Disclaimer',
        paragraphs: [
          'While every effort is made to ensure accuracy of notices, calendars, and disclosures, this portal serves for informational purposes and does not constitute a legal contract. In case of discrepancy, original signed notifications issued by the Registrar or Dean (Academic Affairs) prevail.',
        ],
      },
      {
        id: 'security',
        title: 'Security & Contingency Management Plan',
        paragraphs: [
          'The portal adheres to CERT-In guidelines, regular vulnerability audits, automated backups, and strict role-based publishing workflows. In the event of unplanned downtime, the Contingency Management Plan ensures timely restoration of critical academic notices and emergency contacts.',
        ],
      },
      {
        id: 'cmap',
        title: 'Content Contribution, Moderation & Archival Policy (CMAP)',
        paragraphs: [
          'Academic, administrative, and statutory sections review published content quarterly. Time-sensitive notices, tenders, and recruitment orders automatically transition to archived status after their validity window expires while remaining accessible for audit and RTI compliance.',
        ],
      },
    ],
    quickLinks: [
      { label: 'Accessibility Statement', pageId: 'accessibility' },
      { label: 'Feedback & Grievance', pageId: 'feedback' },
      { label: 'Sitemap', pageId: 'sitemap' },
    ],
    contact: { office: WIM_CONTACT.role, email: WIM_CONTACT.email, phone: WIM_CONTACT.phone, location: WIM_CONTACT.office },
  },

  accessibility: {
    id: 'accessibility',
    section: 'GIGW 3.0 Compliance',
    title: 'Accessibility Statement & Screen Reader Access',
    subtitle: 'Conformance to GIGW 3.0 and WCAG 2.1 Level AA ensuring equal digital access for Divyangjan and all visitors.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: WIM_CONTACT.role,
    roadmap: [
      { id: 'statement', step: '01', title: 'Accessibility Commitment' },
      { id: 'features', step: '02', title: 'Built-In Assistive Features' },
      { id: 'screenreaders', step: '03', title: 'Screen Reader Table' },
    ],
    sections: [
      {
        id: 'statement',
        title: 'WCAG 2.1 AA & GIGW 3.0 Conformance',
        paragraphs: [
          'National Institute of Technology Srinagar is committed to ensuring that this website is accessible to all users irrespective of device, technology, or ability. It incorporates semantic HTML landmarks, descriptive alternative text, keyboard focus visibility, bilingual Hindi/English switching, and high-contrast display modes.',
        ],
      },
      {
        id: 'features',
        title: 'Accessibility Controls Available on Every Page',
        bullets: [
          'Skip to Main Content link (press Tab on load to jump straight past navigation).',
          'Text Size Scaler (A− / A / A+) in the top Government of India utility bar.',
          'High Contrast & Dark Modes for low-vision readability.',
          'Full keyboard navigation (Tab, Shift+Tab, Enter, Escape, and Ctrl+K global search).',
          'Reduced Motion support automatically honoring OS prefers-reduced-motion settings.',
        ],
      },
      {
        id: 'screenreaders',
        title: 'Compatible Screen Readers',
        table: {
          caption: 'Tested screen reader software for navigating this website',
          headers: ['Screen Reader', 'Platform', 'License / Type'],
          rows: [
            ['NVDA (NonVisual Desktop Access)', 'Windows', 'Free & Open Source'],
            ['JAWS', 'Windows', 'Commercial'],
            ['VoiceOver', 'macOS / iOS', 'Built-in / Free'],
            ['TalkBack', 'Android', 'Built-in / Free'],
            ['Orca', 'Linux', 'Free & Open Source'],
          ],
        },
        callout: {
          title: 'Report an Accessibility Barrier',
          body: 'If you encounter any difficulty reading a document or navigating a page, contact our Web Information Manager at mshabir@nitsri.ac.in (+91-8899028328).',
          ctaLabel: 'Open Feedback Form',
          ctaPageId: 'feedback',
        },
      },
    ],
    quickLinks: [{ label: 'Website Policies', pageId: 'website-policies' }, { label: 'Sitemap', pageId: 'sitemap' }],
  },

  feedback: {
    id: 'feedback',
    section: 'GIGW 3.0 Compliance',
    title: 'Feedback & Grievance Redressal',
    subtitle: 'Share suggestions, report broken links or accessibility issues, or submit an official enquiry to NIT Srinagar.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: WIM_CONTACT.role,
    roadmap: [
      { id: 'form', step: '01', title: 'Submit Feedback' },
      { id: 'wim', step: '02', title: 'Web Information Manager' },
    ],
    sections: [
      {
        id: 'form',
        title: 'Accessible Online Feedback Form',
        intro: 'Required fields are marked with an asterisk (*). You will receive an acknowledgement reference number immediately upon submission.',
        // Interactive accessible form rendered inside InstitutePage
      },
      {
        id: 'wim',
        title: 'Web Information Manager (WIM)',
        table: {
          caption: 'Designated official for website quality & GIGW feedback',
          headers: ['Detail', 'Information'],
          rows: [
            ['Role', WIM_CONTACT.role],
            ['Office', WIM_CONTACT.office],
            ['Email', WIM_CONTACT.email],
            ['Phone', WIM_CONTACT.phone],
            ['Address', WIM_CONTACT.address],
          ],
        },
      },
    ],
    quickLinks: [{ label: 'Accessibility Statement', pageId: 'accessibility' }, { label: 'Visit Campus', pageId: 'visit' }],
  },

  sitemap: {
    id: 'sitemap',
    section: 'GIGW 3.0 Compliance',
    title: 'Complete Website Sitemap',
    subtitle: 'Structured index of every page, department, centre, facility, notice archive, and statutory compliance disclosure.',
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: WIM_CONTACT.role,
    roadmap: [
      { id: 'tree', step: '01', title: 'All Site Sections' },
    ],
    sections: [
      {
        id: 'tree',
        title: 'Browse Every Page on NIT Srinagar',
        // Rendered dynamically in InstitutePage with grouped clickable links to every PageId
      },
    ],
    quickLinks: [{ label: 'Accessibility Statement', pageId: 'accessibility' }, { label: 'Website Policies', pageId: 'website-policies' }],
  },
};

export const SITEMAP_GROUPS: { heading: string; links: { label: string; pageId: PageId; param?: string }[] }[] = [
  {
    heading: 'About & Governance',
    links: [
      { label: 'About NIT Srinagar', pageId: 'about' },
      { label: 'Director’s Desk', pageId: 'director' },
      { label: 'Board of Governors', pageId: 'bog' },
      { label: 'Finance Committee', pageId: 'finance-committee' },
      { label: 'Building & Works Committee', pageId: 'bwc' },
      { label: 'Senate', pageId: 'senate' },
      { label: 'Registrar & Administration', pageId: 'registrar' },
      { label: 'Former Directors', pageId: 'former-directors' },
      { label: 'Vision & Mission', pageId: 'vision' },
      { label: 'Organisation Structure', pageId: 'org-structure' },
    ],
  },
  {
    heading: 'Academics & Admissions',
    links: [
      { label: 'Academic Affairs', pageId: 'academics' },
      { label: 'Admissions 2026 (Roadmap)', pageId: 'admissions' },
      { label: 'Academic Calendar', pageId: 'academic-calendar' },
      { label: 'Events Calendar', pageId: 'events-calendar' },
      { label: 'Examinations & Results', pageId: 'examinations' },
      { label: 'Samarth ERP', pageId: 'erp' },
      { label: 'GOAL E-Learning', pageId: 'goal' },
      { label: 'Scholarships', pageId: 'scholarships' },
    ],
  },
  {
    heading: 'Departments, Centres & Facilities',
    links: [
      { label: 'All Departments (12)', pageId: 'departments' },
      { label: 'Specialized Centres (5)', pageId: 'centres' },
      { label: 'Campus Facilities', pageId: 'facilities' },
      { label: 'Central Library (LIRC)', pageId: 'library' },
      { label: 'Hostels & Mess', pageId: 'hostels' },
      { label: 'Medical Unit', pageId: 'medical' },
      { label: 'Guest House', pageId: 'guest-house' },
    ],
  },
  {
    heading: 'Research & Careers',
    links: [
      { label: 'Research & Consultancy', pageId: 'research' },
      { label: 'Thrust Areas', pageId: 'thrust-areas' },
      { label: 'Funded Projects', pageId: 'funded-projects' },
      { label: 'Patents & IP', pageId: 'patents' },
      { label: 'Publications', pageId: 'publications' },
      { label: 'Consultancy & Industry', pageId: 'consultancy' },
      { label: 'Collaborations & MoUs', pageId: 'mous' },
      { label: 'Training & Placements', pageId: 'placements' },
      { label: 'Alumni Relations', pageId: 'alumni' },
    ],
  },
  {
    heading: 'Campus Life & Desks',
    links: [
      { label: 'Campus Life Overview', pageId: 'campus-life' },
      { label: 'Clubs & Societies', pageId: 'clubs' },
      { label: 'Sports & Gymkhana', pageId: 'sports' },
      { label: 'Achievements', pageId: 'achievements' },
      { label: 'Notices & Orders Archive', pageId: 'notices' },
      { label: 'Tenders & Procurement', pageId: 'tenders' },
      { label: 'Recruitment & Jobs', pageId: 'jobs' },
      { label: 'Downloads & Forms', pageId: 'downloads' },
      { label: 'Telephone Directory', pageId: 'directories' },
      { label: 'Visit Campus & Contact', pageId: 'visit' },
    ],
  },
  {
    heading: 'GIGW 3.0 & Statutory Compliance',
    links: [
      { label: 'Website Policies', pageId: 'website-policies' },
      { label: 'Accessibility Statement', pageId: 'accessibility' },
      { label: 'Feedback & Grievance', pageId: 'feedback' },
      { label: 'Right to Information (RTI)', pageId: 'rti' },
      { label: 'Anti-Ragging Policy', pageId: 'anti-ragging' },
      { label: 'Internal Complaints Committee (ICC)', pageId: 'icc' },
      { label: 'Counselling & Grievance Cell', pageId: 'counselling-cell' },
      { label: 'SC/ST/OBC/PwD Cell', pageId: 'sc-st-cell' },
      { label: 'BIS Standards Club', pageId: 'bis' },
      { label: 'IT & Cyber Security Policies', pageId: 'it-policies' },
      { label: 'Complete HTML Sitemap', pageId: 'sitemap' },
    ],
  },
];
