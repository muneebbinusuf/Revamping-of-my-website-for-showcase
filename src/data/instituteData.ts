export interface NavMenuItem {
  label: string;
  description: string;
  target: string;
  actionType: 'scroll' | 'departmentTab' | 'noticeCategory' | 'quickAccess' | 'programmePage';
  payload?: string;
}

export interface NavMenuColumn {
  heading: string;
  items: NavMenuItem[];
}

export interface NavMenu {
  id: string;
  label: string;
  summary: string;
  featuredTitle: string;
  featuredDescription: string;
  featuredTarget: string;
  columns: NavMenuColumn[];
}

export interface NoticeItem {
  id: string;
  title: string;
  category: 'Academic' | 'Admissions' | 'Tenders' | 'Jobs';
  date: string;
  reference: string;
  summary: string;
  body: string[];
  department: string;
}

export interface FacultyMemberPreview {
  name: string;
  role: string;
}

export interface DepartmentItem {
  id: string;
  name: string;
  shortCode: string;
  category: 'engineering' | 'sciences' | 'centres';
  programmes: string;
  summary: string;
  established: string;
  highlights: string[];
  focusAreas: string[];
  headName?: string;
  headRole?: string;
  headEmail?: string;
  headPhone?: string;
  facultyCount?: number;
  facultyRoster?: FacultyMemberPreview[];
  officialUrl?: string;
}

export interface SpotlightStory {
  id: string;
  kicker: string;
  title: string;
  deck: string;
  figureLabel: string;
  image: string;
  imageAlt: string;
  date: string;
  readTime: string;
  body: string[];
}

export const IMAGES = {
  hero: '/src/assets/images/hero_nitsri_campus_1797676792212.jpg',
  research: '/src/assets/images/research_crf_lab_1797676790381.jpg',
  iiedc: '/src/assets/images/iiedc_innovation_hub_1797676792327.jpg',
  auditorium: '/src/assets/images/placement_auditorium_1797676791483.jpg',
  library: '/src/assets/images/library_campus_life_1797676794194.jpg',
} as const;

export const INSTITUTE_STATS = [
  { value: '#73', label: 'NIRF Engineering Ranking', note: '101–150 Overall Band' },
  { value: '1960', label: 'Year Established', note: 'Originally REC Srinagar' },
  { value: '12', label: 'Academic Departments', note: 'Plus 5 Specialized Centres' },
  { value: '₹10.3–11 LPA', label: 'UG Median Package', note: 'Top offers exceeding ₹35 LPA' },
] as const;

export const NAV_MENUS: NavMenu[] = [
  {
    id: 'institute',
    label: 'Institute',
    summary: 'Governance, statutory bodies, leadership, and institutional heritage on the banks of Dal Lake.',
    featuredTitle: 'From REC Srinagar to INI',
    featuredDescription: 'Founded in 1960 during the Second Five-Year Plan and elevated under the NIT Act of 2007.',
    featuredTarget: '#heritage',
    columns: [
      {
        heading: 'Governance',
        items: [
          { label: 'Board of Governors', description: 'Apex policy and oversight council', target: '#heritage', actionType: 'scroll' },
          { label: 'Senate Committee', description: 'Academic standards and curricula', target: '#heritage', actionType: 'scroll' },
          { label: 'Finance & Building Works', description: 'Capital planning and infrastructure', target: '#heritage', actionType: 'scroll' },
          { label: 'Mandatory Disclosures', description: 'RTI, ICC, and statutory reports', target: '#footer', actionType: 'scroll' },
        ],
      },
      {
        heading: 'Leadership & Profile',
        items: [
          { label: 'Director’s Desk', description: 'Prof. Anurag Misra’s vision note', target: '#heritage', actionType: 'scroll' },
          { label: 'Registrar & Deans', description: 'Central administration directory', target: '#heritage', actionType: 'scroll' },
          { label: 'NIRF & Rankings', description: 'National performance disclosures', target: '#hero-stats', actionType: 'scroll' },
          { label: 'Former Directors', description: 'Institutional archive since 1960', target: '#heritage', actionType: 'scroll' },
        ],
      },
    ],
  },
  {
    id: 'academics',
    label: 'Academics',
    summary: 'Undergraduate, postgraduate, and doctoral programmes across engineering, applied sciences, and humanities.',
    featuredTitle: '12 Academic Departments',
    featuredDescription: 'Explore B.Tech, M.Tech, M.Sc, MBA, MTIEM, and Ph.D. tracks in one structured directory.',
    featuredTarget: '#departments',
    columns: [
      {
        heading: 'Programmes',
        items: [
          { label: 'Undergraduate (B.Tech)', description: '4-year engineering via JoSAA / CSAB', target: '#programmes', actionType: 'programmePage', payload: 'ug' },
          { label: 'Postgraduate (M.Tech · M.Sc · MBA)', description: 'GATE, IIT-JAM, CAT & MTIEM tracks', target: '#programmes', actionType: 'programmePage', payload: 'pg' },
          { label: 'Doctoral (Ph.D.)', description: 'Full-time, sponsored & part-time research', target: '#programmes', actionType: 'programmePage', payload: 'phd' },
          { label: 'Departments & Centres', description: 'Explore all 12 departments & 5 centres', target: '#departments', actionType: 'departmentTab', payload: 'engineering' },
        ],
      },
      {
        heading: 'Academic Affairs',
        items: [
          { label: 'Academic Calendar', description: 'Semester dates and examinations', target: '#notices', actionType: 'noticeCategory', payload: 'Academic' },
          { label: 'Scheme & Syllabus', description: 'Approved curriculum handbooks', target: '#departments', actionType: 'departmentTab', payload: 'engineering' },
          { label: 'Time Tables & Date Sheets', description: 'Current semester schedules', target: '#notices', actionType: 'noticeCategory', payload: 'Academic' },
          { label: 'Academic Circulars', description: 'Notices from Dean (Academic Affairs)', target: '#notices', actionType: 'noticeCategory', payload: 'Academic' },
        ],
      },
    ],
  },
  {
    id: 'research',
    label: 'Research',
    summary: 'High-altitude engineering research, shared analytical instrumentation, and startup incubation.',
    featuredTitle: 'Central Research Facility',
    featuredDescription: 'Sophisticated characterization tools powering sponsored grants, patents, and consultancy.',
    featuredTarget: '#research',
    columns: [
      {
        heading: 'Centres & Labs',
        items: [
          { label: 'Central Research Facility', description: 'Multi-disciplinary analytical instruments', target: '#departments', actionType: 'departmentTab', payload: 'centres' },
          { label: 'IIEDC Incubation Centre', description: 'Student ventures and prototyping', target: '#research', actionType: 'scroll' },
          { label: 'Water Resources Centre', description: 'Himalayan hydrology & climate studies', target: '#departments', actionType: 'departmentTab', payload: 'centres' },
          { label: 'Computer Services Centre', description: 'Campus network & computing labs', target: '#departments', actionType: 'departmentTab', payload: 'centres' },
        ],
      },
      {
        heading: 'Ecosystem',
        items: [
          { label: 'Research & Consultancy', description: 'Dean (R&C) sponsored projects', target: '#research', actionType: 'scroll' },
          { label: 'Patents & Publications', description: 'Faculty and doctoral output', target: '#research', actionType: 'scroll' },
          { label: 'Conferences & FDPs', description: 'Workshops and national symposia', target: '#notices', actionType: 'noticeCategory', payload: 'Academic' },
          { label: 'Industry Collaborations', description: 'Active MoUs and consultancy', target: '#research', actionType: 'scroll' },
        ],
      },
    ],
  },
  {
    id: 'campus',
    label: 'Campus Life',
    summary: 'Residential community life framed by Dal Lake, student societies, central library, and athletics.',
    featuredTitle: 'Hazratbal Residential Campus',
    featuredDescription: 'A vibrant academic sanctuary shaped by the Zabarwan range and four distinct seasons.',
    featuredTarget: '#campus-life',
    columns: [
      {
        heading: 'Student Ecosystem',
        items: [
          { label: 'Students’ Gymkhana', description: 'Technical, cultural, and sports council', target: '#campus-life', actionType: 'scroll' },
          { label: 'Clubs & Societies', description: 'Coding, robotics, IEEE, ASME, literary', target: '#campus-life', actionType: 'scroll' },
          { label: 'Central Library', description: 'Quiet reading halls and digital journals', target: '#campus-life', actionType: 'scroll' },
        ],
      },
      {
        heading: 'Facilities & Support',
        items: [
          { label: 'Hostels & Dining', description: 'Residential halls and student messes', target: '#campus-life', actionType: 'scroll' },
          { label: 'Medical & Wellness', description: 'On-campus health centre & counselling', target: '#campus-life', actionType: 'scroll' },
          { label: 'Sports & Central Workshop', description: 'Athletics grounds and fabrication labs', target: '#campus-life', actionType: 'scroll' },
        ],
      },
    ],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    summary: 'Merit-based entry via national counselling channels alongside career outcomes and corporate recruitment.',
    featuredTitle: 'Training & Placements',
    featuredDescription: 'Dedicated corporate relations driving software, core engineering, and PSU recruitment.',
    featuredTarget: '#research',
    columns: [
      {
        heading: 'Entry Pathways',
        items: [
          { label: 'B.Tech (JoSAA / CSAB)', description: 'JEE Main admission & DASA seats', target: '#notices', actionType: 'noticeCategory', payload: 'Admissions' },
          { label: 'M.Tech (GATE / CCMT)', description: 'Postgraduate engineering specializations', target: '#notices', actionType: 'noticeCategory', payload: 'Admissions' },
          { label: 'M.Sc, MBA & MTIEM', description: 'IIT-JAM, CAT, and MAT pathways', target: '#notices', actionType: 'noticeCategory', payload: 'Admissions' },
          { label: 'Ph.D. Admissions', description: 'Rolling doctoral calls and fellowships', target: '#notices', actionType: 'noticeCategory', payload: 'Admissions' },
        ],
      },
      {
        heading: 'Outcomes & Aid',
        items: [
          { label: 'Training & Placements', description: 'Recruiter brochure and statistics', target: '#research', actionType: 'scroll' },
          { label: 'Fee Structure', description: 'Institute tuition and hostel schedules', target: '#notices', actionType: 'noticeCategory', payload: 'Admissions' },
          { label: 'Scholarships', description: 'Central and state financial aid', target: '#notices', actionType: 'noticeCategory', payload: 'Academic' },
          { label: 'Student Recruitment Portal', description: 'Quick links for candidates', target: '#quick', actionType: 'quickAccess' },
        ],
      },
    ],
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: 'n1',
    title: 'Revised Academic Calendar for Spring Semester 2027 (B.Tech, M.Tech & Ph.D.)',
    category: 'Academic',
    date: '16 Dec 2026',
    reference: 'NIT/DAA/2026/418',
    department: 'Dean Academic Affairs',
    summary: 'Updated dates for course registration, mid-semester examinations, and project evaluation across all departments.',
    body: [
      'This sample circular illustrates the proposed notice reading layout for the revamped NIT Srinagar portal. Instead of scattering raw PDF links inside scrolling marquees, notices are presented with clean metadata, readable reference numbers, and searchable categories.',
      'Key milestones include online registration verification, commencement of classes, mid-semester assessment windows, and final grade moderation schedules published directly from the Office of the Dean (Academic Affairs).',
      'Students and faculty advisors are advised to download the signed PDF schedule once linked from the institute ERP repository.',
    ],
  },
  {
    id: 'n2',
    title: 'Ph.D. Programme Admissions — Shortlisted Candidates for Written Test & Interview',
    category: 'Admissions',
    date: '14 Dec 2026',
    reference: 'NIT/ADM/PHD/2026/092',
    department: 'Admissions Cell',
    summary: 'Department-wise shortlist for full-time and sponsored doctoral candidates in engineering, sciences, and HSS&M.',
    body: [
      'Shortlisted applicants are requested to review their assigned department schedule, reporting room, and document checklist prior to arriving at the Hazratbal campus.',
      'Bringing original GATE, NET, or JRF scorecards along with degree certificates and category endorsements (where applicable) is required during verification.',
    ],
  },
  {
    id: 'n3',
    title: 'e-Tender Notice for High-Precision Spectroscopy Module at Central Research Facility',
    category: 'Tenders',
    date: '12 Dec 2026',
    reference: 'NIT/CRF/TEN/2026/304',
    department: 'Central Research Facility',
    summary: 'Two-bid system tender invited from OEMs and authorized Indian suppliers via the Central Public Procurement Portal.',
    body: [
      'Moving tenders into a dedicated, filterable tab keeps the main homepage visually calm for students while giving vendors instant one-click access to active procurement notices.',
      'Prospective bidders can inspect submission deadlines, earnest money deposit requirements, and technical corrigenda from the linked CPPP reference.',
    ],
  },
  {
    id: 'n4',
    title: 'Rolling Advertisement for Faculty Positions in CSE, ECE, Electrical & Civil Engineering',
    category: 'Jobs',
    date: '09 Dec 2026',
    reference: 'NIT/EST/FAC/2026/117',
    department: 'Establishment Section',
    summary: 'Applications invited for Assistant Professor (Grade I & II) positions under the four-tier flexible faculty structure.',
    body: [
      'NIT Srinagar invites applications from Indian nationals with strong doctoral credentials, research impact, and teaching commitment across priority engineering disciplines.',
      'In the revamped site architecture, both Teaching and Non-Teaching recruitment announcements live under the Jobs filter and remain accessible via the Quick Access drawer.',
    ],
  },
  {
    id: 'n5',
    title: 'Schedule for Institute Open House & Pre-Placement Orientation — Batch 2027',
    category: 'Academic',
    date: '05 Dec 2026',
    reference: 'NIT/TNP/2026/229',
    department: 'Training & Placement',
    summary: 'Department-wise orientation briefings on internship guidelines, resume verification, and upcoming corporate drives.',
    body: [
      'Final-year and pre-final-year students are invited to attend their respective department sessions hosted at the main auditorium.',
      'Recruiters seeking the annual Placement Brochure or interview slot booking may access direct contact channels through the For Recruiters shortcut.',
    ],
  },
  {
    id: 'n6',
    title: 'JoSAA / CSAB Physical Reporting & Fee Verification Advisory for Incoming B.Tech Batch',
    category: 'Admissions',
    date: '02 Dec 2026',
    reference: 'NIT/ADM/UG/2026/054',
    department: 'Admissions Cell',
    summary: 'Comprehensive checklist covering hostel allotment, medical certificates, and institute fee remittance.',
    body: [
      'New undergraduate students admitted via JEE Main counselling can review campus arrival directions from Srinagar Airport and Railway Station, hostel reporting counters, and fee receipt instructions.',
    ],
  },
  {
    id: 'n7',
    title: 'Walk-in Notice for Junior Research Fellow (JRF) — Himalayan Water Systems Grant',
    category: 'Jobs',
    date: '29 Nov 2026',
    reference: 'NIT/WRM/JRF/2026/041',
    department: 'Water Resources Centre',
    summary: 'Temporary research position under a sponsored hydrology and glacial runoff modeling project.',
    body: [
      'Eligible M.Tech / M.Sc graduates with experience in GIS, hydrological modeling, or environmental instrumentation may submit their dossier ahead of the departmental interview.',
    ],
  },
];

export const UPCOMING_DATES = [
  { date: '08 Jan', title: 'Spring Semester Registration', meta: 'Academic Affairs' },
  { date: '18 Jan', title: 'Ph.D. Interview Panel Window', meta: 'All Departments' },
  { date: '04 Feb', title: 'Industry & Startup Conclave', meta: 'IIEDC Hub' },
  { date: '22 Feb', title: 'Annual Inter-NIT Technical Meet', meta: 'Students’ Gymkhana' },
] as const;

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'cse',
    name: 'Computer Science & Engineering',
    shortCode: 'CSE',
    category: 'engineering',
    programmes: 'B.Tech · M.Tech · Ph.D.',
    summary: 'Core computing systems, distributed algorithms, machine intelligence, and cybersecurity.',
    established: '2007',
    headName: 'Dr. Shaima Qureshi',
    headRole: 'HoD & Associate Professor',
    headEmail: 'hodcse@nitsri.ac.in',
    facultyCount: 18,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=a&ItemID=cs&nDeptID=cs',
    highlights: ['Dedicated high-performance computing lab', 'Strong software & AI research output', 'Flagship placement participation'],
    focusAreas: ['Artificial Intelligence', 'Systems & Security', 'Theoretical Computer Science'],
    facultyRoster: [
      { name: 'Dr. Shaima Qureshi', role: 'HoD & Associate Professor' },
      { name: 'Prof. Roohie Naaz Mir', role: 'Professor (HAG) · BoG Member' },
      { name: 'Dr. Mohammad Ahsan Chishti', role: 'Associate Professor · PIC Digital Infra' },
      { name: 'Dr. Sparsh Sharma', role: 'Assistant Professor' },
      { name: 'Dr. Veningston K', role: 'Assistant Professor' },
      { name: 'Dr. Pramod Kumar Yadav', role: 'Assistant Professor' },
      { name: 'Dr. Tawseef Ayoub Shaikh', role: 'Assistant Professor' },
    ],
  },
  {
    id: 'it',
    name: 'Information Technology',
    shortCode: 'IT',
    category: 'engineering',
    programmes: 'B.Tech · M.Tech · Ph.D.',
    summary: 'Web engineering, cloud architectures, data science, and applied networking.',
    established: '2007',
    headName: 'Dr. Shabir Ahmad Sofi',
    headRole: 'HoD & Associate Professor',
    headEmail: 'hodit@nitsri.ac.in',
    headPhone: '+91-9419009971',
    facultyCount: 13,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=a&ItemID=s&nDeptID=i',
    highlights: ['Full-stack & data engineering curriculum', 'Active student coding chapters', 'Collaborative industry projects'],
    focusAreas: ['Cloud Computing', 'Data Analytics', 'Network Architecture'],
    facultyRoster: [
      { name: 'Dr. Shabir Ahmad Sofi', role: 'HoD & Associate Professor' },
      { name: 'Dr. Janib Ul Bashir', role: 'Assistant Professor' },
      { name: 'Dr. Iqra Altaf Gillani', role: 'Assistant Professor' },
      { name: 'Dr. Prabal Verma', role: 'Assistant Professor' },
      { name: 'Dr. Arooj Nissar', role: 'Assistant Professor' },
    ],
  },
  {
    id: 'ece',
    name: 'Electronics & Communication',
    shortCode: 'ECE',
    category: 'engineering',
    programmes: 'B.Tech · M.Tech · Ph.D.',
    summary: 'VLSI design, embedded systems, signal processing, and optical & wireless communication.',
    established: '1984',
    headName: 'Dr. Gh. Rasool Begh',
    headRole: 'HoD & Associate Professor',
    headEmail: 'headece@nitsri.ac.in',
    facultyCount: 21,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=gacse&ItemID=eacic&nDeptID=ec',
    highlights: ['RF & microwave engineering laboratory', 'Semiconductor and IoT project tracks', 'IEEE student branch initiatives'],
    focusAreas: ['VLSI & Embedded', 'Communication Systems', 'Signal Processing'],
    facultyRoster: [
      { name: 'Dr. Gh. Rasool Begh', role: 'HoD & Associate Professor · BoG Member' },
      { name: 'Prof. Najeeb-Ud-Din', role: 'Professor · Chairman NIRF' },
      { name: 'Dr. Aijaz Ahmad Mir', role: 'Associate Professor' },
      { name: 'Dr. Farida Khursheed', role: 'Associate Professor · PIC Career Dev.' },
      { name: 'Dr. Gausia Qazi', role: 'Associate Professor · PIC Health & Wellness' },
      { name: 'Dr. Abdul Gaffar Mir', role: 'Associate Professor' },
      { name: 'Dr. Sheikh Aamir Ahsan', role: 'Assistant Professor' },
      { name: 'Dr. Shahid Mehraj Shah', role: 'Assistant Professor' },
    ],
  },
  {
    id: 'ee',
    name: 'Electrical Engineering',
    shortCode: 'EE',
    category: 'engineering',
    programmes: 'B.Tech · M.Tech · Ph.D.',
    summary: 'Power systems, renewable microgrids, control engineering, and electric drives.',
    established: '1960',
    headName: 'Prof. Mairaj Ud Din Mufti',
    headRole: 'Professor (HAG) & HoD',
    headEmail: 'hodee@nitsri.ac.in',
    facultyCount: 17,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=a&ItemID=ea&nDeptID=g',
    highlights: ['Founding REC department hosting STEPS-2026', 'High-voltage and power electronics labs', 'Focus on Himalayan hydro & grid stability'],
    focusAreas: ['Power Systems', 'Renewable Energy', 'Control & Instrumentation'],
    facultyRoster: [
      { name: 'Prof. Mairaj Ud Din Mufti', role: 'Professor (HAG) & HoD' },
      { name: 'Prof. Aijaz Ahmad', role: 'Professor' },
      { name: 'Prof. Shameem Ahmad Lone', role: 'Professor' },
      { name: 'Prof. Abdul Hamid Bhat', role: 'Professor · Chairman Students Mess' },
      { name: 'Prof. Mohammad Abid Bazaz', role: 'Professor · Dean Students’ Welfare' },
      { name: 'Dr. Sheikh Javed Iqbal', role: 'Associate Professor' },
      { name: 'Dr. Neeraj Gupta', role: 'Assistant Professor · Assoc. Dean Consultancy' },
      { name: 'Dr. Asadur Rahman', role: 'Assistant Professor · Assoc. Dean Exams' },
    ],
  },
  {
    id: 'me',
    name: 'Mechanical Engineering',
    shortCode: 'ME',
    category: 'engineering',
    programmes: 'B.Tech · M.Tech · Ph.D.',
    summary: 'Thermal sciences, CAD/CAM design, fluid mechanics, and advanced manufacturing.',
    established: '1960',
    headName: 'Dr. Mohd Hanief',
    headRole: 'HoD & Associate Professor',
    headEmail: 'hodmech@nitsri.ac.in',
    facultyCount: 21,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=a&ItemID=ee&nDeptID=e',
    highlights: ['Founding department paired with Central Workshop', 'Active SAE & robotics teams', 'Industrial consultancy in cold-region design'],
    focusAreas: ['Thermal Engineering', 'Manufacturing Systems', 'Machine Design'],
    facultyRoster: [
      { name: 'Dr. Mohd Hanief', role: 'HoD & Associate Professor' },
      { name: 'Prof. G. A. Harmain', role: 'Professor (HAG) · CVO & PIC Skill Dev.' },
      { name: 'Prof. Adnan Qayoum', role: 'Professor · Dean Alumni & Corporate Rel.' },
      { name: 'Prof. M. Marouf Wani', role: 'Professor' },
      { name: 'Prof. Babar Ahmad', role: 'Professor · Head IIEDC' },
      { name: 'Dr. M. S. Charoo', role: 'Associate Professor' },
      { name: 'Dr. Sheikh Shahid Saleem', role: 'Associate Professor · PIC Admin. Affairs' },
      { name: 'Dr. Saad Parvez', role: 'Associate Professor' },
    ],
  },
  {
    id: 'civil',
    name: 'Civil Engineering',
    shortCode: 'CE',
    category: 'engineering',
    programmes: 'B.Tech · M.Tech · Ph.D.',
    summary: 'Seismic-resistant structures, geotechnical studies, transportation, and water resources.',
    established: '1960',
    headName: 'Prof. Mohammad Shafi Mir',
    headRole: 'Professor & HoD',
    headEmail: 'hodcivil@nitsri.ac.in',
    facultyCount: 36,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=a&ItemID=q&nDeptID=c',
    highlights: ['Largest faculty body (36 members) & seismic expertise', 'Extensive consultancy for J&K infrastructure', 'Structural testing & hydrology laboratories'],
    focusAreas: ['Structural Engineering', 'Geotechnical', 'Transportation & Water'],
    facultyRoster: [
      { name: 'Prof. Anurag Misra', role: 'Professor & Director, NIT Srinagar' },
      { name: 'Prof. Mohammad Shafi Mir', role: 'Professor & HoD' },
      { name: 'Prof. A. Q. Dar', role: 'Professor · Chairman WRMC' },
      { name: 'Prof. Manzoor Ahmad Ahanger', role: 'Professor · Dean Faculty Welfare' },
      { name: 'Prof. J. A. Bhat', role: 'Professor · Dean Planning & Development' },
      { name: 'Prof. Bashir Ahmed Mir', role: 'Professor · Dean Academic Affairs' },
      { name: 'Prof. Kaiser Bukhari', role: 'Professor' },
      { name: 'Prof. M. Y. Shah', role: 'Professor' },
    ],
  },
  {
    id: 'chem',
    name: 'Chemical Engineering',
    shortCode: 'CHE',
    category: 'engineering',
    programmes: 'B.Tech · M.Tech · Ph.D.',
    summary: 'Process design, biochemical engineering, catalysis, and environmental sustainability.',
    established: '1963',
    headName: 'Dr. Mushtaq Ahmad Rather',
    headRole: 'HoD & Associate Professor',
    headEmail: 'hodchemical@nitsri.ac.in',
    facultyCount: 12,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=a&ItemID=ci&nDeptID=ea',
    highlights: ['Reaction engineering & mass transfer labs', 'Green processing and materials studies', 'Process industry & PSU placement pipeline'],
    focusAreas: ['Process Engineering', 'Environmental Tech', 'Catalysis'],
    facultyRoster: [
      { name: 'Dr. Mushtaq Ahmad Rather', role: 'HoD & Associate Professor' },
      { name: 'Prof. Mohammad Noor Salam Khan', role: 'Professor' },
      { name: 'Dr. F. Q. Mir', role: 'Associate Professor' },
      { name: 'Dr. Tanveer Rasool', role: 'Assistant Professor · Assoc. Dean Sports' },
      { name: 'Dr. Malik Parveez', role: 'Assistant Professor' },
      { name: 'Dr. Kurella Swamy', role: 'Assistant Professor' },
      { name: 'Dr. Fatima Jalid', role: 'Assistant Professor · Assoc. Dean Girls’ Hostel' },
    ],
  },
  {
    id: 'mme',
    name: 'Metallurgical & Materials',
    shortCode: 'MME',
    category: 'engineering',
    programmes: 'B.Tech · M.Tech · Ph.D.',
    summary: 'Alloy development, surface engineering, nanomaterials, and failure analysis.',
    established: '1963',
    headName: 'Dr. Srinibash Mishra',
    headRole: 'HoD & Assistant Professor',
    headEmail: 'hodmmed@nitsri.net',
    facultyCount: 12,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=a&ItemID=eg&nDeptID=ee',
    highlights: ['Closely integrated with Central Research Facility', 'Advanced corrosion & tribology testing', 'Materials for aerospace & cold climates'],
    focusAreas: ['Nanomaterials', 'Physical Metallurgy', 'Surface Engineering'],
    facultyRoster: [
      { name: 'Dr. Srinibash Mishra', role: 'HoD & Assistant Professor' },
      { name: 'Prof. Atikur Rahman', role: 'Professor · Registrar, NIT Srinagar' },
      { name: 'Dr. Yashwant Mehta', role: 'Associate Professor' },
      { name: 'Dr. Irfan Samad Wani', role: 'Assistant Professor · Assoc. Dean Research Proj.' },
      { name: 'Dr. Nitika Kundan', role: 'Assistant Professor' },
      { name: 'Dr. Prvan Kumar Katiyar', role: 'Assistant Professor' },
      { name: 'Dr. Anshul Gupta', role: 'Assistant Professor' },
    ],
  },
  {
    id: 'physics',
    name: 'Department of Physics',
    shortCode: 'PHY',
    category: 'sciences',
    programmes: 'M.Sc · Ph.D.',
    summary: 'Condensed matter physics, photonics, nanotechnology, and computational materials.',
    established: '1960',
    headName: 'Prof. Prince Ganai',
    headRole: 'Professor & HoD',
    headEmail: 'hodphysics@nitsri.ac.in',
    facultyCount: 8,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=a&ItemID=ei&nDeptID=q',
    highlights: ['Host department for NBL-2027 Int. Conference', 'Active DST & SERB research projects', 'Optical & solid-state instrumentation'],
    focusAreas: ['Condensed Matter', 'Nanotechnology', 'Applied Physics'],
    facultyRoster: [
      { name: 'Prof. Prince Ganai', role: 'Professor & HoD' },
      { name: 'Prof. Mohd. Ikram', role: 'Professor' },
      { name: 'Prof. Mohd. Ashraf Shah', role: 'Professor · PIC Int. Relations & MoUs' },
      { name: 'Prof. Seemin Rubab', role: 'Professor' },
      { name: 'Dr. Vijay Kumar', role: 'Assistant Professor' },
      { name: 'Dr. Mohd Zubair Ansari', role: 'Assistant Professor' },
      { name: 'Dr. Harkirat Singh', role: 'Assistant Professor · Assoc. Dean Research' },
    ],
  },
  {
    id: 'chemistry',
    name: 'Department of Chemistry',
    shortCode: 'CHM',
    category: 'sciences',
    programmes: 'M.Sc · Ph.D.',
    summary: 'Organic synthesis, electrochemistry, green chemistry, and analytical sciences.',
    established: '1960',
    headName: 'Prof. Javid Ahmad Banday',
    headRole: 'Professor & HoD',
    headEmail: 'hodchemistry@nitsri.ac.in',
    facultyCount: 9,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=a&ItemID=ek&nDeptID=s',
    highlights: ['High-impact interdisciplinary publications', 'Sustainable materials and water purification', 'Modern analytical instrumentation'],
    focusAreas: ['Organic Synthesis', 'Electrochemistry', 'Environmental Chemistry'],
    facultyRoster: [
      { name: 'Prof. Javid Ahmad Banday', role: 'Professor & HoD' },
      { name: 'Prof. Kowsar Majid', role: 'Professor · Dean R&C & Head iDream' },
      { name: 'Prof. S. A. Shah', role: 'Professor' },
      { name: 'Prof. Tabassum Ara', role: 'Professor' },
      { name: 'Prof. Hamida-Tun-Nisa Chisti', role: 'Professor · Chairman LIRC' },
      { name: 'Dr. Mohammad Aslam', role: 'Assistant Professor' },
      { name: 'Dr. Shrikant S. Maktedar', role: 'Assistant Professor · Assoc. Dean Boys’ Hostel' },
    ],
  },
  {
    id: 'maths',
    name: 'Department of Mathematics',
    shortCode: 'MTH',
    category: 'sciences',
    programmes: 'M.Sc · Ph.D.',
    summary: 'Applied analysis, numerical methods, optimization, and mathematical modeling.',
    established: '1960',
    headName: 'Dr. Mehraj Ahmad Lone',
    headRole: 'HoD & Assistant Professor',
    headEmail: 'hodmaths@nitsri.ac.in',
    facultyCount: 13,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=a&ItemID=eo&nDeptID=o',
    highlights: ['Supports all engineering programmes', 'Research in differential equations & statistics', 'Computational modeling workshops'],
    focusAreas: ['Numerical Analysis', 'Optimization', 'Pure & Applied Math'],
    facultyRoster: [
      { name: 'Dr. Mehraj Ahmad Lone', role: 'HoD & Assistant Professor' },
      { name: 'Prof. Abdul Liman', role: 'Professor' },
      { name: 'Prof. Neyaz Ahmad', role: 'Professor' },
      { name: 'Prof. Tanweer Jalal', role: 'Professor' },
      { name: 'Dr. Zamrooda Jabeen', role: 'Associate Professor' },
      { name: 'Dr. Rameez Raja', role: 'Assistant Professor · Assoc. Dean UG' },
      { name: 'Dr. Mushtaq Ahmad Bhat', role: 'Assistant Professor' },
    ],
  },
  {
    id: 'hssm',
    name: 'Humanities, Social Sciences & Management',
    shortCode: 'HSS&M',
    category: 'sciences',
    programmes: 'MBA · MTIEM · Ph.D.',
    summary: 'Management studies, innovation economics, communication, and regional policy.',
    established: '1960',
    headName: 'Dr. Zamrooda Jabeen',
    headRole: 'HoD',
    headEmail: 'hodhss@nitsri.ac.in',
    facultyCount: 9,
    officialUrl: 'https://nitsri.ac.in/Department/Deptindex.aspx?page=a&ItemID=em&nDeptID=eg',
    highlights: ['Delivers MBA and MTIEM leadership tracks', 'Entrepreneurship & engineering ethics courses', 'Socio-economic research in J&K'],
    focusAreas: ['Management & Strategy', 'Innovation Economics', 'Communication'],
    facultyRoster: [
      { name: 'Dr. Zamrooda Jabeen', role: 'Head of Department' },
      { name: 'Dr. Tahir Ahmad Wani', role: 'Assistant Professor' },
      { name: 'Dr. Nufazil Altaf', role: 'Assistant Professor · Assoc. Dean Corporate Rel.' },
      { name: 'Dr. Jaya Shrivastava', role: 'Assistant Professor' },
      { name: 'Dr. Sumaira Jan', role: 'Assistant Professor' },
      { name: 'Dr. Mohammad Rafiq Teli', role: 'Assistant Professor' },
      { name: 'Dr. Nasir F. Butt', role: 'Assistant Professor' },
    ],
  },
  {
    id: 'crf',
    name: 'Central Research Facility Centre',
    shortCode: 'CRFC',
    category: 'centres',
    programmes: 'Shared Research Infrastructure',
    summary: 'Centralized high-end analytical instrumentation serving internal scholars and external industry.',
    established: 'Central Unit',
    headName: 'Dr. Shahid Saleem',
    headRole: 'Chairman, CRFC',
    headEmail: 'shahid@nitsri.ac.in',
    officialUrl: 'https://nitsri.ac.in/Centre/Deptindex.aspx?page=a&ItemID=cacaa&nCentreID=q',
    highlights: ['Open-access slot booking for internal & external users', 'Cross-departmental materials testing', 'Supports national academic & PSU research'],
    focusAreas: ['Spectroscopy', 'Electron Microscopy', 'Thermal Analysis'],
  },
  {
    id: 'iiedc',
    name: 'IIEDC Incubation Centre',
    shortCode: 'IIEDC',
    category: 'centres',
    programmes: 'Innovation & Startup Incubation',
    summary: 'Innovation, Incubation & Entrepreneurship Development Centre fostering startups, prototyping, and IP.',
    established: 'Central Unit',
    headName: 'Prof. Babar Ahmad',
    headRole: 'Head, IIED Centre',
    headEmail: 'babar@nitsri.ac.in',
    officialUrl: 'https://nitsri.ac.in/Centre/Deptindex.aspx?page=a&ItemID=cacac&nCentreID=o',
    highlights: ['Seed mentorship for deep-tech founders', 'Annual hackathons & ideation bootcamps', 'Industry mentor network & patent guidance'],
    focusAreas: ['Startup Incubation', 'Prototyping', 'Intellectual Property'],
  },
  {
    id: 'wrm',
    name: 'Water Resources Management Centre',
    shortCode: 'WRMC',
    category: 'centres',
    programmes: 'M.Tech · Research Consultancy',
    summary: 'Dedicated research hub studying Himalayan hydrology, watersheds, and Dal Lake ecology.',
    established: 'Central Unit',
    headName: 'Prof. Abdul Qayoom Dar',
    headRole: 'Chairman, WRMC',
    headEmail: 'wrmc@nitsri.ac.in',
    officialUrl: 'https://nitsri.ac.in/Centre/Deptindex.aspx?page=a&ItemID=caass&nCentreID=m',
    highlights: ['High-altitude environmental & glaciology focus', 'State & national consultancy partnerships', 'Hydrological forecasting & water-quality labs'],
    focusAreas: ['Hydrology', 'Watershed Ecology', 'Climate Resilience'],
  },
  {
    id: 'csc',
    name: 'Computer Services Centre',
    shortCode: 'CSC',
    category: 'centres',
    programmes: 'Campus Digital Infrastructure',
    summary: 'Maintains campus-wide networking, data centre, web team, high-speed internet, and central computing labs.',
    established: 'Central Unit',
    headName: 'Prof. Najeeb-ud-Din / Dr. M. Ahsan Chishti',
    headRole: 'Head / PIC Digital Infrastructure',
    headEmail: 'cmcsc@nitsri.ac.in',
    officialUrl: 'https://nitsri.ac.in/Department/DisplayDeptPage.aspx?page=oasao&ItemID=ocmgo&nDeptID=ic',
    highlights: ['Data Center, Network Team & Web Team operations', 'Institutional Samarth ERP & web modernization', 'Centralized student computing suites'],
    focusAreas: ['Campus Networking', 'Data Center', 'Web Infrastructure'],
  },
  {
    id: 'idream',
    name: 'iDream Centre of Excellence',
    shortCode: 'iDream',
    category: 'centres',
    programmes: 'Technical Skill Development',
    summary: 'Bridges academic curricula with emerging industry engineering tools and hands-on certification.',
    established: 'Central Unit',
    headName: 'Prof. Kowsar Majid',
    headRole: 'Head, iDream Centre',
    headEmail: 'kowsar@nitsri.ac.in',
    highlights: ['Industry-aligned training modules', 'Hands-on workshops for UG & PG cohorts', 'Cross-disciplinary skill tracks'],
    focusAreas: ['Applied Skills', 'Industry Readiness', 'Workshops'],
  },
];

export const SPOTLIGHT_STORIES: SpotlightStory[] = [
  {
    id: 's1',
    kicker: 'Research & Consultancy',
    title: 'High-altitude engineering shaped by the Himalayas',
    deck: 'Across the Central Research Facility and Water Resources Centre, faculty and doctoral teams investigate cold-climate materials, seismic resilience, and watershed health.',
    figureLabel: 'Fig. 1 — Materials characterization suite supporting interdisciplinary sponsored projects.',
    image: IMAGES.research,
    imageAlt: 'Researchers inspecting optical instrumentation inside a university research laboratory',
    date: 'Research Spotlight',
    readTime: 'R&C Ecosystem',
    body: [
      'A revamped homepage for NIT Srinagar should immediately highlight what makes the institute academically distinctive rather than burying research beneath administrative menus.',
      'By pairing the Central Research Facility with flagship regional studies in hydrology, seismic engineering, and cold-weather materials, prospective Ph.D. scholars, funding agencies, and collaborators understand the institute’s strengths within seconds.',
    ],
  },
  {
    id: 's2',
    kicker: 'Innovation & Incubation',
    title: 'From studio prototype to regional venture at IIEDC',
    deck: 'Student teams collaborate with faculty mentors to turn coursework into working hardware, clean-tech systems, and patent-ready software products.',
    figureLabel: 'Fig. 2 — Collaborative prototyping workspace overlooking the foothills.',
    image: IMAGES.iiedc,
    imageAlt: 'Engineering students collaborating on robotics prototypes in a bright wood-paneled innovation hub',
    date: 'Campus Hub',
    readTime: 'IIEDC Centre',
    body: [
      'Surfacing IIEDC on the main page signals an entrepreneurial culture to incoming JEE aspirants, alumni investors, and industry partners alike.',
      'The proposed card links directly to incubation cohorts, mentorship calls, and student startup showcases without cluttering the primary navbar.',
    ],
  },
  {
    id: 's3',
    kicker: 'Career Outcomes',
    title: 'Consistent placement strength across tech and core sectors',
    deck: 'Managed by the Training & Placement Department, campus drives connect graduates with global software firms, core engineering leaders, and public sector enterprises.',
    figureLabel: 'Fig. 3 — Main seminar auditorium hosting pre-placement talks and institute convocations.',
    image: IMAGES.auditorium,
    imageAlt: 'Modern cedar-paneled university auditorium with navy tiered seating',
    date: 'Placements',
    readTime: '₹10.3–11 LPA UG Median',
    body: [
      'Prospective students and parents visit NIT websites looking for transparent placement outcomes. Giving Training & Placements a crisp visual anchor alongside verified median package context answers that need immediately.',
    ],
  },
];

export const QUICK_PORTALS = [
  { group: 'For Students', links: ['Academic Calendar', 'Fee Structure & Payment', 'Time Tables & Date Sheets', 'Hostel & Dining Info', 'Scholarships & Financial Aid', 'Anti-Ragging Undertaking'] },
  { group: 'For Faculty & Staff', links: ['eOffice Portal', 'Institute ERP Login', 'List of Holidays', 'Faculty Development (FDP)', 'Central Workshop & Guest House', 'Electrical & Estate Services'] },
  { group: 'External & Public', links: ['Active Tenders (CPPP)', 'Recruitment & Jobs', 'Training & Placements', 'Alumni Association', 'Right to Information (RTI)', 'Grievance Redressal'] },
] as const;

export const IA_BLUEPRINT_FEEDBACK = [
  {
    area: 'Top Navigation Bar',
    currentIssue: 'Classic nitsri.ac.in puts 7+ top-level items (Home, Administration, Departments & Centres, Academics, R&C, For Faculty & Staff, Resources) with very deep nested dropdowns and utility links mixed together.',
    revampSolution: 'Trim to 5 clean, single-line mega-menus (Institute · Academics · Research · Campus Life · Admissions) plus one Quick Access drawer button on the right. Utility links like eOffice, Holidays, Tenders, and RTI move into Quick Access & Footer.',
  },
  {
    area: 'Dropdown Menus',
    currentIssue: 'Long vertical single-column lists force users to hover carefully across 15+ department/committee links at once and break badly on laptops or touchscreens.',
    revampSolution: 'Use crisp 2-column horizontal mega-menus grouped by intent (e.g., Governance vs. Leadership, or Entry Pathways vs. Outcomes) with short 4–6 word descriptions and one featured anchor card.',
  },
  {
    area: 'Notices & Tenders',
    currentIssue: 'Important academic notices, tenders, jobs, and flashing banners compete for attention in stacked scrolling marquees.',
    revampSolution: 'Consolidate into one calm, tabbed Notices & Circulars Desk (All · Academic · Admissions · Tenders · Jobs) with live search and instant preview drawer — zero auto-scrolling ticker fatigue.',
  },
  {
    area: 'Main Page Storytelling',
    currentIssue: 'Institutional portals often prioritize internal staff forms above what external visitors (students, parents, researchers, recruiters) actually came for.',
    revampSolution: 'Lead with campus identity + 4 key facts, followed by the daily Notices Desk, interactive Departments Explorer, Research & Placements Spotlight, Director’s Note, Campus Life, and mandatory Footer disclosures.',
  },
] as const;

export type ProgrammeLevel = 'ug' | 'pg' | 'phd';

export interface ProgrammeTrackRow {
  name: string;
  degree: string;
  duration: string;
  entryExam: string;
  departmentCode?: string;
}

export interface ProgrammePageData {
  id: ProgrammeLevel;
  navLabel: string;
  kicker: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  figureCaption: string;
  keyFacts: { value: string; label: string; note: string }[];
  tracksHeading: string;
  tracksSubheading: string;
  tracks: ProgrammeTrackRow[];
  processHeading: string;
  processSteps: { step: string; title: string; description: string }[];
  essentialsHeading: string;
  essentials: { title: string; description: string; actionLabel: string; actionTarget: 'admissions' | 'academic' | 'jobs' | 'quick' | 'departments' }[];
  spotlightHeading: string;
  spotlightItems: { title: string; detail: string }[];
  recommendedNote: string;
}

export const PROGRAMME_PAGES: Record<ProgrammeLevel, ProgrammePageData> = {
  ug: {
    id: 'ug',
    navLabel: 'Undergraduate',
    kicker: 'Academics · Programmes',
    title: 'Undergraduate (B.Tech)',
    lead: 'Four-year, full-time Bachelor of Technology programmes building rigorous engineering fundamentals across eight core disciplines, laboratory depth, and industry-ready problem solving.',
    image: IMAGES.hero,
    imageAlt: 'NIT Srinagar campus on Dal Lake beneath the Zabarwan mountains',
    figureCaption: 'Hazratbal campus — residential setting for all undergraduate B.Tech cohorts.',
    keyFacts: [
      { value: '8', label: 'B.Tech Disciplines', note: '4-year (8 semester) degree' },
      { value: 'JEE Main', label: 'Primary Entrance', note: 'Via JoSAA, CSAB & DASA' },
      { value: '₹10.3–11 LPA', label: 'Median UG Package', note: 'Top offers exceeding ₹35 LPA' },
      { value: 'HS / OS', label: 'Seat Quotas', note: 'J&K Home State & Other State' },
    ],
    tracksHeading: 'Programmes offered',
    tracksSubheading: 'Every B.Tech programme combines foundational sciences in the first year with departmental laboratories, electives, and a capstone project.',
    tracks: [
      { name: 'Computer Science & Engineering', degree: 'B.Tech', duration: '4 Years', entryExam: 'JEE Main · JoSAA / CSAB', departmentCode: 'CSE' },
      { name: 'Information Technology', degree: 'B.Tech', duration: '4 Years', entryExam: 'JEE Main · JoSAA / CSAB', departmentCode: 'IT' },
      { name: 'Electronics & Communication Engineering', degree: 'B.Tech', duration: '4 Years', entryExam: 'JEE Main · JoSAA / CSAB', departmentCode: 'ECE' },
      { name: 'Electrical Engineering', degree: 'B.Tech', duration: '4 Years', entryExam: 'JEE Main · JoSAA / CSAB', departmentCode: 'EE' },
      { name: 'Mechanical Engineering', degree: 'B.Tech', duration: '4 Years', entryExam: 'JEE Main · JoSAA / CSAB', departmentCode: 'ME' },
      { name: 'Civil Engineering', degree: 'B.Tech', duration: '4 Years', entryExam: 'JEE Main · JoSAA / CSAB', departmentCode: 'CE' },
      { name: 'Chemical Engineering', degree: 'B.Tech', duration: '4 Years', entryExam: 'JEE Main · JoSAA / CSAB', departmentCode: 'CHE' },
      { name: 'Metallurgical & Materials Engineering', degree: 'B.Tech', duration: '4 Years', entryExam: 'JEE Main · JoSAA / CSAB', departmentCode: 'MME' },
    ],
    processHeading: 'Admission pathway',
    processSteps: [
      { step: '01', title: 'Qualify JEE Main', description: 'Appear in JEE Main Paper 1 (or meet DASA criteria for international / NRI applicants).' },
      { step: '02', title: 'Register with JoSAA / CSAB', description: 'Lock branch preferences under Home State (J&K), Other State, and applicable reservation categories.' },
      { step: '03', title: 'Seat Allotment & Verification', description: 'Complete online document verification, seat acceptance fee payment, and provisional admission slip.' },
      { step: '04', title: 'Physical Reporting & Registration', description: 'Report to Hazratbal campus for final verification, hostel allotment, and Spring/Autumn course registration.' },
    ],
    essentialsHeading: 'Essential student links to place on this page',
    essentials: [
      { title: 'UG Ordinances & Syllabus', description: 'Credit structure, grading rules, branch change norms, and department-wise course handbooks.', actionLabel: 'Open Academic Notices', actionTarget: 'academic' },
      { title: 'Fee Structure & Remittance', description: 'Semester tuition, hostel/mess charges, and official fee waiver eligibility guidelines.', actionLabel: 'View Admission Circulars', actionTarget: 'admissions' },
      { title: 'Academic Calendar & Time Table', description: 'Registration windows, mid-term and end-term examination dates, and holiday schedule.', actionLabel: 'Check Calendar Notices', actionTarget: 'academic' },
      { title: 'Scholarships & Financial Aid', description: 'Central Sector, NSP, state schemes, and institute tuition remission for eligible students.', actionLabel: 'Open Quick Access', actionTarget: 'quick' },
    ],
    spotlightHeading: 'What students & parents look for',
    spotlightItems: [
      { title: 'Campus Life & Hostels', detail: 'Include residential hall details, dining, medical unit, library hours, and Students’ Gymkhana clubs.' },
      { title: 'Placements & Internships', detail: 'Link directly to the Training & Placement brochure, branch-wise median figures, and recruiter list.' },
      { title: 'Anti-Ragging & Support', detail: 'Surface mandatory undertaking links, student counselling, and first-year mentoring contacts.' },
    ],
    recommendedNote: 'Keep the UG page concise and scannable: prospective JEE Main students and parents visit mostly for seat pathways, branch list, fees, hostel info, and placements.',
  },
  pg: {
    id: 'pg',
    navLabel: 'Postgraduate',
    kicker: 'Academics · Programmes',
    title: 'Postgraduate (M.Tech, M.Sc, MBA & MTIEM)',
    lead: 'Specialized two-year master’s programmes uniting advanced theoretical coursework, laboratory instrumentation, and research or industry-driven dissertations.',
    image: IMAGES.auditorium,
    imageAlt: 'Cedar-paneled seminar auditorium at NIT Srinagar',
    figureCaption: 'Main auditorium hosting postgraduate colloquia, thesis seminars, and recruiter briefings.',
    keyFacts: [
      { value: '4', label: 'Degree Streams', note: 'M.Tech, M.Sc, MBA & MTIEM' },
      { value: '2 Years', label: 'Standard Duration', note: '4 semesters with major thesis' },
      { value: '₹8.75–9.5 LPA', label: 'Median PG Package', note: 'Core, analytics & R&D roles' },
      { value: 'GATE / JAM / CAT', label: 'National Exams', note: 'CCMT, CCMN & institute rounds' },
    ],
    tracksHeading: 'Master’s degree streams',
    tracksSubheading: 'Group PG offerings clearly by degree type rather than mixing them into a single undifferentiated table.',
    tracks: [
      { name: 'M.Tech — Computer Science, IT & Communication Systems', degree: 'M.Tech', duration: '2 Years', entryExam: 'GATE · CCMT', departmentCode: 'CSE' },
      { name: 'M.Tech — Power Systems, Control & Microelectronics', degree: 'M.Tech', duration: '2 Years', entryExam: 'GATE · CCMT', departmentCode: 'EE' },
      { name: 'M.Tech — Structural, Geotechnical, Transportation & WRM', degree: 'M.Tech', duration: '2 Years', entryExam: 'GATE · CCMT', departmentCode: 'CE' },
      { name: 'M.Tech — Thermal, Design, Chemical & Materials', degree: 'M.Tech', duration: '2 Years', entryExam: 'GATE · CCMT', departmentCode: 'ME' },
      { name: 'M.Sc — Physics, Chemistry & Mathematics', degree: 'M.Sc', duration: '2 Years', entryExam: 'IIT-JAM · CCMN', departmentCode: 'PHY' },
      { name: 'MBA — Management Studies (HSS&M)', degree: 'MBA', duration: '2 Years', entryExam: 'CAT / MAT + GD & PI', departmentCode: 'HSS&M' },
      { name: 'MTIEM — Tech Innovation, Entrepreneurship & Management', degree: 'MTIEM', duration: '2 Years', entryExam: 'National Test / Interview', departmentCode: 'HSS&M' },
    ],
    processHeading: 'Admission channels by degree',
    processSteps: [
      { step: '01', title: 'M.Tech via GATE & CCMT', description: 'Centralized counselling based on valid GATE score, with sponsored / self-financed seats announced via institute notice.' },
      { step: '02', title: 'M.Sc via IIT-JAM & CCMN', description: 'Centralized admission across Physics, Chemistry, and Mathematics for B.Sc graduates meeting eligibility cutoffs.' },
      { step: '03', title: 'MBA & MTIEM Selection', description: 'Shortlisting via CAT / MAT scores followed by on-campus or online Group Discussion and Personal Interview.' },
      { step: '04', title: 'Institute Verification & Reporting', description: 'Submission of qualifying degree proofs, category certificates, and semester course registration.' },
    ],
    essentialsHeading: 'Essential postgraduate resources',
    essentials: [
      { title: 'PG Ordinances & Curriculum', description: 'Coursework credits, seminar milestones, dissertation evaluation rules, and specialization handbooks.', actionLabel: 'Open Academic Notices', actionTarget: 'academic' },
      { title: 'Assistantships & Stipends', description: 'MoE / GATE monthly assistantship eligibility, attendance norms, and teaching assistant duties.', actionLabel: 'View Admission Circulars', actionTarget: 'admissions' },
      { title: 'Central Research Facility Access', description: 'Analytical instrumentation available to M.Tech and M.Sc thesis scholars for experimental work.', actionLabel: 'Explore Centres', actionTarget: 'departments' },
      { title: 'Fee Structure & Hostel Info', description: 'Separate fee matrix for regular, sponsored, and self-financed PG cohorts plus hostel guidelines.', actionLabel: 'Open Quick Access', actionTarget: 'quick' },
    ],
    spotlightHeading: 'Key differentiators to highlight',
    spotlightItems: [
      { title: 'Specialization Matrix', detail: 'List exact seat intake, qualifying GATE paper codes, and faculty labs for each M.Tech specialization.' },
      { title: 'Sponsored & Part-Time Track', detail: 'Briefly clarify eligibility for industry or government-sponsored engineers pursuing M.Tech.' },
      { title: 'Thesis & Career Outcomes', detail: 'Pair placement stats with typical R&D pathways (PSUs, corporate labs, and doctoral progression).' },
    ],
    recommendedNote: 'On a PG page, clarity around which entrance channel matches which degree (CCMT vs. CCMN vs. CAT/MAT) prevents most admission helpline queries.',
  },
  phd: {
    id: 'phd',
    navLabel: 'Doctoral',
    kicker: 'Academics · Programmes',
    title: 'Doctoral (Ph.D.)',
    lead: 'Intensive doctoral scholarship across twelve academic departments and interdisciplinary research centres, uniting independent inquiry, high-impact publishing, and national infrastructure projects.',
    image: IMAGES.research,
    imageAlt: 'Graduate researchers working with precision instruments inside the Central Research Facility',
    figureCaption: 'Shared characterization instruments supporting doctoral research across engineering and sciences.',
    keyFacts: [
      { value: '12+', label: 'Participating Units', note: 'Departments & WRM / CRF' },
      { value: '3 Modes', label: 'Scholar Categories', note: 'Full-time, Sponsored & Part-time' },
      { value: '2× / Year', label: 'Admission Cycles', note: 'Autumn & Spring calls' },
      { value: 'MoE / JRF', label: 'Fellowships', note: 'Subject to institute & grant norms' },
    ],
    tracksHeading: 'Research categories & participating areas',
    tracksSubheading: 'Prospective doctoral applicants need immediate clarity on registration modes and active research domains before checking individual faculty profiles.',
    tracks: [
      { name: 'Full-Time Institute Scholar', degree: 'Ph.D.', duration: '3–5 Years', entryExam: 'GATE / NET / Institute Test + Interview' },
      { name: 'Sponsored / Project Fellow (JRF / SRF)', degree: 'Ph.D.', duration: '3–5 Years', entryExam: 'Project Grant Selection + Interview' },
      { name: 'Part-Time / External Working Professional', degree: 'Ph.D.', duration: '4–6 Years', entryExam: 'NOC + Written Test + Interview' },
      { name: 'Engineering Research Domains', degree: 'Ph.D.', duration: 'Full / Part-Time', entryExam: 'CSE · IT · ECE · EE · ME · CE · CHE · MME', departmentCode: 'CRF' },
      { name: 'Applied Sciences & HSS&M', degree: 'Ph.D.', duration: 'Full / Part-Time', entryExam: 'Physics · Chemistry · Math · Management', departmentCode: 'HSS&M' },
      { name: 'Interdisciplinary Himalayan & Water Studies', degree: 'Ph.D.', duration: 'Full / Part-Time', entryExam: 'WRM Centre · Sustainability · Climate', departmentCode: 'WRM' },
    ],
    processHeading: 'Doctoral lifecycle (from admission to viva)',
    processSteps: [
      { step: '01', title: 'Application & Shortlisting', description: 'Submit research statement and qualifying exam credentials (GATE / UGC-NET / CSIR-NET / JRF) against the active cycle notice.' },
      { step: '02', title: 'Written Test, Interview & Coursework', description: 'Selection by departmental panel, followed by mandatory Ph.D. coursework and Supervisor / RPC allocation.' },
      { step: '03', title: 'Comprehensive Exam & Progress Reviews', description: 'Pass candidacy evaluation and present bi-annual progress seminars toward peer-reviewed publications and patents.' },
      { step: '04', title: 'Synopsis, Thesis & Open Viva', description: 'Pre-submission seminar, external thesis evaluation by examiners, and public viva voce defense.' },
    ],
    essentialsHeading: 'Essential doctoral downloads & links',
    essentials: [
      { title: 'Active Ph.D. & JRF Calls', description: 'Live admission brochures, shortlist PDFs, and walk-in interview notices for sponsored projects.', actionLabel: 'View Live Job / JRF Calls', actionTarget: 'jobs' },
      { title: 'Ph.D. Ordinances & Rulebook', description: 'Credit requirements, publication criteria, leave rules, residency norms, and maximum duration.', actionLabel: 'View Admission Circulars', actionTarget: 'admissions' },
      { title: 'Central Research Facility (CRF)', description: 'Instrument catalogue (spectroscopy, microscopy, thermal analysis) and scholar slot booking.', actionLabel: 'Explore Research Centres', actionTarget: 'departments' },
      { title: 'Thesis Templates & Forms', description: 'LaTeX / Word formatting guides, synopsis checklists, no-dues, and conference travel grant forms.', actionLabel: 'Open Quick Access', actionTarget: 'quick' },
    ],
    spotlightHeading: 'What sets a strong Ph.D. page apart',
    spotlightItems: [
      { title: 'Faculty & Research Areas', detail: 'Link directly to searchable faculty profiles showing open doctoral slots and recent publications.' },
      { title: 'Fellowship & Funding Clarity', detail: 'Summarize institute assistantships, PMRF/INSPIRE eligibility, contingency grants, and patent support.' },
      { title: 'Scholar Showcase', detail: 'Feature recently awarded theses, high-impact papers, and IIEDC research-to-startup translations.' },
    ],
    recommendedNote: 'Unlike UG students, Ph.D. applicants care most about supervisor research areas, open funded calls, ordinances, instrumentation access, and thesis timelines.',
  },
};

export const SECTION_ORDER_GUIDE = [
  { order: '01', name: 'Hero & 4-Metric Fact Strip', purpose: 'Instant institutional identity (Hazratbal, Dal Lake, Est. 1960), one primary CTA (Explore Admissions), and trust proof (NIRF #73, Median Package).' },
  { order: '02', name: 'Notices & Circulars Desk + Stakeholder Shortcuts', purpose: 'Solves 70% of daily returning traffic (students, faculty, bidders) with searchable, tabbed announcements and upcoming calendar dates.' },
  { order: '03', name: 'Departments & Centres Explorer', purpose: 'Replaces giant nested dropdown hunting with one clean filterable catalog (8 Engineering · 4 Sciences & HSS · 5 Centres) and detail drawers.' },
  { order: '04', name: 'Research, Innovation & Placements Spotlight', purpose: 'Asymmetric 3-tier editorial band showcasing CRF, IIEDC startups, and Training & Placement outcomes.' },
  { order: '05', name: 'Director’s Perspective & Institute Heritage', purpose: 'Humanizes leadership and anchors the REC Srinagar (1960) to INI (2007) legacy with calm editorial restraint.' },
  { order: '06', name: 'Campus Life & Compliant Institutional Footer', purpose: 'Highlights Library, Gymkhana, Clubs & Hostels, then cleanly houses every mandatory Indian public-institute disclosure (RTI, ICC, Anti-Ragging, NIRF, Tenders).' },
] as const;
