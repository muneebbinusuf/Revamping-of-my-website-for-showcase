import { useMemo, useState } from 'react';
import {
  ArrowRight,
  GitFork,
  LayoutGrid,
  Printer,
  Search,
  X,
} from 'lucide-react';
import type { PageId } from '../data/pageCatalog';

interface SubRole {
  role: string;
  name: string;
}

interface HierarchyGroup {
  role: string;
  name: string;
  children?: SubRole[];
}

interface HodEntry {
  role: string;
  name: string;
  deptId: string;
}

type CategoryKey = 'all' | 'dean' | 'hod' | 'pic' | 'oth';

const DEANS_DATA: HierarchyGroup[] = [
  {
    role: 'Dean Academic Affairs',
    name: 'Prof. Bashir Ahmad Mir',
    children: [
      { role: 'Undergraduates', name: 'Dr. Rameez Raja' },
      { role: 'Postgraduates', name: 'Dr. Munir Ahmad Nayak' },
      { role: 'Examinations, Results and Degrees', name: 'Dr. Asadur Rahman' },
      { role: 'Teaching and Learning Support', name: 'Dr. Brajesh Kumar' },
    ],
  },
  {
    role: 'Dean Student Welfare',
    name: 'Prof. Mohammad Abid Bazaz',
    children: [
      { role: "Boys' Hostel", name: 'Dr. Maktedar Shrikant Shivaji' },
      { role: "Girls' Hostel", name: 'Dr. Fatima Jalid' },
      { role: "Students' Mess Boys & Girls", name: 'Dr. Shashikant Kumar' },
      { role: 'Sports', name: 'Dr. Tanveer Rasool Dar' },
      { role: "Students' Activities", name: 'Dr. Dinesh Kumar R' },
    ],
  },
  {
    role: 'Dean Planning and Development',
    name: 'Prof. Javeed Ahmad Bhat',
    children: [
      { role: 'Civil Works', name: 'Dr. Fayaz Ahmad Sofi' },
      { role: 'Electrical & Mechanical Works', name: 'Dr. Ikhlaq Hussain' },
      { role: 'Civil Maintenance & Minor Works', name: 'Dr. Parameshwar' },
      { role: 'Electrical & Mechanical Maintenance & Minor Works', name: 'Dr. Hareesh Myneni' },
      { role: 'Estate & Horticulture', name: 'Dr. Vivek' },
      { role: 'Water, Wastewater & Solid Waste Management', name: 'Dr. Khalid Muzamil Gani' },
    ],
  },
  {
    role: 'Dean Research & Consultancy',
    name: 'Prof. Kowsar Majid',
    children: [
      { role: 'Research', name: 'Dr. Harkirat Singh' },
      { role: 'Research Projects', name: 'Dr. Irfan Samad Wani' },
      { role: 'Consultancy Projects', name: 'Dr. Neeraj Gupta' },
    ],
  },
  {
    role: 'Dean Alumni & Corporate Relations',
    name: 'Prof. Adnan Qayoum',
    children: [
      { role: 'Alumni', name: 'Dr. Majid Hussain' },
      { role: 'Corporate Relations', name: 'Dr. Nufazil Altaf' },
    ],
  },
  {
    role: 'Dean Faculty Welfare',
    name: 'Prof. Manzoor Ahmad Ahanger',
  },
];

const HODS_DATA: HodEntry[] = [
  { role: 'HoD – Electrical Engineering', name: 'Prof. Shamim Ahmad Lone', deptId: 'ee' },
  { role: 'HoD – Chemistry', name: 'Prof. Javid Ahmad Banday', deptId: 'chemistry' },
  { role: 'HoD – Chemical Engineering', name: 'Dr. Mushtaq Ahmad Rather', deptId: 'chem' },
  { role: 'HoD – Information Technology', name: 'Dr. Shabir Ahmad Sofi', deptId: 'it' },
  { role: 'HoD – Metallurgical & Materials Engineering', name: 'Dr. Srinibash Mishra', deptId: 'mme' },
  { role: 'HoD – Mathematics', name: 'Dr. Mehraj Ahmad Lone', deptId: 'maths' },
  { role: 'HoD – HSS&M', name: 'Dr. Zamrooda Jabeen', deptId: 'hssm' },
  { role: 'HoD – Civil Engineering', name: 'Prof. Muhammad Shafi Mir', deptId: 'civil' },
  { role: 'HoD – Physics', name: 'Prof. Prince Ganaie', deptId: 'physics' },
  { role: 'HoD – Mechanical Engineering', name: 'Dr. Mohammad Haneif', deptId: 'me' },
  { role: 'HoD – Electronics & Communication Engineering', name: 'Dr. G. R. Begh', deptId: 'ece' },
  { role: 'HoD – Computer Science & Engineering', name: 'Dr. Shaima Qureshi', deptId: 'cse' },
];

const PICS_DATA: HierarchyGroup[] = [
  {
    role: 'PIC (Health & Wellness)',
    name: 'Dr. Gausia Qazi',
    children: [
      { role: 'Medical Unit', name: 'Dr. Janani L' },
      { role: 'Wellness Programme for Faculty', name: 'Dr. Azhar Jameel' },
      { role: 'Wellness Programme for Male Students', name: 'Dr. Manoj Kumar' },
      { role: 'Wellness Programme for Female Students', name: 'Dr. Asma Iqbal' },
      { role: 'Wellness Programme for Staff', name: 'Mr. Showkat Ahmad Wani' },
    ],
  },
  {
    role: 'PIC (Skill Development & Outreach)',
    name: 'Prof. Ghulam Ashraf-ul-Harmain',
    children: [
      { role: 'Skill Development', name: 'Dr. Malik Parveez' },
      { role: 'Social Outreach', name: 'Dr. Farhad Ilahi Bakhsh' },
      { role: 'School Outreach', name: 'Dr. Ravi Kumar' },
    ],
  },
  {
    role: 'PIC (International Relations & MoUs)',
    name: 'Prof. Mohd. Ashraf Shah',
    children: [
      { role: 'International Relations', name: 'Dr. Sheikh Aamir Ahsan' },
      { role: 'MoUs', name: 'Dr. Aravi Muzaffar' },
    ],
  },
  {
    role: 'PIC (Learning Resource Centre)',
    name: 'Prof. Hamida Tun Nisa Chisti',
    children: [
      { role: 'Library', name: 'Dr. Jitendra Gurjar' },
      { role: 'Other Learning Resources', name: 'Dr. Burhan Khurshid' },
    ],
  },
  {
    role: 'PIC (Administrative Affairs)',
    name: 'Dr. Sheikh Shahid Saleem',
    children: [
      { role: 'Procurement', name: 'Dr. Vijay Kumar' },
      { role: 'Central Stores & Inventory Control', name: 'Dr. Sandeep Rathee' },
      { role: 'Staff Training & Welfare', name: 'Dr. Tahir Ahmad Wani' },
      { role: 'Staff Human Resource Development', name: 'Dr. Harveer Singh Pali' },
    ],
  },
  {
    role: 'PIC (Digital Infrastructure)',
    name: 'Dr. Mohammad Ahsan Chisti',
  },
  {
    role: 'PIC (Career Development Services)',
    name: 'Dr. Farida Khurshid',
    children: [
      { role: 'Internships – I', name: 'Dr. Arooj Nisar' },
      { role: 'Internships – II', name: 'Dr. Kartik Dasari' },
      { role: 'Placements – I', name: 'Dr. Mohd Rafiq Teli' },
      { role: 'Placements – II', name: 'Dr. Amandeep Singh Rehal' },
      { role: 'Placements – III', name: 'Dr. B. Krishna Srihari' },
    ],
  },
];

const OTHER_DATA: SubRole[] = [
  { role: 'Part-time Chief Vigilance Officer (CVO)', name: 'Prof. Ghulam Ashraf-ul-Harmain' },
  { role: 'Incharge Guest House', name: 'Dr. Omkar Singh' },
];

const TOTAL_DEANS = DEANS_DATA.reduce((sum, g) => sum + 1 + (g.children?.length ?? 0), 0);
const TOTAL_PICS = PICS_DATA.reduce((sum, g) => sum + 1 + (g.children?.length ?? 0), 0);

interface OrgHierarchyChartProps {
  onNavigatePage: (pageId: PageId, param?: string) => void;
}

function matchesQuery(q: string, ...fields: string[]): boolean {
  if (!q) return true;
  return fields.some((f) => f.toLowerCase().includes(q));
}

export function OrgHierarchyChart({ onNavigatePage }: OrgHierarchyChartProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryKey>('all');
  const [viewMode, setViewMode] = useState<'tree' | 'grid'>('tree');

  const q = query.trim().toLowerCase();

  const filteredDeans = useMemo(() => {
    return DEANS_DATA.map((group) => {
      const parentMatch = matchesQuery(q, group.role, group.name);
      const matchingKids = (group.children ?? []).filter((c) => matchesQuery(q, c.role, c.name));
      if (!q || parentMatch) return { ...group, children: group.children };
      if (matchingKids.length > 0) return { ...group, children: matchingKids };
      return null;
    }).filter(Boolean) as HierarchyGroup[];
  }, [q]);

  const filteredHods = useMemo(() => {
    return HODS_DATA.filter((h) => matchesQuery(q, h.role, h.name));
  }, [q]);

  const filteredPics = useMemo(() => {
    return PICS_DATA.map((group) => {
      const parentMatch = matchesQuery(q, group.role, group.name);
      const matchingKids = (group.children ?? []).filter((c) => matchesQuery(q, c.role, c.name));
      if (!q || parentMatch) return { ...group, children: group.children };
      if (matchingKids.length > 0) return { ...group, children: matchingKids };
      return null;
    }).filter(Boolean) as HierarchyGroup[];
  }, [q]);

  const filteredOther = useMemo(() => {
    return OTHER_DATA.filter((o) => matchesQuery(q, o.role, o.name));
  }, [q]);

  const showDeans = (category === 'all' || category === 'dean') && filteredDeans.length > 0;
  const showHods = (category === 'all' || category === 'hod') && filteredHods.length > 0;
  const showPics = (category === 'all' || category === 'pic') && filteredPics.length > 0;
  const showOther = (category === 'all' || category === 'oth') && filteredOther.length > 0;

  const visibleCount =
    (showDeans ? filteredDeans.reduce((s, g) => s + 1 + (g.children?.length ?? 0), 0) : 0) +
    (showHods ? filteredHods.length : 0) +
    (showPics ? filteredPics.reduce((s, g) => s + 1 + (g.children?.length ?? 0), 0) : 0) +
    (showOther ? filteredOther.length : 0);

  function jumpTo(id: string) {
    setCategory('all');
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  }

  return (
    <div
      id="org-chart-root"
      className="org-print-scope rounded-2xl bg-[var(--card)] border border-[#A12A2E]/24 dark:border-[#F2C46D]/22 border-t-[3px] border-t-[#A12A2E] p-4 sm:p-6 shadow-[0_8px_28px_-18px_rgba(161,42,46,0.22)] space-y-5"
    >
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[var(--rule)] pb-4 org-no-print">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--link)]">
            Administrative Hierarchy · Office of the Director
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink)] mt-0.5 leading-tight">
            NIT Srinagar Organisation Chart
          </h2>
          <p className="text-xs sm:text-sm text-[var(--mute)] mt-1">
            Deans &amp; Associate Deans, 12 Heads of Departments, Professors-in-Charge &amp; Coordinators, CVO, and Guest House Incharge.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* View Toggle */}
          <div
            role="group"
            aria-label="Chart layout view"
            className="inline-flex rounded-lg border border-[var(--rule)] bg-[var(--bg)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode('tree')}
              aria-pressed={viewMode === 'tree'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'tree'
                  ? 'bg-[var(--navy)] text-white'
                  : 'text-[var(--ink)] hover:bg-[var(--tint)]'
              }`}
            >
              <GitFork className="w-3.5 h-3.5" />
              <span>Tree View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[var(--navy)] text-white'
                  : 'text-[var(--ink)] hover:bg-[var(--tint)]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#A12A2E]/35 dark:border-[#F2C46D]/35 bg-[var(--tint)] text-[var(--link)] hover:bg-[var(--navy)] hover:text-white transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print A4 Chart</span>
          </button>
        </div>
      </div>

      {/* Print-only Heading */}
      <div className="hidden print:block text-center pb-2">
        <h2 className="text-xl font-bold text-[#741E21]">
          NIT Srinagar – Administrative Hierarchy
        </h2>
        <p className="text-xs text-[#5E5254]">
          Organisation chart from the Office of the Director
        </p>
      </div>

      {/* Search + Category Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 org-no-print">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter hierarchy by group">
          {(
            [
              { key: 'all', label: `All (${TOTAL_DEANS + HODS_DATA.length + TOTAL_PICS + OTHER_DATA.length})` },
              { key: 'dean', label: `Deans (${TOTAL_DEANS})`, dot: 'bg-[#A12A2E]' },
              { key: 'hod', label: `HoDs (${HODS_DATA.length})`, dot: 'bg-[#C98A1B]' },
              { key: 'pic', label: `PICs (${TOTAL_PICS})`, dot: 'bg-[#1A7656]' },
              { key: 'oth', label: `Vigilance (${OTHER_DATA.length})`, dot: 'bg-[#6E3E9B]' },
            ] as { key: CategoryKey; label: string; dot?: string }[]
          ).map((item) => {
            const active = category === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setCategory(item.key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--navy)] text-white'
                    : 'bg-[var(--bg)] text-[var(--ink)] border border-[var(--rule)] hover:border-[var(--link)]'
                }`}
              >
                {item.dot && (
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full ${active ? 'bg-[#F2C46D]' : item.dot}`}
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-[var(--mute)] absolute left-3 top-1/2 -translate-y-1/2" />
          <label htmlFor="org-chart-search" className="sr-only">
            Search officer name or designation
          </label>
          <input
            id="org-chart-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, role, or department..."
            className="w-full pl-8 pr-8 py-1.5 rounded-lg border border-[var(--rule)] bg-[var(--bg)] text-xs sm:text-sm text-[var(--ink)] placeholder:text-[var(--mute)] focus:outline-none focus:border-[var(--link)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--mute)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Screen-reader live match count */}
      <p className="sr-only" aria-live="polite">
        Showing {visibleCount} positions
      </p>

      {/* Scrollable Hierarchy Canvas */}
      <div className={viewMode === 'tree' ? 'overflow-x-auto pb-3 org-scroll' : ''}>
        <div className={viewMode === 'tree' ? 'min-w-max mx-auto w-max org-chart-canvas' : 'space-y-6'}>
          {/* Apex Director Node + Branch Pillars */}
          {!q && category === 'all' && (
            <div className="flex flex-col items-center">
              <div className="rounded-xl bg-gradient-to-br from-[#741E21] to-[#A12A2E] text-white border border-[#F2C46D]/45 px-7 py-4 text-center shadow-md w-[270px] sm:w-[290px]">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2C46D]">
                  Executive Head
                </p>
                <p className="text-lg font-bold leading-tight mt-0.5">Director</p>
                <p className="text-xs text-white/85 mt-1">
                  National Institute of Technology Srinagar
                </p>
              </div>

              {viewMode === 'tree' ? (
                <div className="org-tree">
                  <ul>
                    <li>
                      <button
                        type="button"
                        onClick={() => jumpTo('org-deans')}
                        className="org-pillar border-t-[4px] border-t-[#A12A2E] dark:border-t-[#E57373] cursor-pointer"
                      >
                        <b className="text-xs font-bold text-[var(--ink)]">Deans</b>
                        <span className="text-[11px] text-[var(--mute)] mt-0.5">{TOTAL_DEANS} positions</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => jumpTo('org-hods')}
                        className="org-pillar border-t-[4px] border-t-[#C98A1B] dark:border-t-[#F2C46D] cursor-pointer"
                      >
                        <b className="text-xs font-bold text-[var(--ink)]">Heads of Departments</b>
                        <span className="text-[11px] text-[var(--mute)] mt-0.5">{HODS_DATA.length} positions</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => jumpTo('org-pics')}
                        className="org-pillar border-t-[4px] border-t-[#1A7656] dark:border-t-[#45C496] cursor-pointer"
                      >
                        <b className="text-xs font-bold text-[var(--ink)]">Professors-in-Charge</b>
                        <span className="text-[11px] text-[var(--mute)] mt-0.5">{TOTAL_PICS} positions</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => jumpTo('org-vigilance')}
                        className="org-pillar border-t-[4px] border-t-[#6E3E9B] dark:border-t-[#C29AE8] cursor-pointer"
                      >
                        <b className="text-xs font-bold text-[var(--ink)]">Vigilance &amp; Incharges</b>
                        <span className="text-[11px] text-[var(--mute)] mt-0.5">{OTHER_DATA.length} positions</span>
                      </button>
                    </li>
                  </ul>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full mt-4">
                  {[
                    { id: 'org-deans', label: 'Deans', count: TOTAL_DEANS, border: 'border-t-[#A12A2E]' },
                    { id: 'org-hods', label: 'Heads of Departments', count: HODS_DATA.length, border: 'border-t-[#C98A1B]' },
                    { id: 'org-pics', label: 'Professors-in-Charge', count: TOTAL_PICS, border: 'border-t-[#1A7656]' },
                    { id: 'org-vigilance', label: 'Vigilance & Incharges', count: OTHER_DATA.length, border: 'border-t-[#6E3E9B]' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => jumpTo(p.id)}
                      className={`rounded-lg bg-[var(--bg)] border border-[var(--rule)] border-t-[4px] ${p.border} px-3.5 py-2.5 text-center hover:border-[var(--link)] transition-colors cursor-pointer`}
                    >
                      <p className="text-xs font-bold text-[var(--ink)]">{p.label}</p>
                      <p className="text-[11px] text-[var(--mute)] mt-0.5">{p.count} positions</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {visibleCount === 0 && (
            <div className="text-center py-10 px-4 rounded-xl bg-[var(--bg)] border border-[var(--rule)]">
              <p className="text-sm font-semibold text-[var(--ink)]">
                No matching officer or designation found for &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
                className="mt-2.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[var(--navy)] text-white cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          )}

          {/* 1. DEANS & ASSOCIATE DEANS */}
          {showDeans && (
            <section
              id="org-deans"
              className="org-section scroll-mt-24 mt-6 rounded-2xl border border-[#A12A2E]/25 dark:border-[#E57373]/28 bg-[var(--bg)]/75 p-4 sm:p-5"
            >
              <div className="text-center mb-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#A12A2E] dark:text-[#F2C46D]">
                  Deans &amp; Associate Deans
                </h3>
              </div>

              {viewMode === 'tree' ? (
                <div className="org-tree">
                  <ul>
                    {filteredDeans.map((dean) => (
                      <li key={dean.role}>
                        <div className="org-card border-l-[4px] border-l-[#A12A2E] dark:border-l-[#E57373]">
                          <b className="text-[12px] font-bold text-[var(--ink)] leading-snug">
                            {dean.role}
                          </b>
                          <span className="text-[11.5px] text-[var(--mute)] mt-0.5">
                            {dean.name}
                          </span>
                        </div>
                        {dean.children && dean.children.length > 0 && (
                          <div className="org-kids">
                            {dean.children.map((sub) => (
                              <div
                                key={`${dean.role}-${sub.role}`}
                                className="org-sub-card border-l-[3px] border-l-[#A12A2E]/45 dark:border-l-[#E57373]/50"
                              >
                                <b className="text-[11.5px] font-semibold text-[var(--ink)] leading-snug">
                                  {sub.role}
                                </b>
                                <span className="text-[11px] text-[var(--mute)] mt-0.5">
                                  {sub.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredDeans.map((dean) => (
                    <div
                      key={dean.role}
                      className="rounded-xl bg-[var(--card)] border border-[var(--rule)] border-t-[4px] border-t-[#A12A2E] p-4 space-y-2.5"
                    >
                      <div>
                        <p className="text-sm font-bold text-[var(--ink)]">{dean.role}</p>
                        <p className="text-xs font-medium text-[var(--link)] mt-0.5">{dean.name}</p>
                      </div>
                      {dean.children && dean.children.length > 0 && (
                        <ul className="space-y-1.5 pt-2 border-t border-[var(--rule)]">
                          {dean.children.map((sub) => (
                            <li
                              key={`${dean.role}-${sub.role}`}
                              className="rounded-lg bg-[var(--bg)] border border-[var(--rule)] px-3 py-1.5"
                            >
                              <p className="text-xs font-semibold text-[var(--ink)]">{sub.role}</p>
                              <p className="text-[11px] text-[var(--mute)]">{sub.name}</p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* 2. HEADS OF DEPARTMENTS */}
          {showHods && (
            <section
              id="org-hods"
              className="org-section org-print-break scroll-mt-24 mt-6 rounded-2xl border border-[#C98A1B]/32 dark:border-[#F2C46D]/28 bg-[var(--bg)]/75 p-4 sm:p-5"
            >
              <div className="text-center mb-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#9A630A] dark:text-[#F2C46D]">
                  Heads of Departments
                </h3>
                <p className="text-[11px] text-[var(--mute)] mt-0.5 org-no-print">
                  Select any card to open the department page
                </p>
              </div>
              <div
                className={
                  viewMode === 'tree'
                    ? 'grid grid-cols-6 gap-2.5 org-hod-grid'
                    : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3'
                }
              >
                {filteredHods.map((hod) => (
                  <button
                    key={hod.role}
                    type="button"
                    onClick={() => onNavigatePage('department-detail', hod.deptId)}
                    className={`group text-left rounded-lg bg-[var(--card)] border border-[var(--rule)] border-l-[4px] border-l-[#C98A1B] dark:border-l-[#F2C46D] px-3 py-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:border-[#C98A1B] hover:shadow-sm transition-all flex flex-col justify-between cursor-pointer ${
                      viewMode === 'tree' ? 'w-[190px] org-hod-card' : 'w-full'
                    }`}
                  >
                    <div>
                      <p className="text-[12px] font-bold text-[var(--ink)] group-hover:text-[var(--link)] leading-snug">
                        {hod.role}
                      </p>
                      <p className="text-[11.5px] text-[var(--mute)] mt-0.5">{hod.name}</p>
                    </div>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#9A630A] dark:text-[#F2C46D] org-no-print">
                      View dept <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 3. PROFESSORS-IN-CHARGE & COORDINATORS */}
          {showPics && (
            <section
              id="org-pics"
              className="org-section org-print-break scroll-mt-24 mt-6 rounded-2xl border border-[#1A7656]/28 dark:border-[#45C496]/28 bg-[var(--bg)]/75 p-4 sm:p-5"
            >
              <div className="text-center mb-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#1A7656] dark:text-[#45C496]">
                  Professors-in-Charge &amp; Coordinators
                </h3>
              </div>

              {viewMode === 'tree' ? (
                <div className="org-tree">
                  <ul>
                    {filteredPics.map((pic) => (
                      <li key={pic.role}>
                        <div className="org-card border-l-[4px] border-l-[#1A7656] dark:border-l-[#45C496]">
                          <b className="text-[12px] font-bold text-[var(--ink)] leading-snug">
                            {pic.role}
                          </b>
                          <span className="text-[11.5px] text-[var(--mute)] mt-0.5">
                            {pic.name}
                          </span>
                        </div>
                        {pic.children && pic.children.length > 0 && (
                          <div className="org-kids">
                            {pic.children.map((sub) => (
                              <div
                                key={`${pic.role}-${sub.role}`}
                                className="org-sub-card border-l-[3px] border-l-[#1A7656]/45 dark:border-l-[#45C496]/50"
                              >
                                <b className="text-[11.5px] font-semibold text-[var(--ink)] leading-snug">
                                  {sub.role}
                                </b>
                                <span className="text-[11px] text-[var(--mute)] mt-0.5">
                                  {sub.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredPics.map((pic) => (
                    <div
                      key={pic.role}
                      className="rounded-xl bg-[var(--card)] border border-[var(--rule)] border-t-[4px] border-t-[#1A7656] p-4 space-y-2.5"
                    >
                      <div>
                        <p className="text-sm font-bold text-[var(--ink)]">{pic.role}</p>
                        <p className="text-xs font-medium text-[#1A7656] dark:text-[#45C496] mt-0.5">
                          {pic.name}
                        </p>
                      </div>
                      {pic.children && pic.children.length > 0 && (
                        <ul className="space-y-1.5 pt-2 border-t border-[var(--rule)]">
                          {pic.children.map((sub) => (
                            <li
                              key={`${pic.role}-${sub.role}`}
                              className="rounded-lg bg-[var(--bg)] border border-[var(--rule)] px-3 py-1.5"
                            >
                              <p className="text-xs font-semibold text-[var(--ink)]">{sub.role}</p>
                              <p className="text-[11px] text-[var(--mute)]">{sub.name}</p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* 4. CHIEF VIGILANCE OFFICER & INCHARGES */}
          {showOther && (
            <section
              id="org-vigilance"
              className="org-section scroll-mt-24 mt-6 rounded-2xl border border-[#6E3E9B]/28 dark:border-[#C29AE8]/28 bg-[var(--bg)]/75 p-4 sm:p-5"
            >
              <div className="text-center mb-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#6E3E9B] dark:text-[#C29AE8]">
                  Chief Vigilance Officer &amp; Incharges
                </h3>
              </div>

              {viewMode === 'tree' ? (
                <div className="org-tree">
                  <ul>
                    {filteredOther.map((item) => (
                      <li key={item.role}>
                        <div className="org-card border-l-[4px] border-l-[#6E3E9B] dark:border-l-[#C29AE8] w-[230px]">
                          <b className="text-[12px] font-bold text-[var(--ink)] leading-snug">
                            {item.role}
                          </b>
                          <span className="text-[11.5px] text-[var(--mute)] mt-0.5">
                            {item.name}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
                  {filteredOther.map((item) => (
                    <div
                      key={item.role}
                      className="rounded-xl bg-[var(--card)] border border-[var(--rule)] border-l-[4px] border-l-[#6E3E9B] dark:border-l-[#C29AE8] p-4"
                    >
                      <p className="text-sm font-bold text-[var(--ink)]">{item.role}</p>
                      <p className="text-xs text-[var(--mute)] mt-0.5">{item.name}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* Explanatory Note & Legend */}
      <p className="text-center text-xs text-[var(--mute)] max-w-3xl mx-auto pt-1 org-no-print">
        Reporting lines below the Director are grouped by designation (Associate Deans under the related Dean; Coordinators under the related Professor-in-Charge). To print cleanly on A4: click <strong>Print A4 Chart</strong>, choose <strong>Landscape</strong>, paper size <strong>A4</strong>, and tick <strong>Background graphics</strong>.
      </p>
    </div>
  );
}
