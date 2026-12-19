import { ArrowRight, Calendar, ChevronRight, Home, ShieldCheck } from 'lucide-react';
import {
  PROGRAMME_PAGES,
  type ProgrammeLevel,
} from '../data/instituteData';
import { LAST_SITE_UPDATED, type PageId } from '../data/pageCatalog';
import { PageRoadmap } from './PageRoadmap';
import { SafeImage } from './SafeImage';

interface ProgrammePageProps {
  level: ProgrammeLevel;
  onChangeLevel: (level: ProgrammeLevel) => void;
  onBackHome: () => void;
  onOpenDepartment: (shortCode: string) => void;
  onNavigateNotices: (category: 'Academic' | 'Admissions' | 'Jobs') => void;
  onOpenQuickAccess: () => void;
  onExploreCentres: () => void;
  onNavigatePage: (pageId: PageId, param?: string) => void;
}

const LEVELS: { id: ProgrammeLevel; label: string }[] = [
  { id: 'ug', label: 'Undergraduate (B.Tech)' },
  { id: 'pg', label: 'Postgraduate (M.Tech · M.Sc · MBA)' },
  { id: 'phd', label: 'Doctoral (Ph.D.)' },
];

export function ProgrammePage({
  level,
  onChangeLevel,
  onBackHome,
  onOpenDepartment,
  onNavigateNotices,
  onOpenQuickAccess,
  onExploreCentres,
  onNavigatePage,
}: ProgrammePageProps) {
  const data = PROGRAMME_PAGES[level];

  const JOURNEY_STEPS: Record<ProgrammeLevel, { step: string; title: string; subtitle: string; description: string }[]> = {
    ug: [
      { step: '01', title: 'Apply & Qualify JEE Main', subtitle: 'Application & Exam', description: 'Register for JEE Main Paper 1 (or meet DASA criteria for international / NRI seats) and obtain your All India Rank.' },
      { step: '02', title: 'Register on JoSAA / CSAB', subtitle: 'Choice Filling', description: 'Create your counselling profile, choose NIT Srinagar B.Tech branches under HS / OS quota, and lock preferences.' },
      { step: '03', title: 'Seat Allotment & Fee', subtitle: 'Accept Offer', description: 'Receive your round-wise seat offer, select Freeze / Float / Slide, and remit the seat acceptance fee online.' },
      { step: '04', title: 'Online Doc Verification', subtitle: 'Upload Proofs', description: 'Upload Class X/XII mark sheets, category/EWS/PwD certificate, and photo ID; clear any portal queries promptly.' },
      { step: '05', title: 'Samarth Pre-Registration', subtitle: 'Institute Portal', description: 'Complete online pre-registration on Samarth ERP, pay balance institute/mess fees, and fill the anti-ragging undertaking.' },
      { step: '06', title: 'Physical Reporting & ID', subtitle: 'Hazratbal Campus', description: 'Bring originals to campus for final verification, receive your institute roll number, email ID, and student ID card.' },
      { step: '07', title: 'Hostel & Enrolled', subtitle: 'Start Classes', description: 'Collect hostel room allotment, attend Orientation Programme, finalize course registration, and begin Semester 1.' },
    ],
    pg: [
      { step: '01', title: 'Qualify GATE / JAM / CAT', subtitle: 'Entrance Score', description: 'Secure a valid GATE score (M.Tech), IIT-JAM rank (M.Sc.), or CAT/MAT/CMAT/Test qualification (MBA / MTIEM).' },
      { step: '02', title: 'Apply on CCMT / CCMN', subtitle: 'Portal Registration', description: 'Register on CCMT (M.Tech), CCMN (M.Sc.), or Samarth (MBA/MTIEM) and submit NIT Srinagar specialization preferences.' },
      { step: '03', title: 'Seat Allotment & Fee', subtitle: 'Confirm Seat', description: 'Download your provisional allotment letter and pay the required seat acceptance / partial admission fee online.' },
      { step: '04', title: 'Document Verification', subtitle: 'Degree & Proofs', description: 'Verify qualifying degree/mark sheets, GATE/JAM scorecard, migration certificate, and applicable category proofs.' },
      { step: '05', title: 'Department Allocation', subtitle: 'Advisor & ERP', description: 'Complete Samarth ERP registration, pay balance tuition/hostel fee, and connect with your faculty advisor.' },
      { step: '06', title: 'Campus Reporting & Enrolled', subtitle: 'Begin PG Cohort', description: 'Report physically at Hazratbal campus, complete hostel check-in, receive your ID card, and start classes.' },
    ],
    phd: [
      { step: '01', title: 'Review Ph.D. Call', subtitle: 'Check Openings', description: 'Read the latest Autumn/Winter Ph.D. notification and verify full-time, sponsored, or part-time eligibility.' },
      { step: '02', title: 'Submit Samarth Form', subtitle: 'Online Application', description: 'Apply online via nitsriadmission.samarth.edu.in with research proposal summary, transcripts, and GATE/NET proofs.' },
      { step: '03', title: 'Shortlist & Written Test', subtitle: 'Department Screen', description: 'Check the provisional eligibility list and appear for the departmental written test on the notified schedule.' },
      { step: '04', title: 'Interview & Choice Form', subtitle: 'Counselling', description: 'Attend the personal interview with the Departmental Selection Committee and submit the signed Choice Form.' },
      { step: '05', title: 'Offer Letter & Fee', subtitle: 'Seat Confirmation', description: 'Accept your provisional Ph.D. admission offer, pay semester tuition/hostel fees, and submit NOC if sponsored.' },
      { step: '06', title: 'Enrolled & Coursework', subtitle: 'Research Begins', description: 'Register on Samarth ERP, join your supervisor’s lab/CRF group, and commence mandatory Ph.D. coursework.' },
    ],
  };

  const journey = JOURNEY_STEPS[level];
  const roadmapSteps = journey.map((j) => ({
    id: `journey-${j.step}`,
    step: j.step,
    title: j.title,
    subtitle: j.subtitle,
  }));

  function handleEssentialAction(
    target: 'admissions' | 'academic' | 'jobs' | 'quick' | 'departments'
  ) {
    if (target === 'admissions') onNavigateNotices('Admissions');
    else if (target === 'academic') onNavigateNotices('Academic');
    else if (target === 'jobs') onNavigateNotices('Jobs');
    else if (target === 'quick') onOpenQuickAccess();
    else if (target === 'departments') onExploreCentres();
  }

  return (
    <article className="bg-[var(--bg)] text-[var(--ink)]">
      {/* Breadcrumb & Level Switcher */}
      <div className="bg-[var(--card)] border-b border-[var(--rule)]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--mute)]">
              <li>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-1 text-[var(--link)] font-semibold hover:underline cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Home</span>
                </button>
              </li>
              <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5 opacity-60" /></li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('academics')}
                  className="hover:text-[var(--link)] hover:underline cursor-pointer"
                >
                  Academics
                </button>
              </li>
              <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5 opacity-60" /></li>
              <li aria-current="page" className="text-[var(--ink)] font-semibold">{data.navLabel}</li>
            </ol>
          </nav>

          <div
            role="tablist"
            aria-label="Switch programme level"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--tint)] border border-[var(--rule)] overflow-x-auto no-scrollbar self-start md:self-auto"
          >
            {LEVELS.map((tab) => {
              const active = level === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeLevel(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#A12A2E] text-white'
                      : 'text-[var(--mute)] hover:text-[var(--ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Split Hero with Right-Side Sticky Roadmap Layout */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8 min-w-0">
          {/* GIGW Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-[var(--card)] border border-[var(--rule)] text-xs text-[var(--mute)]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--link)]" />
              <span>Content Owned by: <strong className="text-[var(--ink)]">Office of Dean (Academic Affairs)</strong></span>
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Calendar className="w-3.5 h-3.5 text-[var(--link)]" />
              <span>Last Reviewed: {LAST_SITE_UPDATED}</span>
            </span>
          </div>

          <section id="prog-overview" className="scroll-mt-24 rounded-xl bg-[var(--card)] border border-[var(--rule)] p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--red)] mb-3">
              {data.kicker}
            </p>
            <h1
              className="font-bold text-[var(--ink)] leading-[1.08] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.2rem)' }}
            >
              {data.title}
            </h1>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-[var(--mute)] max-w-xl">
              {data.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() =>
                  onNavigateNotices(level === 'phd' ? 'Jobs' : 'Admissions')
                }
                className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#A12A2E] text-white hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {level === 'phd' ? 'View Active Calls' : 'Check Admission Notices'}
              </button>
              <button
                type="button"
                onClick={() =>
                  document
                    .querySelector('#programme-tracks')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--link)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>See Programmes List</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          <figure className="md:col-span-5 flex flex-col">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--tint)] border border-[var(--rule)]">
              <SafeImage
                src={data.image}
                alt={data.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={data.title}
              />
            </div>
            <figcaption className="text-xs italic text-[var(--mute)] mt-2">
              {data.figureCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4-Column Key Facts Strip */}
      <section className="rounded-xl bg-[var(--card)] border border-[var(--rule)] overflow-hidden">
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--rule)]">
          {data.keyFacts.map((fact) => (
            <div key={fact.label} className="p-4 sm:p-5">
              <p className="text-xl font-bold text-[var(--link)] tabular-nums leading-none">
                {fact.value}
              </p>
              <p className="text-xs font-semibold text-[var(--ink)] mt-1.5">
                {fact.label}
              </p>
              <p className="text-[11px] text-[var(--mute)] mt-0.5">{fact.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tracks Table */}
      <section
        id="programme-tracks"
        className="scroll-mt-24 rounded-xl bg-[var(--card)] border border-[var(--rule)] p-5 sm:p-7"
      >
        <div className="max-w-2xl mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--red)] mb-2">
            Curriculum Directory
          </p>
          <h2 className="text-3xl font-bold text-[var(--ink)]">
            {data.tracksHeading}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--mute)] mt-2.5">
            {data.tracksSubheading}
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[var(--rule)] bg-[var(--card)]">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-[var(--rule)] bg-[var(--tint)] text-xs uppercase tracking-wider text-[var(--mute)]">
                <th className="py-3.5 px-5 font-semibold">Programme / Stream</th>
                <th className="py-3.5 px-4 font-semibold">Degree</th>
                <th className="py-3.5 px-4 font-semibold">Duration</th>
                <th className="py-3.5 px-4 font-semibold">Entrance / Mode</th>
                <th className="py-3.5 px-5 text-right font-semibold">Department</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--rule)] text-sm">
              {data.tracks.map((row) => (
                <tr key={row.name} className="hover:bg-[var(--tint)]/55 transition-colors">
                  <td className="py-4 px-5 font-medium text-[var(--ink)]">
                    {row.name}
                  </td>
                  <td className="py-4 px-4 text-[var(--ink)] whitespace-nowrap">
                    {row.degree}
                  </td>
                  <td className="py-4 px-4 text-[var(--mute)] tabular-nums whitespace-nowrap">
                    {row.duration}
                  </td>
                  <td className="py-4 px-4 text-[var(--mute)]">{row.entryExam}</td>
                  <td className="py-4 px-5 text-right whitespace-nowrap">
                    {row.departmentCode ? (
                      <button
                        type="button"
                        onClick={() => onOpenDepartment(row.departmentCode!)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--link)] hover:underline cursor-pointer"
                      >
                        <span>{row.departmentCode}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ) : (
                      <span className="text-xs text-[var(--mute)]">All Units</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Admission Journey (Application to Enrolled — synced 1:1 with Right-Side Roadmap) */}
      <section id="prog-pathway" className="scroll-mt-24 rounded-xl bg-[var(--card)] border border-[var(--rule)] p-5 sm:p-7">
          <div className="max-w-2xl mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--red)] mb-2">
              End-to-End Student Journey
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink)]">
              From Application to Enrolled
            </h2>
            <p className="text-sm text-[var(--mute)] mt-1.5">
              Follow every milestone in sequence—use the vertical roadmap on the right to jump straight to any step.
            </p>
          </div>

          <ol className="relative space-y-3.5 pl-1">
            <span aria-hidden="true" className="absolute left-[19px] top-4 bottom-4 w-[2px] bg-[var(--rule)]" />
            {journey.map((step) => (
              <li
                key={step.step}
                id={`journey-${step.step}`}
                className="scroll-mt-24 relative flex items-start gap-4"
              >
                <span className="relative z-10 w-8 h-8 rounded-full bg-[var(--navy)] border-2 border-[#F2C46D]/75 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {step.step}
                </span>
                <div className="flex-1 p-4 rounded-xl bg-[var(--bg)] border border-[var(--rule)] hover:border-[var(--link)] transition-colors">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-[var(--ink)] leading-snug">
                      {step.title}
                    </h3>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--tint)] text-[var(--link)] border border-[var(--rule)]">
                      {step.subtitle}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--mute)] mt-1">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
      </section>

      {/* Essential Documents & Guidance */}
      <section id="prog-resources" className="scroll-mt-24 rounded-xl bg-[var(--card)] border border-[var(--rule)] p-5 sm:p-7 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--red)] mb-2">
              Documents &amp; Resources
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink)] pb-4 border-b border-[var(--rule)]">
              {data.essentialsHeading}
            </h2>
            <ul className="divide-y divide-[var(--rule)] border-b border-[var(--rule)]">
              {data.essentials.map((item) => (
                <li
                  key={item.title}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="max-w-lg">
                    <h3 className="text-base font-semibold text-[var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--mute)] mt-1">
                      {item.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleEssentialAction(item.actionTarget)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--link)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-[var(--tint)] border border-[var(--rule)] p-5 space-y-3">
            <h3 className="text-lg font-bold text-[var(--ink)]">
              {data.spotlightHeading}
            </h3>
            <ul className="divide-y divide-[var(--rule)]">
              {data.spotlightItems.map((item) => (
                <li key={item.title} className="py-2.5">
                  <p className="text-sm font-semibold text-[var(--ink)]">{item.title}</p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--mute)] mt-0.5">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed text-[var(--mute)]">
              {data.recommendedNote}
            </p>
          </div>
      </section>
        </div>

        {/* Sticky Vertical Right-Side Roadmap */}
        <div className="lg:col-span-4">
          <PageRoadmap
            title={level === 'ug' ? 'B.Tech Journey' : level === 'pg' ? 'PG Journey' : 'Ph.D. Journey'}
            steps={roadmapSteps}
            quickLinks={[
              { label: 'Admissions 2026 Roadmap', pageId: 'admissions' },
              { label: 'All Departments', pageId: 'departments' },
              { label: 'Academic Calendar', pageId: 'academic-calendar' },
              { label: 'Scholarships & Aid', pageId: 'scholarships' },
            ]}
            contact={{
              office: 'Admissions Cell',
              email: 'admissions@nitsri.ac.in',
              phone: '+91-194-2420475 (Ext. 2080)',
            }}
            onNavigatePage={onNavigatePage}
          />
        </div>
      </div>
    </article>
  );
}
