import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Home,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { DEPARTMENTS, type DepartmentItem, type NoticeItem } from '../data/instituteData';
import {
  findPersonById,
  findPersonByName,
  getHoDForDept,
  type PersonProfile,
} from '../data/peopleDirectory';
import {
  HAPPENING_NOTICES,
  HAPPENING_NOTICE_TABS,
  type HappeningNoticeTab,
  translate,
} from '../data/siteContent';
import {
  CAMPUS_COORDS,
  LAST_SITE_UPDATED,
  PAGE_CATALOG,
  SITEMAP_GROUPS,
  type PageDefinition,
  type PageId,
} from '../data/pageCatalog';
import { PageRoadmap } from './PageRoadmap';
import { OrgHierarchyChart } from './OrgHierarchyChart';
import { PersonAvatar } from './PersonAvatar';

interface InstitutePageProps {
  pageId: PageId;
  param?: string;
  lang: 'en' | 'hi';
  onBackHome: () => void;
  onNavigatePage: (pageId: PageId, param?: string) => void;
  onSelectNotice: (notice: NoticeItem) => void;
  onOpenProfile?: (personId: string) => void;
}

function buildDepartmentPage(dept: DepartmentItem): PageDefinition {
  const isCentre = dept.category === 'centres';
  const stats = [
    { value: dept.shortCode, label: 'Unit Code' },
    { value: dept.established, label: 'Established' },
    dept.facultyCount
      ? { value: String(dept.facultyCount), label: 'Faculty Listed' }
      : { value: isCentre ? 'Centre' : 'Dept.', label: 'Category' },
    { value: dept.category === 'engineering' ? 'UG · PG · PhD' : dept.category === 'sciences' ? 'PG · PhD' : 'Research / Unit', label: 'Level' },
  ];

  const roadmapSteps = [
    { id: 'dept-overview', step: '01', title: 'Overview & Leadership', subtitle: dept.headName ?? 'Unit mandate' },
    ...(dept.facultyRoster && dept.facultyRoster.length > 0
      ? [{ id: 'dept-faculty', step: '02', title: 'Faculty Roster', subtitle: `${dept.facultyCount ?? dept.facultyRoster.length} faculty members` }]
      : []),
    { id: 'dept-highlights', step: dept.facultyRoster?.length ? '03' : '02', title: 'Key Highlights', subtitle: 'Labs & strengths' },
    { id: 'dept-focus', step: dept.facultyRoster?.length ? '04' : '03', title: 'Research Areas', subtitle: 'Core thrust domains' },
    { id: 'dept-docs', step: dept.facultyRoster?.length ? '05' : '04', title: 'Syllabi & Downloads', subtitle: 'Official resources' },
  ];

  return {
    id: 'department-detail',
    section: isCentre ? 'Departments & Centres' : 'Departments',
    title: dept.name,
    subtitle: dept.summary,
    lastUpdated: LAST_SITE_UPDATED,
    contentOwner: `${dept.name} (${dept.shortCode})`,
    keyStats: stats,
    roadmapTitle: isCentre ? 'Centre Roadmap' : 'Department Roadmap',
    roadmap: roadmapSteps,
    sections: [
      {
        id: 'dept-overview',
        title: isCentre ? 'About the Centre & Leadership' : 'About the Department & HoD',
        paragraphs: [
          dept.summary,
          `Programmes & Mandate: ${dept.programmes}. Part of National Institute of Technology Srinagar’s Hazratbal campus.`,
        ],
        ...(dept.headName
          ? {
              table: {
                caption: `${dept.name} official leadership contact from nitsri.ac.in`,
                headers: ['Designation', 'Name', 'Official Contact'],
                rows: [
                  [
                    dept.headRole ?? (isCentre ? 'Head / Chairman' : 'Head of Department'),
                    dept.headName,
                    `${dept.headEmail ?? `${dept.id}@nitsri.ac.in`}${dept.headPhone ? ` · ${dept.headPhone}` : ''}`,
                  ],
                ],
              },
            }
          : {}),
      },
      ...(dept.facultyRoster && dept.facultyRoster.length > 0
        ? [
            {
              id: 'dept-faculty',
              title: `Faculty Directory (${dept.facultyCount ?? dept.facultyRoster.length} Listed on nitsri.ac.in)`,
              intro: 'Senior faculty, professors, and office-bearers sourced directly from the official NIT Srinagar faculty directory.',
              table: {
                caption: `Faculty roster for ${dept.name}`,
                headers: ['Faculty Member', 'Designation / Role'],
                rows: dept.facultyRoster.map((f) => [f.name, f.role]),
              },
            },
          ]
        : []),
      {
        id: 'dept-highlights',
        title: 'Academic & Research Highlights',
        bullets: dept.highlights,
      },
      {
        id: 'dept-focus',
        title: 'Primary Thrust & Focus Areas',
        cards: dept.focusAreas.map((area) => ({
          title: area,
          badge: dept.shortCode,
          description: `Teaching laboratories, projects, and scholarly research within ${area}.`,
        })),
      },
      {
        id: 'dept-docs',
        title: 'Curriculum & Resources',
        downloads: [
          {
            title: `${dept.shortCode} Scheme & Syllabus Handbook (2026)`,
            ref: `NITSRI/${dept.shortCode}/SYL-26`,
            format: 'PDF',
            size: '1.8 MB',
            lang: 'English',
            updated: LAST_SITE_UPDATED,
          },
          {
            title: `${dept.shortCode} Faculty & Lab Directory`,
            ref: `NITSRI/${dept.shortCode}/DIR-26`,
            format: 'PDF',
            size: '620 KB',
            lang: 'English',
            updated: '01 Dec 2026',
          },
        ],
        ...(dept.officialUrl
          ? {
              callout: {
                title: `Official ${dept.shortCode} Portal on nitsri.ac.in`,
                body: `Live faculty profiles, course materials, lab manuals, and archived notices are hosted on ${dept.officialUrl}.`,
              },
            }
          : {}),
      },
    ],
    quickLinks: [
      { label: isCentre ? 'All Centres' : 'All Departments', pageId: isCentre ? 'centres' : 'departments' },
      { label: 'Organisation Structure', pageId: 'org-structure' },
      { label: 'Admissions 2026', pageId: 'admissions' },
    ],
    contact: {
      office: dept.headName ? `${dept.headName} (${dept.headRole ?? 'Head'})` : `Head, ${dept.name}`,
      email: dept.headEmail ?? `hod${dept.id}@nitsri.ac.in`,
      phone: dept.headPhone ?? '0194-2422032',
      location: 'Hazratbal Campus, Srinagar 190006',
    },
  };
}

export function InstitutePage({
  pageId,
  param,
  lang,
  onBackHome,
  onNavigatePage,
  onSelectNotice,
  onOpenProfile,
}: InstitutePageProps) {
  const t = (s: string) => translate(s, lang);

  const selectedDept =
    pageId === 'department-detail'
      ? DEPARTMENTS.find(
          (d) => d.id.toLowerCase() === (param ?? 'cse').toLowerCase() || d.shortCode.toLowerCase() === (param ?? '').toLowerCase()
        ) ?? DEPARTMENTS[0]
      : null;

  const page: PageDefinition = selectedDept
    ? buildDepartmentPage(selectedDept)
    : PAGE_CATALOG[pageId === 'department-detail' ? 'departments' : pageId];

  return (
    <div className="bg-[var(--bg)] text-[var(--ink)]">
      {/* Maroon Institutional Page Hero Banner */}
      <section className={`relative overflow-hidden bg-[var(--navy2)] text-white border-b border-white/10 ${pageId === 'org-structure' ? 'org-no-print' : ''}`}>
        {page.heroImage && (
          <>
            <img
              src={page.heroImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-22"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#581518]/92 via-[#741E21]/86 to-[#741E21]/72"
            />
          </>
        )}
        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 pt-8 pb-9">
          {/* GIGW Mandatory Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/80">
              <li>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-1 hover:text-[#F2C46D] cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>{t('Home')}</span>
                </button>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              </li>
              <li className="text-white/80">{page.section}</li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              </li>
              <li aria-current="page" className="font-semibold text-[#F2C46D]">
                {page.title}
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C46D] mb-2">
                {page.section}
              </p>
              <h1
                className="font-bold text-white leading-[1.12] tracking-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)' }}
              >
                {page.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl">
                {page.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={selectedDept ? () => onNavigatePage(selectedDept.category === 'centres' ? 'centres' : 'departments') : onBackHome}
              className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/14 border border-white/30 text-white hover:bg-white/22 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {selectedDept
                  ? selectedDept.category === 'centres'
                    ? 'All Centres'
                    : 'All Departments'
                  : 'Back to Home'}
              </span>
            </button>
          </div>

          {page.keyStats && page.keyStats.length > 0 && (
            <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {page.keyStats.map((st) => (
                <div key={st.label}>
                  <p className="text-lg sm:text-xl font-bold text-[#F2C46D] tabular-nums leading-none">
                    {st.value}
                  </p>
                  <p className="text-xs text-white/80 mt-1">{st.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Content + Vertical Right-Side Roadmap */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {pageId === 'org-structure' && (
          <OrgHierarchyChart onNavigatePage={onNavigatePage} />
        )}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start ${pageId === 'org-structure' ? 'org-no-print' : ''}`}>
          {/* Primary Content Column */}
          <div className="lg:col-span-8 space-y-8 min-w-0">
            {/* GIGW Page Metadata Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-[var(--card)] border border-[var(--rule)] text-xs text-[var(--mute)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--link)]" />
                <span>
                  Content Owned by: <strong className="text-[var(--ink)]">{page.contentOwner}</strong>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="w-3.5 h-3.5 text-[var(--link)]" />
                <span>Last Reviewed: {page.lastUpdated}</span>
              </span>
            </div>

            {/* Featured Circular Headshot Card for Director & Registrar Pages */}
            {(pageId === 'director' || pageId === 'registrar') && onOpenProfile && (() => {
              const leader = findPersonById(pageId === 'director' ? 'anurag-misra' : 'atikur-rehman');
              if (!leader) return null;
              return (
                <LeadershipHeadshotCard
                  person={leader}
                  onOpenProfile={onOpenProfile}
                />
              );
            })()}

            {page.sections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 rounded-xl bg-[var(--card)] border border-[var(--rule)] p-5 sm:p-7 space-y-4 shadow-[0_4px_18px_-14px_rgba(31,20,22,0.12)]"
              >
                <div className="border-b border-[var(--rule)] pb-3">
                  {sec.stepLabel && (
                    <span className="inline-block text-[11px] font-bold font-mono uppercase tracking-wider text-[#A12A2E] dark:text-[#F2C46D] bg-[var(--tint)] border border-[var(--rule)] px-2.5 py-0.5 rounded-full mb-2">
                      {sec.stepLabel}
                    </span>
                  )}
                  <h2 className="text-xl sm:text-2xl font-bold text-[var(--link)] leading-tight">
                    {sec.title}
                  </h2>
                  {sec.intro && (
                    <p className="mt-1.5 text-sm text-[var(--mute)] leading-relaxed">{sec.intro}</p>
                  )}
                </div>

                {sec.paragraphs?.map((p, idx) => (
                  <p key={idx} className="text-[15px] leading-relaxed text-[var(--ink)]">
                    {p}
                  </p>
                ))}

                {/* Circular Auto-Fit HoD / Centre Head Card on Department Pages */}
                {selectedDept && sec.id === 'dept-overview' && (() => {
                  const hod =
                    getHoDForDept(selectedDept.id) ??
                    (selectedDept.headName ? findPersonByName(selectedDept.headName) : undefined);
                  const displayName = hod?.name ?? selectedDept.headName;
                  if (!displayName) return null;
                  const fallbackProfile: PersonProfile = hod ?? {
                    id: selectedDept.id,
                    name: displayName,
                    designation: selectedDept.headRole ?? 'Head of Department',
                    category: 'Faculty',
                    department: selectedDept.name,
                    deptId: selectedDept.id,
                    email: selectedDept.headEmail ?? `hod${selectedDept.id}@nitsri.ac.in`,
                    phone: selectedDept.headPhone,
                    office: `${selectedDept.name}, NIT Srinagar`,
                    photoUrl: '',
                    bio: selectedDept.summary,
                    priority: 99,
                  };
                  return (
                    <LeadershipHeadshotCard
                      person={fallbackProfile}
                      heading={selectedDept.category === 'centres' ? 'Head / Chairman of Centre' : 'Head of Department'}
                      onOpenProfile={hod && onOpenProfile ? onOpenProfile : undefined}
                    />
                  );
                })()}

                {/* Interactive Faculty Directory with Circular Avatars & Profile Links */}
                {selectedDept && sec.id === 'dept-faculty' && selectedDept.facultyRoster && selectedDept.facultyRoster.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {selectedDept.facultyRoster.map((member) => {
                      const matched = findPersonByName(member.name);
                      return (
                        <div
                          key={`${member.name}-${member.role}`}
                          className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--bg)] border border-[var(--rule)] hover:border-[var(--link)] transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <PersonAvatar name={member.name} src={matched?.photoUrl} size="sm" />
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[var(--ink)] truncate">{member.name}</p>
                              <p className="text-xs text-[var(--mute)] truncate">{member.role}</p>
                              {matched?.email && (
                                <a
                                  href={`mailto:${matched.email}`}
                                  className="text-[11px] text-[var(--link)] hover:underline truncate block"
                                >
                                  {matched.email}
                                </a>
                              )}
                            </div>
                          </div>
                          {matched && onOpenProfile && (
                            <button
                              type="button"
                              onClick={() => onOpenProfile(matched.id)}
                              className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-[var(--tint)] border border-[var(--rule)] text-[var(--link)] hover:bg-[var(--navy)] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Profile &amp; CV
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2.5 pt-1">
                    {sec.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[var(--ink)] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[var(--link)] shrink-0 mt-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.cards && sec.cards.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    {sec.cards.map((card) => {
                      const clickable = Boolean(card.pageId);
                      const Inner = (
                        <>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-[15px] font-bold text-[var(--ink)] group-hover:text-[var(--link)]">
                              {card.title}
                            </h3>
                            {card.badge && (
                              <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[var(--tint)] text-[var(--link)] border border-[var(--rule)] shrink-0">
                                {card.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-[var(--mute)] leading-relaxed mt-1.5">
                            {card.description}
                          </p>
                          {clickable && (
                            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--link)]">
                              View page <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </>
                      );
                      return clickable ? (
                        <button
                          key={card.title}
                          type="button"
                          onClick={() => onNavigatePage(card.pageId!, card.param)}
                          className="group text-left p-4 rounded-xl bg-[var(--bg)] border border-[var(--rule)] hover:border-[var(--link)] transition-colors flex flex-col justify-between cursor-pointer"
                        >
                          {Inner}
                        </button>
                      ) : (
                        <div
                          key={card.title}
                          className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--rule)]"
                        >
                          {Inner}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Dynamic Directory Grids */}
                {pageId === 'departments' && sec.id === 'engineering' && (
                  <DepartmentGrid category="engineering" onOpen={(id) => onNavigatePage('department-detail', id)} />
                )}
                {pageId === 'departments' && sec.id === 'sciences' && (
                  <DepartmentGrid category="sciences" onOpen={(id) => onNavigatePage('department-detail', id)} />
                )}
                {pageId === 'centres' && sec.id === 'list' && (
                  <DepartmentGrid category="centres" onOpen={(id) => onNavigatePage('department-detail', id)} />
                )}

                {/* Dynamic Full Notices Archive */}
                {pageId === 'notices' && sec.id === 'archive' && (
                  <NoticesArchiveBlock onSelectNotice={onSelectNotice} />
                )}

                {/* Live Free OpenStreetMap Embed + Google Maps Direct Link */}
                {pageId === 'visit' && sec.id === 'map' && (
                  <CampusMapBlock />
                )}

                {/* Interactive GIGW Feedback Form */}
                {pageId === 'feedback' && sec.id === 'form' && (
                  <FeedbackFormBlock />
                )}

                {/* Dynamic Complete HTML Sitemap */}
                {pageId === 'sitemap' && sec.id === 'tree' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                    {SITEMAP_GROUPS.map((grp) => (
                      <div key={grp.heading} className="rounded-xl bg-[var(--bg)] border border-[var(--rule)] p-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--link)] pb-2 mb-2.5 border-b border-[var(--rule)]">
                          {grp.heading}
                        </h3>
                        <ul className="space-y-1.5">
                          {grp.links.map((lnk) => (
                            <li key={lnk.label}>
                              <button
                                type="button"
                                onClick={() => onNavigatePage(lnk.pageId, lnk.param)}
                                className="text-sm text-[var(--ink)] hover:text-[var(--link)] hover:underline text-left cursor-pointer"
                              >
                                {lnk.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* Accessible Data Table (suppressed for dept-faculty & dept-overview HoD since rendered as photo cards above) */}
                {sec.table && !(selectedDept && (sec.id === 'dept-faculty' || sec.id === 'dept-overview')) && (
                  <div className="overflow-x-auto rounded-lg border border-[var(--rule)]">
                    <table className="w-full text-left text-sm border-collapse">
                      <caption className="sr-only">{sec.table.caption}</caption>
                      <thead className="bg-[var(--tint)] border-b border-[var(--rule)]">
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th
                              key={h}
                              scope="col"
                              className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-[var(--link)] whitespace-nowrap"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--rule)]">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[var(--tint)]/50 transition-colors">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 align-top ${cIdx === 0 ? 'font-semibold text-[var(--ink)]' : 'text-[var(--mute)]'}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* GIGW-Compliant Download List with Format, Size, Language & Date */}
                {sec.downloads && sec.downloads.length > 0 && (
                  <ul className="divide-y divide-[var(--rule)] rounded-lg border border-[var(--rule)] overflow-hidden">
                    {sec.downloads.map((doc) => (
                      <li
                        key={doc.title}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 bg-[var(--bg)] hover:bg-[var(--tint)]/60 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[var(--ink)] flex items-start gap-2">
                            <FileText className="w-4 h-4 text-[var(--link)] shrink-0 mt-0.5" />
                            <span>{doc.title}</span>
                          </p>
                          <p className="text-[11px] text-[var(--mute)] mt-1 ml-6 font-mono">
                            {doc.ref ? `${doc.ref} · ` : ''}
                            {doc.format} · {doc.size} · {doc.lang} · Updated {doc.updated}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onSelectNotice({
                              id: doc.ref ?? doc.title,
                              title: doc.title,
                              category: 'Academic',
                              date: doc.updated,
                              reference: doc.ref ?? 'NITSRI/DOC',
                              department: page.contentOwner,
                              summary: `${doc.format} document (${doc.size}, ${doc.lang}). Placeholder preview in this prototype; connect official signed PDF repository for production download.`,
                              body: [
                                `Document Title: ${doc.title}`,
                                `File Format: ${doc.format} (${doc.size})`,
                                `Language: ${doc.lang}`,
                                `Last Reviewed: ${doc.updated}`,
                              ],
                            })
                          }
                          className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[var(--card)] border border-[var(--rule)] text-[var(--link)] hover:bg-[var(--navy)] hover:text-white hover:border-[var(--navy)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>View ({doc.size})</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.callout && (
                  <div className="rounded-xl bg-[var(--tint)] border-l-4 border-[#A12A2E] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-sm sm:text-base text-[var(--ink)]">{sec.callout.title}</p>
                      <p className="text-xs sm:text-sm text-[var(--mute)] mt-1 leading-relaxed">
                        {sec.callout.body}
                      </p>
                    </div>
                    {sec.callout.ctaLabel && sec.callout.ctaPageId && (
                      <button
                        type="button"
                        onClick={() => onNavigatePage(sec.callout!.ctaPageId!)}
                        className="self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--navy)] text-white hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{sec.callout.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Right-Side Sticky Vertical Roadmap */}
          <div className="lg:col-span-4">
            <PageRoadmap
              title={page.roadmapTitle ?? 'Page Roadmap'}
              steps={page.roadmap}
              quickLinks={page.quickLinks}
              contact={page.contact}
              onNavigatePage={onNavigatePage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function LeadershipHeadshotCard({
  person,
  heading,
  onOpenProfile,
}: {
  person: PersonProfile;
  heading?: string;
  onOpenProfile?: (id: string) => void;
}) {
  const primaryPhone = person.phone?.split('·')[0]?.trim();
  return (
    <div className="rounded-xl bg-gradient-to-br from-[var(--tint)] via-[var(--card)] to-[var(--card)] border border-[#A12A2E]/25 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5 shadow-[0_6px_22px_-16px_rgba(161,42,46,0.22)]">
      <PersonAvatar name={person.name} src={person.photoUrl} size="lg" />
      <div className="flex-1 min-w-0 space-y-1.5">
        {heading && (
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#A12A2E] dark:text-[#F2C46D]">
            {heading}
          </p>
        )}
        <h3 className="text-lg sm:text-xl font-bold text-[var(--ink)] leading-tight">
          {person.name}
        </h3>
        <p className="text-xs sm:text-sm font-medium text-[var(--link)]">{person.designation}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-[var(--mute)]">
          <a
            href={`mailto:${person.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[var(--link)] hover:underline"
          >
            <Mail className="w-3.5 h-3.5 text-[var(--link)] shrink-0" />
            <span>{person.email}</span>
          </a>
          {person.phone && (
            <a
              href={`tel:${primaryPhone?.replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-[var(--link)] hover:underline"
            >
              <Phone className="w-3.5 h-3.5 text-[var(--link)] shrink-0" />
              <span>{person.phone}</span>
            </a>
          )}
        </div>
        {onOpenProfile && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenProfile(person.id)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[var(--navy)] text-white hover:brightness-110 transition-all cursor-pointer"
            >
              <span>View Full Profile &amp; CV</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function DepartmentGrid({
  category,
  onOpen,
}: {
  category: 'engineering' | 'sciences' | 'centres';
  onOpen: (id: string) => void;
}) {
  const items = DEPARTMENTS.filter((d) => d.category === category);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
      {items.map((dept) => {
        const hod = getHoDForDept(dept.id) ?? (dept.headName ? findPersonByName(dept.headName) : undefined);
        return (
          <button
            key={dept.id}
            type="button"
            onClick={() => onOpen(dept.id)}
            className="group text-left p-4 rounded-xl bg-[var(--bg)] border border-[var(--rule)] hover:border-[var(--link)] transition-colors flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[15px] font-bold text-[var(--ink)] group-hover:text-[var(--link)]">
                  {dept.name}
                </h3>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[var(--navy)] text-white shrink-0">
                  {dept.shortCode}
                </span>
              </div>
              <p className="text-[11px] font-medium text-[var(--link)] mt-1">{dept.programmes}</p>
              {dept.headName && (
                <div className="flex items-center gap-2.5 mt-2.5 p-2 rounded-lg bg-[var(--card)] border border-[var(--rule)]">
                  <PersonAvatar name={dept.headName} src={hod?.photoUrl} size="xs" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[var(--ink)] truncate">{dept.headName}</p>
                    <p className="text-[10px] text-[var(--mute)] truncate">
                      {dept.headEmail ?? `hod${dept.id}@nitsri.ac.in`}
                      {dept.facultyCount ? ` · ${dept.facultyCount} faculty` : ''}
                    </p>
                  </div>
                </div>
              )}
              <p className="text-xs text-[var(--mute)] mt-2 leading-relaxed line-clamp-2">
                {dept.summary}
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--link)]">
              Open unit page <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>
        );
      })}
    </div>
  );
}

function NoticesArchiveBlock({ onSelectNotice }: { onSelectNotice: (n: NoticeItem) => void }) {
  const [tab, setTab] = useState<'All' | HappeningNoticeTab>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HAPPENING_NOTICES.filter((n) => {
      const catOk = tab === 'All' || n.tabCategory === tab;
      const qOk =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.reference.toLowerCase().includes(q) ||
        n.department.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [tab, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(['All', ...HAPPENING_NOTICE_TABS] as const).map((item) => {
          const active = tab === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--navy)] text-white'
                  : 'bg-[var(--bg)] text-[var(--ink)] border border-[var(--rule)] hover:border-[var(--link)]'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-[var(--mute)] absolute left-3 top-1/2 -translate-y-1/2" />
        <label htmlFor="archive-notice-search" className="sr-only">
          Search notices and circulars
        </label>
        <input
          id="archive-notice-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, department, or reference number..."
          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[var(--rule)] bg-[var(--bg)] text-sm text-[var(--ink)] placeholder:text-[var(--mute)] focus:outline-none focus:border-[var(--link)]"
        />
      </div>

      <ul className="divide-y divide-[var(--rule)] rounded-xl border border-[var(--rule)] overflow-hidden">
        {filtered.length === 0 ? (
          <li className="px-4 py-8 text-center text-sm text-[var(--mute)]">
            No matching circulars found. Try clearing your filter.
          </li>
        ) : (
          filtered.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelectNotice(item)}
                className="w-full text-left px-4 py-3.5 hover:bg-[var(--tint)]/65 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[var(--tint)] text-[var(--link)] border border-[var(--rule)]">
                      {item.tabCategory}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--mute)]">
                      {item.reference}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[var(--ink)]">{item.title}</p>
                  <p className="text-xs text-[var(--mute)] mt-0.5">
                    {item.department} · {item.date} · PDF (English)
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--link)] shrink-0" />
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

function CampusMapBlock() {
  return (
    <div className="space-y-3">
      <div className="rounded-xl overflow-hidden border border-[var(--rule)] bg-[var(--tint)] aspect-[16/9] min-h-[280px]">
        <iframe
          title="Map showing National Institute of Technology Srinagar, Hazratbal"
          src={CAMPUS_COORDS.osmEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="inline-flex items-center gap-1.5 text-xs text-[var(--mute)]">
          <MapPin className="w-3.5 h-3.5 text-[var(--link)]" />
          <span>{CAMPUS_COORDS.label}</span>
        </p>
        <a
          href={CAMPUS_COORDS.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[var(--navy)] text-white hover:brightness-110 transition-all"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

function FeedbackFormBlock() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [ticket, setTicket] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete all required fields marked with (*).');
      return;
    }
    setError(null);
    const code = `NITSRI-FB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicket(code);
  }

  if (ticket) {
    return (
      <div role="status" className="rounded-xl bg-[var(--tint)] border border-[var(--link)] p-6 space-y-3">
        <div className="flex items-center gap-2 text-[var(--link)]">
          <CheckCircle2 className="w-5 h-5" />
          <p className="font-bold text-base">Feedback Recorded Successfully</p>
        </div>
        <p className="text-sm text-[var(--ink)]">
          Reference Ticket: <strong className="font-mono">{ticket}</strong>
        </p>
        <p className="text-xs text-[var(--mute)]">
          Note: This prototype confirms receipt client-side. Connect to the institute’s mail/grievance server before production deployment.
        </p>
        <button
          type="button"
          onClick={() => {
            setTicket(null);
            setName('');
            setEmail('');
            setMessage('');
          }}
          className="px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--navy)] text-white cursor-pointer"
        >
          Submit Another Response
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <p role="alert" className="text-xs font-semibold text-[#A12A2E] bg-[var(--tint)] border border-[#A12A2E] px-3 py-2 rounded-lg">
          {error}
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fb-name" className="block text-xs font-semibold text-[var(--ink)] mb-1">
            Full Name <span className="text-[#A12A2E]">*</span>
          </label>
          <input
            id="fb-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--rule)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--link)]"
          />
        </div>
        <div>
          <label htmlFor="fb-email" className="block text-xs font-semibold text-[var(--ink)] mb-1">
            Email Address <span className="text-[#A12A2E]">*</span>
          </label>
          <input
            id="fb-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--rule)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--link)]"
          />
        </div>
      </div>
      <div>
        <label htmlFor="fb-category" className="block text-xs font-semibold text-[var(--ink)] mb-1">
          Subject / Category
        </label>
        <select
          id="fb-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--rule)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--link)]"
        >
          <option>General Enquiry</option>
          <option>Accessibility Barrier / GIGW Issue</option>
          <option>Admissions & Academic Affairs</option>
          <option>Student Grievance</option>
          <option>Broken Link / Content Suggestion</option>
        </select>
      </div>
      <div>
        <label htmlFor="fb-message" className="block text-xs font-semibold text-[var(--ink)] mb-1">
          Message / Details <span className="text-[#A12A2E]">*</span>
        </label>
        <textarea
          id="fb-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--rule)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--link)]"
        />
      </div>
      <button
        type="submit"
        className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-[var(--navy)] text-white hover:brightness-110 transition-all cursor-pointer"
      >
        Submit Feedback
      </button>
    </form>
  );
}
