import type { NoticeItem, ProgrammeLevel } from './instituteData';
import { HINDI_TEXT } from './hindiDict';
import type { PageId } from './pageCatalog';

export type InfoModalKey =
  | 'director'
  | 'vision'
  | 'bog'
  | 'about'
  | 'sitemap'
  | 'erp'
  | 'webmail'
  | 'rti'
  | 'placement'
  | 'visit'
  | 'alumni';

export type SiteAction =
  | { kind: 'scroll'; target: string }
  | { kind: 'department'; id: string }
  | { kind: 'notice'; id: string }
  | { kind: 'noticeCategory'; category: 'All' | 'Academic' | 'Admissions' | 'Tenders' | 'Jobs' }
  | { kind: 'programme'; level: ProgrammeLevel }
  | { kind: 'page'; pageId: PageId; param?: string }
  | { kind: 'quickAccess' }
  | { kind: 'search' }
  | { kind: 'info'; key: InfoModalKey }
  | { kind: 'gallery' }
  | { kind: 'people'; filter?: 'All' | 'Leadership' | 'Faculty' | 'Non-Faculty' }
  | { kind: 'profile'; personId: string };

export interface MenuLink {
  label: string;
  action: SiteAction;
}

export interface MenuColumn {
  heading: string;
  links: MenuLink[];
}

export interface SiteMenuItem {
  id: string;
  label: string;
  action?: SiteAction;
  columns?: MenuColumn[];
  featured?: {
    title: string;
    description: string;
    ctaLabel: string;
    action: SiteAction;
  };
}

export const MEDIA = {
  heroVideo: '/media/hero-campus-hd.mp4',
  heroPoster: '/media/hero-poster-hd.jpg',
  campus1: '/media/campus-1.jpg',
  campus2: '/media/campus-2.jpg',
  campus3: '/media/campus-3.jpg',
  news1: '/media/news-1.jpg',
  success1: '/media/success-1.jpg',
  library: '/src/assets/images/library_campus_life_1797676794194.jpg',
  research: '/src/assets/images/research_crf_lab_1797676790381.jpg',
  iiedc: '/src/assets/images/iiedc_innovation_hub_1797676792327.jpg',
  auditorium: '/src/assets/images/placement_auditorium_1797676791483.jpg',
} as const;

export function translate(text: string, lang: 'en' | 'hi'): string {
  if (lang === 'en') return text;
  return HINDI_TEXT[text] ?? text;
}

export const TICKER_UPDATES: { text: string; action: SiteAction }[] = [
  {
    text: 'Notice: Submission of details for preparation of Ph.D. degree certificates (10 Dec 2026)',
    action: { kind: 'notice', id: 'nh1' },
  },
  {
    text: 'Tentative dates of Ph.D. Entrance Examination, Session 2026–27',
    action: { kind: 'notice', id: 'nh2' },
  },
  {
    text: 'Revised Date Sheet: End-Term Exam UG (1st Sem), Session Autumn 2026',
    action: { kind: 'notice', id: 'nh4' },
  },
];

export const CALENDAR_EVENTS: { date: string; title: string; category: string }[] = [
  { date: '2026-10-15', title: '2nd Int. Conf. on Sustainable Technology for Energy & Power Systems (STEPS-2026)', category: 'Conference' },
  { date: '2026-12-25', title: 'Christmas', category: 'Holiday' },
  { date: '2027-01-26', title: '78th Republic Day Ceremony', category: 'Holiday' },
  { date: '2027-02-10', title: 'Mid-term examinations (Spring 2027)', category: 'Exams' },
  { date: '2027-08-18', title: '11th Int. Conf. on Nanotechnology for Better Living (NBL-2027)', category: 'Conference' },
];

export const SITE_MENUS: SiteMenuItem[] = [
  {
    id: 'about',
    label: 'About',
    columns: [
      {
        heading: 'Administration',
        links: [
          { label: 'About NIT Srinagar', action: { kind: 'page', pageId: 'about' } },
          { label: 'Board of Governors', action: { kind: 'page', pageId: 'bog' } },
          { label: 'Finance Committee', action: { kind: 'page', pageId: 'finance-committee' } },
          { label: 'BWC Committee', action: { kind: 'page', pageId: 'bwc' } },
          { label: 'Senate', action: { kind: 'page', pageId: 'senate' } },
        ],
      },
      {
        heading: 'Leadership',
        links: [
          { label: 'Director', action: { kind: 'page', pageId: 'director' } },
          { label: 'Registrar', action: { kind: 'page', pageId: 'registrar' } },
          { label: 'Organisation Structure', action: { kind: 'page', pageId: 'org-structure' } },
          { label: 'Former Directors', action: { kind: 'page', pageId: 'former-directors' } },
          { label: 'Vision & Mission', action: { kind: 'page', pageId: 'vision' } },
        ],
      },
    ],
    featured: {
      title: 'Est. 1960',
      description: 'An Institute of National Importance under the Ministry of Education.',
      ctaLabel: 'About the institute',
      action: { kind: 'page', pageId: 'about' },
    },
  },
  {
    id: 'academics',
    label: 'Academics',
    columns: [
      {
        heading: 'Academics',
        links: [
          { label: 'Academic Affairs', action: { kind: 'page', pageId: 'academics' } },
          { label: 'Admissions 2026', action: { kind: 'page', pageId: 'admissions' } },
          { label: 'Academic Calendar', action: { kind: 'page', pageId: 'academic-calendar' } },
          { label: 'Events Calendar', action: { kind: 'page', pageId: 'events-calendar' } },
          { label: 'Examinations', action: { kind: 'page', pageId: 'examinations' } },
        ],
      },
      {
        heading: 'Student services',
        links: [
          { label: 'Training & Placements', action: { kind: 'page', pageId: 'placements' } },
          { label: 'Samarth ERP', action: { kind: 'page', pageId: 'erp' } },
          { label: 'GOAL', action: { kind: 'page', pageId: 'goal' } },
          { label: 'Scholarships', action: { kind: 'page', pageId: 'scholarships' } },
        ],
      },
      {
        heading: 'Programmes',
        links: [
          { label: 'Undergraduate', action: { kind: 'programme', level: 'ug' } },
          { label: 'Masters', action: { kind: 'programme', level: 'pg' } },
          { label: 'Doctoral', action: { kind: 'programme', level: 'phd' } },
        ],
      },
    ],
    featured: {
      title: 'Admissions 2026',
      description: 'Step-by-step roadmap, eligibility and JoSAA counselling.',
      ctaLabel: 'Start Roadmap',
      action: { kind: 'page', pageId: 'admissions' },
    },
  },
  {
    id: 'departments',
    label: 'Departments',
    columns: [
      {
        heading: 'Engineering',
        links: [
          { label: 'Chemical Engineering', action: { kind: 'page', pageId: 'department-detail', param: 'chem' } },
          { label: 'Civil Engineering', action: { kind: 'page', pageId: 'department-detail', param: 'civil' } },
          { label: 'Computer Science & Engg', action: { kind: 'page', pageId: 'department-detail', param: 'cse' } },
          { label: 'Electrical Engineering', action: { kind: 'page', pageId: 'department-detail', param: 'ee' } },
          { label: 'E&C Engineering', action: { kind: 'page', pageId: 'department-detail', param: 'ece' } },
          { label: 'Mechanical Engineering', action: { kind: 'page', pageId: 'department-detail', param: 'me' } },
          { label: 'Metallurgical Engineering', action: { kind: 'page', pageId: 'department-detail', param: 'mme' } },
          { label: 'Information Technology', action: { kind: 'page', pageId: 'department-detail', param: 'it' } },
        ],
      },
      {
        heading: 'Sciences & humanities',
        links: [
          { label: 'Mathematics', action: { kind: 'page', pageId: 'department-detail', param: 'maths' } },
          { label: 'Physics', action: { kind: 'page', pageId: 'department-detail', param: 'physics' } },
          { label: 'Chemistry', action: { kind: 'page', pageId: 'department-detail', param: 'chemistry' } },
          { label: 'HSS&M', action: { kind: 'page', pageId: 'department-detail', param: 'hssm' } },
        ],
      },
      {
        heading: 'Centres & facilities',
        links: [
          { label: 'Water Resources Centre', action: { kind: 'page', pageId: 'department-detail', param: 'wrm' } },
          { label: 'iDream', action: { kind: 'page', pageId: 'department-detail', param: 'idream' } },
          { label: 'Central Research Facility', action: { kind: 'page', pageId: 'department-detail', param: 'crf' } },
          { label: 'Innovation & Entrepreneurship', action: { kind: 'page', pageId: 'department-detail', param: 'iiedc' } },
          { label: 'Computer Services Centre', action: { kind: 'page', pageId: 'department-detail', param: 'csc' } },
          { label: 'All Campus Facilities', action: { kind: 'page', pageId: 'facilities' } },
        ],
      },
    ],
    featured: {
      title: 'Academic units',
      description: 'Browse all 12 departments, 5 centres & shared facilities.',
      ctaLabel: 'All departments',
      action: { kind: 'page', pageId: 'departments' },
    },
  },
  {
    id: 'people',
    label: 'People',
    columns: [
      {
        heading: 'Directory & Profiles',
        links: [
          { label: 'All People & Full Profiles', action: { kind: 'people', filter: 'All' } },
          { label: 'Leadership & Deans', action: { kind: 'people', filter: 'Leadership' } },
          { label: 'Faculty & HoDs (ORCID)', action: { kind: 'people', filter: 'Faculty' } },
          { label: 'Non-Faculty Staff & Officers', action: { kind: 'people', filter: 'Non-Faculty' } },
        ],
      },
      {
        heading: 'Institute Structure',
        links: [
          { label: 'Director’s Profile & CV', action: { kind: 'profile', personId: 'anurag-misra' } },
          { label: 'Registrar’s Profile & CV', action: { kind: 'profile', personId: 'atikur-rehman' } },
          { label: 'Organisation Chart (68)', action: { kind: 'page', pageId: 'org-structure' } },
          { label: 'Telephone Directory', action: { kind: 'page', pageId: 'directories' } },
        ],
      },
    ],
    featured: {
      title: 'Live ORCID & CV',
      description: 'Circular headshots, contacts, auto-synced publications & downloadable CVs.',
      ctaLabel: 'Browse People',
      action: { kind: 'people', filter: 'All' },
    },
  },
  {
    id: 'research',
    label: 'Research',
    columns: [
      {
        heading: 'Research',
        links: [
          { label: 'Thrust Areas', action: { kind: 'page', pageId: 'thrust-areas' } },
          { label: 'Centres & Labs', action: { kind: 'page', pageId: 'centres' } },
          { label: 'Funded Projects', action: { kind: 'page', pageId: 'funded-projects' } },
          { label: 'Patents', action: { kind: 'page', pageId: 'patents' } },
          { label: 'Publications', action: { kind: 'page', pageId: 'publications' } },
        ],
      },
      {
        heading: 'Opportunities',
        links: [
          { label: 'Ph.D. Admissions', action: { kind: 'programme', level: 'phd' } },
          { label: 'Post-doctoral Fellowships', action: { kind: 'programme', level: 'phd' } },
          { label: 'JRF / SRF Positions', action: { kind: 'page', pageId: 'jobs' } },
          { label: 'Continuing Education', action: { kind: 'page', pageId: 'continuing-education' } },
        ],
      },
      {
        heading: 'Industry',
        links: [
          { label: 'Training & Placements', action: { kind: 'page', pageId: 'placements' } },
          { label: 'Consultancy', action: { kind: 'page', pageId: 'consultancy' } },
          { label: 'Collaborations & MoUs', action: { kind: 'page', pageId: 'mous' } },
        ],
      },
    ],
    featured: {
      title: 'Research at NIT Srinagar',
      description: 'High-altitude sustainability, materials, water resources and computing.',
      ctaLabel: 'Explore research',
      action: { kind: 'page', pageId: 'research' },
    },
  },
  {
    id: 'publications',
    label: 'Publications',
    action: { kind: 'page', pageId: 'publications' },
  },
  {
    id: 'patents',
    label: 'Patents',
    action: { kind: 'page', pageId: 'patents' },
  },
  {
    id: 'campus',
    label: 'Campus',
    columns: [
      {
        heading: 'Living on campus',
        links: [
          { label: 'Hostels', action: { kind: 'page', pageId: 'hostels' } },
          { label: 'Central Library', action: { kind: 'page', pageId: 'library' } },
          { label: 'Guest House', action: { kind: 'page', pageId: 'guest-house' } },
          { label: 'Medical Unit', action: { kind: 'page', pageId: 'medical' } },
        ],
      },
      {
        heading: 'Student life',
        links: [
          { label: 'Clubs & Societies', action: { kind: 'page', pageId: 'clubs' } },
          { label: 'Sports & Gymkhana', action: { kind: 'page', pageId: 'sports' } },
          { label: 'All Facilities', action: { kind: 'page', pageId: 'facilities' } },
          { label: 'Photo Gallery', action: { kind: 'gallery' } },
        ],
      },
      {
        heading: 'Achievements & Safety',
        links: [
          { label: 'Student Achievements', action: { kind: 'page', pageId: 'achievements' } },
          { label: 'Anti-Ragging Policy', action: { kind: 'page', pageId: 'anti-ragging' } },
          { label: 'Counselling Cell', action: { kind: 'page', pageId: 'counselling-cell' } },
          { label: 'Visit Campus & Map', action: { kind: 'page', pageId: 'visit' } },
        ],
      },
    ],
    featured: {
      title: 'Hazratbal campus',
      description: 'Beside Dal Lake beneath the Himalayan foothills.',
      ctaLabel: 'Explore campus life',
      action: { kind: 'page', pageId: 'campus-life' },
    },
  },
  {
    id: 'notices',
    label: 'Notices',
    action: { kind: 'page', pageId: 'notices' },
  },
];

export const QUICK_TILES: { label: string; iconKey: string; action: SiteAction }[] = [
  { label: 'Admissions', iconKey: 'admissions', action: { kind: 'page', pageId: 'admissions' } },
  { label: 'Samarth ERP', iconKey: 'erp', action: { kind: 'page', pageId: 'erp' } },
  { label: 'Notices', iconKey: 'notices', action: { kind: 'page', pageId: 'notices' } },
  { label: 'Tenders', iconKey: 'tenders', action: { kind: 'page', pageId: 'tenders' } },
  { label: 'Jobs', iconKey: 'jobs', action: { kind: 'page', pageId: 'jobs' } },
  { label: 'Directory', iconKey: 'directory', action: { kind: 'page', pageId: 'directories' } },
];

export const GLANCE_STATS = [
  { target: 1960, plain: true, suffix: '', label: 'Established' },
  { target: 13, plain: false, suffix: '', label: 'Departments' },
  { target: 3400, plain: false, suffix: '+', label: 'Students' },
  { target: 200, plain: false, suffix: '+', label: 'Faculty' },
] as const;

export type HappeningNoticeTab =
  | 'Admissions'
  | 'Academics'
  | 'Tenders'
  | 'Student Notifications'
  | 'Orders';

export const HAPPENING_NOTICE_TABS: HappeningNoticeTab[] = [
  'Admissions',
  'Academics',
  'Tenders',
  'Student Notifications',
  'Orders',
];

export const HAPPENING_NOTICES: (NoticeItem & {
  day: string;
  month: string;
  tabCategory: HappeningNoticeTab;
})[] = [
  // Admissions
  {
    id: 'nh1',
    day: '10',
    month: 'DEC',
    date: '10 Dec 2026',
    category: 'Academic',
    tabCategory: 'Student Notifications',
    reference: 'NITSRI/ACAD/2026/PHD-CERT',
    department: 'Academic Affairs · Examination Section',
    title: 'Notice regarding submission of details for preparation of Ph.D. degree certificates',
    summary: 'Official December 2026 notification for graduating doctoral scholars from nitsri.ac.in.',
    body: [
      'Scholars eligible for the award of Ph.D. degrees are notified to submit verified name, thesis title, and supervisor details for preparation of official degree certificates.',
      'Please verify details carefully with the Academic Section before the notified submission deadline.',
    ],
  },
  {
    id: 'nh2',
    day: '08',
    month: 'DEC',
    date: '08 Dec 2026',
    category: 'Admissions',
    tabCategory: 'Admissions',
    reference: 'NITSRI/ACAD/2026/PHD-ENT',
    department: 'Office of Dean (Academic Affairs)',
    title: 'Tentative dates of Ph.D. Entrance Examination, Session 2026–27',
    summary: 'Schedule announcement for written test and departmental interviews across engineering, sciences, and HSS&M.',
    body: [
      'NIT Srinagar announces the tentative schedule for the Ph.D. Entrance Examination for Session 2026–27 as published on nitsri.ac.in.',
      'Candidates must monitor respective department portals for final syllabus, admit card downloads, and reporting instructions.',
    ],
  },
  {
    id: 'nh3',
    day: '24',
    month: 'AUG',
    date: '24 Aug 2026',
    category: 'Admissions',
    tabCategory: 'Admissions',
    reference: 'NITSRI/ADM/2026/UG-REG',
    department: 'Admissions Cell',
    title: 'Online admission registration for provisionally admitted B.Tech students (Batch 2026)',
    summary: 'JoSAA / CSAB / DASA 2026 physical reporting, fee structure, and document checklist.',
    body: [
      'Provisionally admitted B.Tech students (Batch 2026) are notified to complete online admission registration and bring all original documents listed in the Admission 2026 checklist during physical reporting.',
      'Timetables for B.Tech 1st Semester are effective from 24 August 2026.',
    ],
  },
  {
    id: 'nh-adm-4',
    day: '14',
    month: 'AUG',
    date: '14 Aug 2026',
    category: 'Admissions',
    tabCategory: 'Admissions',
    reference: 'NITSRI/ADM/2026/PG-R3',
    department: 'Admissions Cell',
    title: 'Round 3 provisional selection list of M.Tech, M.Sc. & MBA programmes (Autumn 2026)',
    summary: 'CCMT / CCMN and institute PG selection lists along with updated 2026 fee structures.',
    body: [
      'Provisional selection lists for M.Tech, M.Sc., and MBA programmes for Session Autumn 2026 are published along with hostel accommodation instructions for parents accompanying newly admitted students.',
    ],
  },

  // Academics
  {
    id: 'nh4',
    day: '03',
    month: 'NOV',
    date: '03 Nov 2026',
    category: 'Academic',
    tabCategory: 'Academics',
    reference: 'NITSRI/EXAM/2026/UG-1',
    department: 'Examination Section',
    title: 'Revised date sheet for End-Term Examination UG (1st Sem), Session Autumn 2026',
    summary: 'Updated timetable and hall allocation published on nitsri.ac.in.',
    body: [
      'The revised date sheet for End-Term Examination UG (1st Semester), Session Autumn 2026 is notified for all students and faculty.',
      'Students are advised to verify room and centre notices issued separately by the Examination Section.',
    ],
  },
  {
    id: 'nh-acad-2',
    day: '29',
    month: 'OCT',
    date: '29 Oct 2026',
    category: 'Academic',
    tabCategory: 'Academics',
    reference: 'NITSRI/EXAM/2026/CTR',
    department: 'Examination Section',
    title: 'Centre notice for End-Term Examination UG (1st, 3rd, 5th & 7th) & PG (1st & 3rd), Autumn 2026',
    summary: 'Classroom and examination hall seating notice for regular and backlog cohorts.',
    body: [
      'Detailed examination centre notices covering UG (1st, 3rd, 5th & 7th semester) and PG (1st & 3rd semester) Autumn 2026 End-Term examinations are issued.',
    ],
  },
  {
    id: 'nh-acad-3',
    day: '27',
    month: 'OCT',
    date: '27 Oct 2026',
    category: 'Academic',
    tabCategory: 'Academics',
    reference: 'NITSRI/EXAM/2026/BKL',
    department: 'Examination Section',
    title: 'Date sheet for End-Term Examination UG (Regular & Backlog-Old Scheme), Autumn 2026',
    summary: 'Separate date sheets notified for UG regular, backlog old-scheme, PG 1st/3rd sem, and Ph.D. coursework.',
    body: [
      'Students appearing in Autumn 2026 regular and backlog-old-scheme End-Term Examinations must check their exact course codes and slots prior to reporting.',
    ],
  },

  // Tenders
  {
    id: 'nh5',
    day: '01',
    month: 'DEC',
    date: '01 Dec 2026',
    category: 'Tenders',
    tabCategory: 'Tenders',
    reference: 'NITSRI/CPU/2026/CHM',
    department: 'Central Purchase Unit (CPU)',
    title: 'Fixation of annual rate contract for chemicals, reagents, labware & glassware (FY 2026–27 & 2027–28)',
    summary: 'Official CPU tender published on nitsri.ac.in for laboratory consumables.',
    body: [
      'Online bids are invited through the Central Public Procurement Portal (eprocure.gov.in) under the Two-Cover System for fixation of annual rate contracts for chemicals, reagents, labware, glassware, and plasticware.',
    ],
  },
  {
    id: 'nh-ten-2',
    day: '24',
    month: 'NOV',
    date: '24 Nov 2026',
    category: 'Tenders',
    tabCategory: 'Tenders',
    reference: 'NITSRI/CPU/2026/STN',
    department: 'Central Purchase Unit (CPU)',
    title: 'Tender notice for fixation of rate contract for stationery items (2025–26 & 2026–27)',
    summary: 'Annual rate contract for institute stationery supply via CPPP.',
    body: [
      'Central Purchase Unit invites online tenders from eligible vendors for annual rate contract fixation of office stationery items.',
    ],
  },
  {
    id: 'nh-ten-3',
    day: '18',
    month: 'NOV',
    date: '18 Nov 2026',
    category: 'Tenders',
    tabCategory: 'Tenders',
    reference: 'NITSRI/CPU/2026/AV',
    department: 'Central Purchase Unit (CPU)',
    title: 'Pre-bid meeting: Procurement of Interactive Panels (22 No.) & PA Lectern Powered Podium (20 No.)',
    summary: 'Smart classroom modernization tender and pre-bid query notice.',
    body: [
      'Notice for pre-bid meeting regarding procurement of 22 Interactive Panels and 20 PA Lectern System Powered Podiums for academic classrooms.',
    ],
  },

  // Student Notifications
  {
    id: 'nh-stu-1',
    day: '16',
    month: 'SEP',
    date: '16 Sep 2026',
    category: 'Academic',
    tabCategory: 'Student Notifications',
    reference: 'NITSRI/SW/2026/SC-15',
    department: 'Scholarship Cell · Dean (Students’ Welfare)',
    title: 'Top 15 SC students for Central Sector Top Class Education Scholarship 2026–27',
    summary: 'Selection list published on nitsri.ac.in under Student Notifications 2026.',
    body: [
      'The list of Top 15 SC students eligible under the Central Sector Top Class Education Scholarship scheme for 2026–27 has been notified.',
    ],
  },
  {
    id: 'nh-stu-2',
    day: '16',
    month: 'SEP',
    date: '16 Sep 2026',
    category: 'Academic',
    tabCategory: 'Student Notifications',
    reference: 'NITSRI/SW/2026/PMY-67',
    department: 'Scholarship Cell · Dean (Students’ Welfare)',
    title: 'Top 67 OBC / EBC / DNT students eligible for PM YASSAVI Scholarship 2026–27',
    summary: 'Eligibility list and verification guidelines for PM YASSAVI awardees.',
    body: [
      'Eligible OBC, EBC, and DNT students shortlisted for the PM YASSAVI Scholarship 2026–27 are requested to complete portal verification within the notified window.',
    ],
  },
  {
    id: 'nh-stu-3',
    day: '16',
    month: 'SEP',
    date: '16 Sep 2026',
    category: 'Academic',
    tabCategory: 'Student Notifications',
    reference: 'NITSRI/SW/2026/SHM',
    department: 'Scholarship Cell · Dean (Students’ Welfare)',
    title: 'List of selected students for Sharman Scholarship (July 2026 Semester)',
    summary: 'Selected scholarship recipients notified by the Students’ Welfare section.',
    body: [
      'List of students selected for the Sharman Scholarship for the July 2026 semester along with fee payment extension notification for education loan applicants (23 Sep 2026).',
    ],
  },

  // Orders
  {
    id: 'nh6',
    day: '29',
    month: 'NOV',
    date: '29 Nov 2026',
    category: 'Jobs',
    tabCategory: 'Orders',
    reference: 'NITSRI/EST/2026/AO-GIF',
    department: 'Establishment Section',
    title: 'Advertisement for post of Accounts Officer (GIF), NIT Srinagar',
    summary: 'Active recruitment notification published on nitsri.ac.in Jobs portal.',
    body: [
      'Applications are invited for the position of Accounts Officer (GIF) at NIT Srinagar. Detailed eligibility, experience criteria, and application instructions are hosted on the Jobs@NITSrinagar portal.',
    ],
  },
  {
    id: 'nh-ord-2',
    day: '19',
    month: 'NOV',
    date: '19 Nov 2026',
    category: 'Academic',
    tabCategory: 'Orders',
    reference: 'NITSRI/REG/2026/ORD-TR',
    department: 'Office of the Registrar',
    title: 'Transfer Policy 2023 & latest transfer/posting orders',
    summary: 'Official orders and circulars published under the Orders & Circulars portal.',
    body: [
      'Institutional Transfer Policy 2023, transfer & posting orders, and general administrative circulars issued by the Office of the Registrar.',
    ],
  },
  {
    id: 'nh-ord-3',
    day: '02',
    month: 'JUN',
    date: '02 Jun 2026',
    category: 'Academic',
    tabCategory: 'Orders',
    reference: 'NITSRI/ALUM/2026/SGM3',
    department: 'Dean (Alumni & Corporate Relations)',
    title: 'SANGAM 3.0 Alumni Academic Assembly — Awards, Sponsorship & Volunteers',
    summary: 'Flagship alumni engagement programme notifications from nitsri.ac.in.',
    body: [
      'Notifications covering SANGAM 3.0 Alumni Academic Assembly, Sangam Awards & Appreciations, sponsorship opportunities, and volunteer registration.',
    ],
  },
];

export interface HappeningEventItem {
  id: string;
  day: string;
  month: string;
  category: string;
  title: string;
  venue: string;
  time: string;
  summary: string;
}

export const HAPPENING_EVENTS: HappeningEventItem[] = [
  {
    id: 'ev1',
    day: 'OCT',
    month: '2026',
    category: 'Conference',
    title: '2nd International Conference on Sustainable Technology for Energy and Power Systems (STEPS-2026)',
    venue: 'Dept. of Electrical Engineering, NIT Srinagar',
    time: '9:30 AM – 5:50 PM',
    summary: 'Flagship international conference on sustainable energy, smart grids, and power systems listed on nitsri.ac.in Events Calendar 2026–27.',
  },
  {
    id: 'ev2',
    day: '25',
    month: 'DEC',
    category: 'Holiday',
    title: 'Christmas',
    venue: 'Institute Closed',
    time: 'All Day',
    summary: 'Gazetted holiday observed across all academic departments and administrative offices.',
  },
  {
    id: 'ev3',
    day: '26',
    month: 'JAN',
    category: 'Holiday',
    title: 'Republic Day Ceremony',
    venue: 'Central Lawn Parade Ground',
    time: '09:00 AM',
    summary: 'Annual flag hoisting ceremony followed by cultural performances and institutional address.',
  },
  {
    id: 'ev4',
    day: '10',
    month: 'FEB',
    category: 'Exams',
    title: 'Mid-Term Examinations (Spring 2027)',
    venue: 'Respective Academic Blocks',
    time: 'As per timetable',
    summary: 'Spring 2027 mid-semester examinations for undergraduate and postgraduate cohorts.',
  },
  {
    id: 'ev5',
    day: 'AUG',
    month: '2027',
    category: 'Conference',
    title: '11th International Conference on Nanotechnology for Better Living (NBL-2027)',
    venue: 'Dept. of Physics, NIT Srinagar',
    time: '9:30 AM – 5:50 PM',
    summary: 'International nanotechnology conference bringing together researchers, industry experts, and students on emerging nanomaterials.',
  },
];

export const HAPPENING_NEWS = [
  {
    id: 'nw1',
    day: '15',
    month: 'AUG',
    category: 'Press release',
    title: 'NIT Srinagar celebrated the 80th Independence Day with immense pride and patriotic fervour',
    image: MEDIA.news1,
    summary: 'Flag hoisting, ceremonial parade, cultural programme, and address to the campus community on Hazratbal campus.',
  },
  {
    id: 'nw2',
    day: '26',
    month: 'JAN',
    category: 'Press release',
    title: 'NIT Srinagar celebrated the 77th Republic Day with great enthusiasm and patriotic spirit',
    image: MEDIA.campus1,
    summary: 'Official institute celebrations led by faculty, staff, students, NCC cadets, and campus leadership.',
  },
  {
    id: 'nw3',
    day: '02',
    month: 'JUN',
    category: 'Alumni',
    title: 'SANGAM 3.0 Alumni Academic Assembly & outreach book distribution drive',
    image: MEDIA.campus2,
    summary: 'Alumni community gathered to honour achievements, mentor students, and coordinate flagship campus outreach initiatives.',
  },
  {
    id: 'nw4',
    day: '16',
    month: 'SEP',
    category: 'Scholarships',
    title: 'Central Sector Top Class SC, PM YASSAVI & Sharman Scholarship lists published for 2026–27',
    image: MEDIA.research,
    summary: 'Merit and category-based scholarship lists issued by Dean (Students’ Welfare) for the 2026–27 academic session.',
  },
  {
    id: 'nw5',
    day: '01',
    month: 'DEC',
    category: 'Procurement',
    title: 'Annual rate contracts floated for chemicals, labware, stationery & smart classroom panels',
    image: MEDIA.iiedc,
    summary: 'Central Purchase Unit initiates FY 2026–27 modernization and rate-contract tenders on eprocure.gov.in.',
  },
];

export const STUDENT_CORNER_ITEMS: { label: string; description: string; iconKey: string; action: SiteAction }[] = [
  { label: 'Academic calendar', description: 'Semester dates, holidays and exams.', iconKey: 'calendar', action: { kind: 'page', pageId: 'academic-calendar' } },
  { label: 'Course registration', description: 'Register for courses each semester.', iconKey: 'edit', action: { kind: 'page', pageId: 'erp' } },
  { label: 'Examinations & results', description: 'Schedules, results and re-evaluation.', iconKey: 'check', action: { kind: 'page', pageId: 'examinations' } },
  { label: 'Scholarships', description: 'Merit, need-based and government schemes.', iconKey: 'rupee', action: { kind: 'page', pageId: 'scholarships' } },
  { label: 'Hostel & mess', description: 'Rooms, mess and hostel rules.', iconKey: 'home', action: { kind: 'page', pageId: 'hostels' } },
  { label: 'Central Library', description: 'Books, journals and digital access.', iconKey: 'book', action: { kind: 'page', pageId: 'library' } },
  { label: 'Training & placements', description: 'Internships, drives and notices.', iconKey: 'star', action: { kind: 'page', pageId: 'placements' } },
  { label: 'Anti-ragging & grievance', description: 'Help, complaints and safety.', iconKey: 'phone', action: { kind: 'page', pageId: 'anti-ragging' } },
  { label: 'Samarth ERP', description: 'Attendance, grades and fees.', iconKey: 'erp', action: { kind: 'page', pageId: 'erp' } },
  { label: 'Alumni', description: 'Connect with graduates.', iconKey: 'users', action: { kind: 'page', pageId: 'alumni' } },
];

export const RESEARCH_CARDS: { title: string; description: string; image: string; action: SiteAction }[] = [
  {
    title: 'Thrust areas',
    description: 'Focus areas where the institute concentrates its research effort.',
    image: MEDIA.research,
    action: { kind: 'page', pageId: 'thrust-areas' },
  },
  {
    title: 'Funded projects',
    description: 'Sponsored research and grants across departments.',
    image: MEDIA.campus2,
    action: { kind: 'page', pageId: 'funded-projects' },
  },
  {
    title: 'Publications',
    description: 'Papers and books by faculty and research scholars.',
    image: MEDIA.library,
    action: { kind: 'page', pageId: 'publications' },
  },
  {
    title: 'Patents',
    description: 'Intellectual property filed and granted.',
    image: MEDIA.iiedc,
    action: { kind: 'page', pageId: 'patents' },
  },
  {
    title: 'Consultancy & industry',
    description: 'Sponsored research, technology transfer and industry partners.',
    image: MEDIA.auditorium,
    action: { kind: 'page', pageId: 'consultancy' },
  },
  {
    title: 'Continuing education',
    description: 'Workshops, FDPs, short-term courses and winter schools.',
    image: MEDIA.campus3,
    action: { kind: 'page', pageId: 'continuing-education' },
  },
];

export const ACHIEVEMENTS_CARDS = [
  { title: 'Sports', description: 'Medals and team results.', metric: 'Inter-NIT & National' },
  { title: 'Music', description: 'Performances and awards.', metric: 'Campus Ensembles' },
  { title: 'Arts & cultural', description: 'Exhibitions and festivals.', metric: 'Rangreza & Annual Fest' },
  { title: 'Technical & innovation', description: 'Projects, hackathons and patents.', metric: 'IIEDC & IEEE Chapters' },
];

export const PLACEMENT_CARDS: { title: string; description: string; action: SiteAction }[] = [
  {
    title: 'Recruit from NIT Srinagar',
    description: 'Invite the institute to your campus drive',
    action: { kind: 'page', pageId: 'placements' },
  },
  {
    title: 'Host an intern',
    description: 'Internship opportunities for students',
    action: { kind: 'page', pageId: 'placements' },
  },
  {
    title: 'Partner on research',
    description: 'Sponsored projects and consultancy',
    action: { kind: 'page', pageId: 'consultancy' },
  },
];

export const FOOTER_COLUMNS: { heading: string; links: MenuLink[] }[] = [
  {
    heading: 'Institute',
    links: [
      { label: 'Vision & Mission', action: { kind: 'page', pageId: 'vision' } },
      { label: 'Achievements', action: { kind: 'page', pageId: 'achievements' } },
      { label: 'Alumni', action: { kind: 'page', pageId: 'alumni' } },
      { label: 'MOU', action: { kind: 'page', pageId: 'mous' } },
      { label: 'Jobs', action: { kind: 'page', pageId: 'jobs' } },
    ],
  },
  {
    heading: 'Governance',
    links: [
      { label: 'BOG Minutes', action: { kind: 'page', pageId: 'bog' } },
      { label: 'Senate Minutes', action: { kind: 'page', pageId: 'senate' } },
      { label: 'Committees', action: { kind: 'page', pageId: 'org-structure' } },
      { label: 'All Departments', action: { kind: 'page', pageId: 'departments' } },
      { label: 'Tenders', action: { kind: 'page', pageId: 'tenders' } },
    ],
  },
  {
    heading: 'Compliance',
    links: [
      { label: 'Annual Account Reports', action: { kind: 'page', pageId: 'rti' } },
      { label: 'CAG & PAC Audit Paras', action: { kind: 'page', pageId: 'rti' } },
      { label: 'BIS', action: { kind: 'page', pageId: 'bis' } },
      { label: 'ICC', action: { kind: 'page', pageId: 'icc' } },
      { label: 'SC/ST/OBC/PwD Cell', action: { kind: 'page', pageId: 'sc-st-cell' } },
    ],
  },
  {
    heading: 'Students',
    links: [
      { label: 'Life@NIT', action: { kind: 'page', pageId: 'campus-life' } },
      { label: 'Counselling Cell', action: { kind: 'page', pageId: 'counselling-cell' } },
      { label: 'Hostel', action: { kind: 'page', pageId: 'hostels' } },
      { label: 'Anti Ragging Policy', action: { kind: 'page', pageId: 'anti-ragging' } },
      { label: 'Downloads', action: { kind: 'page', pageId: 'downloads' } },
    ],
  },
  {
    heading: 'Contact us',
    links: [
      { label: 'Organisation Structure', action: { kind: 'page', pageId: 'org-structure' } },
      { label: 'RTI', action: { kind: 'page', pageId: 'rti' } },
      { label: 'Help Desk', action: { kind: 'page', pageId: 'visit' } },
      { label: 'Directories', action: { kind: 'page', pageId: 'directories' } },
      { label: 'IT Policies', action: { kind: 'page', pageId: 'it-policies' } },
    ],
  },
];

export const BTECH_DEPT_LINKS: { label: string; id: string }[] = [
  { label: 'Chemical Engineering', id: 'chem' },
  { label: 'Civil Engineering', id: 'civil' },
  { label: 'Computer Science & Engineering', id: 'cse' },
  { label: 'Electrical Engineering', id: 'ee' },
  { label: 'Electronics & Communication', id: 'ece' },
  { label: 'Mechanical Engineering', id: 'me' },
  { label: 'Metallurgical & Materials', id: 'mme' },
  { label: 'Information Technology', id: 'it' },
];

export const PG_DEPT_LINKS: { label: string; id: string }[] = [
  { label: 'Mathematics', id: 'maths' },
  { label: 'Physics', id: 'physics' },
  { label: 'Chemistry', id: 'chemistry' },
  { label: 'HSS&M', id: 'hssm' },
];
