import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Edit3,
  Home,
  IndianRupee,
  LayoutGrid,
  Music,
  Palette,
  Phone,
  Star,
  Users,
} from 'lucide-react';
import {
  DEPARTMENTS,
  NOTICES,
  type DepartmentItem,
  type NoticeItem,
  type ProgrammeLevel,
} from './data/instituteData';
import {
  ACHIEVEMENTS_CARDS,
  BTECH_DEPT_LINKS,
  FOOTER_COLUMNS,
  HAPPENING_NOTICES,
  MEDIA,
  PG_DEPT_LINKS,
  PLACEMENT_CARDS,
  RESEARCH_CARDS,
  STUDENT_CORNER_ITEMS,
  translate,
  type InfoModalKey,
  type SiteAction,
} from './data/siteContent';
import { UtilityBar, type ThemeMode } from './components/UtilityBar';
import { NitEmblem, SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { WhatsHappening } from './components/WhatsHappening';
import { ProgrammePage } from './components/ProgrammePage';
import { InstitutePage } from './components/InstitutePage';
import { PeopleDirectoryPage } from './components/PeopleDirectoryPage';
import { PersonProfilePage } from './components/PersonProfilePage';
import { PersonAvatar } from './components/PersonAvatar';
import { DepartmentDrawer } from './components/DepartmentDrawer';
import { NoticeModal } from './components/NoticeModal';
import { QuickAccessDrawer } from './components/QuickAccessDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { InfoModal } from './components/InfoModal';
import {
  findPersonById,
  type PersonCategory,
} from './data/peopleDirectory';
import {
  LAST_SITE_UPDATED,
  PAGE_CATALOG,
  WIM_CONTACT,
  type PageId,
} from './data/pageCatalog';

function StudentIcon({ iconKey }: { iconKey: string }) {
  const cls = 'w-5 h-5 text-[var(--link)]';
  switch (iconKey) {
    case 'calendar': return <Calendar className={cls} />;
    case 'edit': return <Edit3 className={cls} />;
    case 'check': return <CheckCircle2 className={cls} />;
    case 'rupee': return <IndianRupee className={cls} />;
    case 'home': return <Home className={cls} />;
    case 'book': return <BookOpen className={cls} />;
    case 'star': return <Star className={cls} />;
    case 'phone': return <Phone className={cls} />;
    case 'erp': return <LayoutGrid className={cls} />;
    default: return <Users className={cls} />;
  }
}

function AchievementIcon({ title }: { title: string }) {
  const cls = 'w-6 h-6 text-[var(--link)]';
  if (title === 'Sports') return <Award className={cls} />;
  if (title === 'Music') return <Music className={cls} />;
  if (title === 'Arts & cultural') return <Palette className={cls} />;
  return <Cpu className={cls} />;
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [fontSize, setFontSize] = useState(16);
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  const [activeProgrammePage, setActiveProgrammePage] = useState<ProgrammeLevel | null>(null);
  const [activePage, setActivePage] = useState<{ pageId: PageId; param?: string } | null>(null);
  const [activePeopleFilter, setActivePeopleFilter] = useState<'All' | PersonCategory | null>(null);
  const [activeProfileId, setActiveProfileId] = useState<string | null>(null);
  const [programmeTab, setProgrammeTab] = useState<0 | 1 | 2>(0);
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<DepartmentItem | null>(null);
  const [quickAccessOpen, setQuickAccessOpen] = useState(false);
  const [quickAccessCategory, setQuickAccessCategory] = useState<'All' | 'Academic' | 'Admissions' | 'Tenders' | 'Jobs'>('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [infoKey, setInfoKey] = useState<InfoModalKey | null>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);

  const studentRailRef = useRef<HTMLDivElement>(null);
  const researchRailRef = useRef<HTMLDivElement>(null);

  const t = (s: string) => translate(s, lang);

  // Sync theme classes to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('contrast', theme === 'contrast');
  }, [theme]);

  // Sync font size variable to <html>
  useEffect(() => {
    document.documentElement.style.setProperty('--fs', `${fontSize}px`);
  }, [fontSize]);

  // Sync lang attribute
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Global Ctrl+K shortcut & back-to-top visibility
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    function onScroll() {
      setShowBackTop(window.scrollY > 420);
    }
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Sync browser hash routing (Back/Forward support)
  useEffect(() => {
    function syncFromHash() {
      const hash = window.location.hash;
      if (hash.startsWith('#/programme/')) {
        const lvl = hash.replace('#/programme/', '') as ProgrammeLevel;
        if (lvl === 'ug' || lvl === 'pg' || lvl === 'phd') {
          setActivePage(null);
          setActivePeopleFilter(null);
          setActiveProfileId(null);
          setActiveProgrammePage(lvl);
          return;
        }
      } else if (hash.startsWith('#/profile/')) {
        const pid = decodeURIComponent(hash.replace('#/profile/', ''));
        if (findPersonById(pid)) {
          setActiveProgrammePage(null);
          setActivePage(null);
          setActivePeopleFilter(null);
          setActiveProfileId(pid);
          return;
        }
      } else if (hash === '#/people' || hash.startsWith('#/people/')) {
        const raw = hash.replace('#/people', '').replace(/^\//, '');
        const valid: Record<string, 'All' | PersonCategory> = {
          '': 'All',
          all: 'All',
          leadership: 'Leadership',
          faculty: 'Faculty',
          'non-faculty': 'Non-Faculty',
        };
        setActiveProgrammePage(null);
        setActivePage(null);
        setActiveProfileId(null);
        setActivePeopleFilter(valid[raw.toLowerCase()] ?? 'All');
        return;
      } else if (hash.startsWith('#/page/')) {
        const parts = hash.replace('#/page/', '').split('/');
        const pid = parts[0] as PageId;
        const param = parts[1];
        if (pid === 'department-detail' || pid in PAGE_CATALOG) {
          setActiveProgrammePage(null);
          setActivePeopleFilter(null);
          setActiveProfileId(null);
          setActivePage({ pageId: pid, param });
          return;
        }
      } else if (hash === '' || hash === '#' || hash === '#/') {
        setActivePage(null);
        setActiveProgrammePage(null);
        setActivePeopleFilter(null);
        setActiveProfileId(null);
      }
    }
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Update document.title per active page (GIGW 3.0 requirement)
  useEffect(() => {
    const base = 'National Institute of Technology Srinagar';
    if (activeProfileId) {
      const p = findPersonById(activeProfileId);
      document.title = `${p ? `${p.name} — Profile` : 'Profile'} | ${base}`;
    } else if (activePeopleFilter !== null) {
      document.title = `People Directory | ${base}`;
    } else if (activeProgrammePage) {
      const map: Record<ProgrammeLevel, string> = {
        ug: 'Undergraduate (B.Tech)',
        pg: 'Postgraduate (M.Tech, M.Sc, MBA)',
        phd: 'Doctoral (Ph.D.)',
      };
      document.title = `${map[activeProgrammePage]} | ${base}`;
    } else if (activePage) {
      if (activePage.pageId === 'department-detail') {
        const d = DEPARTMENTS.find((x) => x.id === activePage.param);
        document.title = `${d ? d.name : 'Department'} | ${base}`;
      } else {
        document.title = `${PAGE_CATALOG[activePage.pageId].title} | ${base}`;
      }
    } else {
      document.title = `${base} | Institute of National Importance`;
    }
  }, [activePage, activeProgrammePage, activePeopleFilter, activeProfileId]);

  function changeFontSize(delta: -1 | 0 | 1) {
    setFontSize((prev) => (delta === 0 ? 16 : Math.min(20, Math.max(13, prev + delta * 2))));
  }

  function goHome() {
    setActiveProgrammePage(null);
    setActivePage(null);
    setActivePeopleFilter(null);
    setActiveProfileId(null);
    if (window.location.hash.startsWith('#/')) {
      window.history.pushState(null, '', '#/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigatePage(pageId: PageId, param?: string) {
    setActiveProgrammePage(null);
    setActivePeopleFilter(null);
    setActiveProfileId(null);
    setActivePage({ pageId, param });
    window.history.pushState(null, '', `#/page/${pageId}${param ? `/${param}` : ''}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateProgramme(level: ProgrammeLevel) {
    setActivePage(null);
    setActivePeopleFilter(null);
    setActiveProfileId(null);
    setActiveProgrammePage(level);
    window.history.pushState(null, '', `#/programme/${level}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigatePeople(filter: 'All' | PersonCategory = 'All') {
    setActivePage(null);
    setActiveProgrammePage(null);
    setActiveProfileId(null);
    setActivePeopleFilter(filter);
    const slug = filter === 'All' ? '' : `/${filter.toLowerCase()}`;
    window.history.pushState(null, '', `#/people${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateProfile(personId: string) {
    setActivePage(null);
    setActiveProgrammePage(null);
    setActivePeopleFilter(null);
    setActiveProfileId(personId);
    window.history.pushState(null, '', `#/profile/${encodeURIComponent(personId)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function scrollTo(selector: string) {
    if (
      activeProgrammePage !== null ||
      activePage !== null ||
      activePeopleFilter !== null ||
      activeProfileId !== null
    ) {
      setActiveProgrammePage(null);
      setActivePage(null);
      setActivePeopleFilter(null);
      setActiveProfileId(null);
      window.setTimeout(() => {
        document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function openDepartmentByIdOrCode(idOrCode: string) {
    const needle = idOrCode.toLowerCase();
    const match = DEPARTMENTS.find(
      (d) => d.id.toLowerCase() === needle || d.shortCode.toLowerCase() === needle
    );
    if (match) navigatePage('department-detail', match.id);
  }

  function openNoticeById(id: string) {
    const match =
      HAPPENING_NOTICES.find((n) => n.id === id) ??
      NOTICES.find((n) => n.id === id);
    if (match) setSelectedNotice(match);
  }

  function handleUtilityInfo(key: InfoModalKey) {
    if (key === 'sitemap') navigatePage('sitemap');
    else if (key === 'erp') navigatePage('erp');
    else if (key === 'rti') navigatePage('rti');
    else if (key === 'visit') navigatePage('visit');
    else if (key === 'about') navigatePage('about');
    else if (key === 'director') navigatePage('director');
    else if (key === 'vision') navigatePage('vision');
    else if (key === 'bog') navigatePage('bog');
    else if (key === 'placement') navigatePage('placements');
    else if (key === 'alumni') navigatePage('alumni');
    else setInfoKey(key);
  }

  function handleAction(action: SiteAction) {
    switch (action.kind) {
      case 'scroll':
        scrollTo(action.target);
        break;
      case 'department':
        openDepartmentByIdOrCode(action.id);
        break;
      case 'notice':
        openNoticeById(action.id);
        break;
      case 'noticeCategory':
        if (action.category === 'Tenders') navigatePage('tenders');
        else if (action.category === 'Jobs') navigatePage('jobs');
        else navigatePage('notices');
        break;
      case 'programme':
        navigateProgramme(action.level);
        break;
      case 'page':
        navigatePage(action.pageId, action.param);
        break;
      case 'quickAccess':
        navigatePage('directories');
        break;
      case 'search':
        setSearchOpen(true);
        break;
      case 'info':
        handleUtilityInfo(action.key);
        break;
      case 'gallery':
        setGalleryOpen(true);
        break;
      case 'people':
        navigatePeople(action.filter ?? 'All');
        break;
      case 'profile':
        navigateProfile(action.personId);
        break;
    }
  }

  function scrollRail(ref: React.RefObject<HTMLDivElement | null>, dir: -1 | 1) {
    ref.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  }

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      {/* GIGW 3.0 Mandatory Skip to Main Content Link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--navy)] focus:text-white focus:font-semibold focus:text-sm focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#F2C46D]"
      >
        Skip to main content
      </a>

      <UtilityBar
        theme={theme}
        onToggleDark={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onToggleContrast={() => setTheme((prev) => (prev === 'contrast' ? 'light' : 'contrast'))}
        fontSize={fontSize}
        onChangeFontSize={changeFontSize}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
        onOpenInfo={handleUtilityInfo}
      />

      <SiteHeader
        lang={lang}
        overlayHero={!activeProgrammePage && !activePage && activePeopleFilter === null && !activeProfileId}
        onAction={handleAction}
        onLogoClick={goHome}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {activeProfileId && findPersonById(activeProfileId) ? (
          <PersonProfilePage
            person={findPersonById(activeProfileId)!}
            onBackDirectory={() => navigatePeople('All')}
            onBackHome={goHome}
            onNavigatePage={navigatePage}
          />
        ) : activePeopleFilter !== null ? (
          <PeopleDirectoryPage
            key={activePeopleFilter}
            initialFilter={activePeopleFilter}
            onSelectProfile={navigateProfile}
            onBackHome={goHome}
            onNavigatePage={navigatePage}
          />
        ) : activeProgrammePage ? (
          <ProgrammePage
            level={activeProgrammePage}
            onChangeLevel={navigateProgramme}
            onBackHome={goHome}
            onOpenDepartment={openDepartmentByIdOrCode}
            onNavigateNotices={(cat) => {
              if (cat === 'Jobs') navigatePage('jobs');
              else navigatePage('notices');
            }}
            onOpenQuickAccess={() => navigatePage('directories')}
            onExploreCentres={() => navigatePage('departments')}
            onNavigatePage={navigatePage}
          />
        ) : activePage ? (
          <InstitutePage
            pageId={activePage.pageId}
            param={activePage.param}
            lang={lang}
            onBackHome={goHome}
            onNavigatePage={navigatePage}
            onSelectNotice={(n) => setSelectedNotice(n)}
            onOpenProfile={navigateProfile}
          />
        ) : (
          <>
            <HeroSection lang={lang} onAction={handleAction} />

            {/* Notices, Events & News Hub */}
            <WhatsHappening
              lang={lang}
              onSelectNotice={(n) => setSelectedNotice(n)}
              onViewAllNotices={() => navigatePage('notices')}
            />

            {/* About the Institute & Director's Desk */}
            <section id="about" className="py-5 sm:py-6 bg-[var(--bg)]">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="rounded-2xl bg-[var(--card)] border border-[#A12A2E]/22 dark:border-[#F2C46D]/20 border-t-[3px] border-t-[#A12A2E] p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center shadow-[0_6px_24px_-16px_rgba(161,42,46,0.16)]">
                <div className="lg:col-span-7">
                  <p className="text-sm font-semibold text-[var(--red)] mb-2">
                    {t('About the institute')}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[var(--link)] leading-tight">
                    {t('A national institute serving the region and the country')}
                  </h2>
                  <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[var(--ink)] max-w-2xl">
                    {t('Established in 1960 as one of the eighteen Regional Engineering Colleges and elevated to an Institute of National Importance under the NIT Act, NIT Srinagar runs undergraduate, postgraduate, and doctoral programmes across twelve departments and five centres on the banks of Dal Lake.')}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigatePage('about')}
                      className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#A12A2E] text-white hover:brightness-110 transition-all cursor-pointer"
                    >
                      {t('About NIT Srinagar')}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigatePage('vision')}
                      className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-[var(--card)] text-[var(--link)] border border-[var(--rule)] hover:bg-[var(--tint)] transition-colors cursor-pointer"
                    >
                      {t('Vision and mission')}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigatePage('bog')}
                      className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-[var(--card)] text-[var(--link)] border border-[var(--rule)] hover:bg-[var(--tint)] transition-colors cursor-pointer"
                    >
                      {t('Board of Governors')}
                    </button>
                  </div>
                </div>

                {/* Director's Desk Card */}
                <article className="lg:col-span-5 rounded-xl overflow-hidden bg-[var(--card)] border border-[var(--rule)]">
                  <div className="h-44 overflow-hidden relative bg-[var(--hdr)]">
                    <img
                      src={MEDIA.heroPoster}
                      alt="NIT Srinagar Directorate Block"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#23070A]/80 via-[#23070A]/25 to-transparent"
                    />
                    <div className="absolute bottom-3 left-5 right-5 flex items-center gap-3 text-white">
                      <PersonAvatar
                        name="Prof. Anurag Misra"
                        src="https://nitsri.ac.in/upload/director_profanuragmisra.jpg"
                        size="sm"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-lg leading-tight truncate">Prof. Anurag Misra</p>
                        <p className="text-xs text-[#F2C46D]">{t('Director, NIT Srinagar')}</p>
                      </div>
                      <span className="text-xs italic text-white/85 shrink-0 hidden sm:inline">{t('Director’s desk')}</span>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="font-serif text-[15px] leading-relaxed text-[var(--ink)]">
                      “{t('Welcome to NIT Srinagar, an institute of national importance serving the region for the past 6 decades. We firmly believe in nurturing a holistic learning environment built on inquiry, innovation, and ethics.')}”
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => navigateProfile('anurag-misra')}
                        className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--navy)] text-white hover:brightness-110 transition-all cursor-pointer"
                      >
                        {t('View Profile & CV')}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigatePage('director')}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--link)] hover:underline cursor-pointer"
                      >
                        <span>{t('Read the Director’s message →')}</span>
                      </button>
                    </div>
                  </div>
                </article>
              </div>
              </div>
            </section>

            {/* Programmes Explorer (UG / PG / PhD Tabs) */}
            <section
              id="programmes"
              className="py-5 sm:py-6 bg-[var(--bg)]"
            >
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="rounded-2xl bg-[var(--tint)] border border-[#A12A2E]/24 dark:border-[#F2C46D]/22 border-t-[3px] border-t-[#A12A2E] p-5 sm:p-7 shadow-[0_6px_24px_-16px_rgba(161,42,46,0.2)]">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
                  <div>
                    <p className="text-sm font-semibold text-[var(--red)] mb-1">
                      {t('Academics')}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--link)]">
                      {t('Programmes')}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleAction({
                        kind: 'programme',
                        level: programmeTab === 0 ? 'ug' : programmeTab === 1 ? 'pg' : 'phd',
                      })
                    }
                    className="text-sm font-semibold text-[var(--link)] hover:underline cursor-pointer"
                  >
                    {t('Open full programme guide')} →
                  </button>
                </div>

                <div
                  role="tablist"
                  aria-label="Programme levels"
                  className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--card)] border border-[var(--rule)] mb-5"
                >
                  {[t('Undergraduate'), t('Postgraduate'), t('Doctoral')].map((label, i) => {
                    const active = programmeTab === i;
                    return (
                      <button
                        key={label}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setProgrammeTab(i as 0 | 1 | 2)}
                        className={`px-4 py-2 rounded-md text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#A12A2E] text-white'
                            : 'text-[var(--mute)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {programmeTab === 0 && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-4 space-y-4">
                      <h3 className="text-xl font-bold text-[var(--ink)]">B.Tech</h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--mute)]">
                        {t('Four-year degree programmes admitted through JoSAA counselling.')}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleAction({ kind: 'programme', level: 'ug' })}
                        className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#A12A2E] text-white hover:brightness-110 transition-all cursor-pointer"
                      >
                        {t('Admissions 2026')}
                      </button>
                    </div>
                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {BTECH_DEPT_LINKS.map((dept) => (
                        <button
                          key={dept.id}
                          type="button"
                          onClick={() => openDepartmentByIdOrCode(dept.id)}
                          className="group flex items-center justify-between px-4 py-3.5 rounded-lg bg-[var(--card)] border border-[var(--rule)] hover:border-[var(--link)] text-left transition-colors cursor-pointer"
                        >
                          <span className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--link)]">
                            {dept.label}
                          </span>
                          <ArrowRight className="w-4 h-4 text-[var(--mute)] group-hover:text-[var(--link)] group-hover:translate-x-0.5 transition-all shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {programmeTab === 1 && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-4 space-y-4">
                      <h3 className="text-xl font-bold text-[var(--ink)]">
                        M.Tech, M.Sc. and MBA
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--mute)]">
                        {t('Specialisations offered by the engineering, science and management departments.')}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleAction({ kind: 'programme', level: 'pg' })}
                        className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#A12A2E] text-white hover:brightness-110 transition-all cursor-pointer"
                      >
                        {t('View admissions')}
                      </button>
                    </div>
                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {PG_DEPT_LINKS.map((dept) => (
                        <button
                          key={dept.id}
                          type="button"
                          onClick={() => openDepartmentByIdOrCode(dept.id)}
                          className="group flex items-center justify-between px-4 py-3.5 rounded-lg bg-[var(--card)] border border-[var(--rule)] hover:border-[var(--link)] text-left transition-colors cursor-pointer"
                        >
                          <span className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--link)]">
                            {dept.label}
                          </span>
                          <ArrowRight className="w-4 h-4 text-[var(--mute)] group-hover:text-[var(--link)] shrink-0" />
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => handleAction({ kind: 'programme', level: 'pg' })}
                        className="group flex items-center justify-between px-4 py-3.5 rounded-lg bg-[var(--card)] border border-[var(--rule)] hover:border-[var(--link)] text-left transition-colors cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--link)]">
                          M.Tech programmes
                        </span>
                        <ArrowRight className="w-4 h-4 text-[var(--mute)] group-hover:text-[var(--link)] shrink-0" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAction({ kind: 'programme', level: 'pg' })}
                        className="group flex items-center justify-between px-4 py-3.5 rounded-lg bg-[var(--card)] border border-[var(--rule)] hover:border-[var(--link)] text-left transition-colors cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--link)]">
                          Eligibility &amp; fee details
                        </span>
                        <ArrowRight className="w-4 h-4 text-[var(--mute)] group-hover:text-[var(--link)] shrink-0" />
                      </button>
                    </div>
                  </div>
                )}

                {programmeTab === 2 && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-4 space-y-4">
                      <h3 className="text-xl font-bold text-[var(--ink)]">Ph.D.</h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--mute)]">
                        {t('Doctoral research across every department, with departmental counselling each cycle.')}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleAction({ kind: 'programme', level: 'phd' })}
                        className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#A12A2E] text-white hover:brightness-110 transition-all cursor-pointer"
                      >
                        {t('Ph.D. admissions')}
                      </button>
                    </div>
                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { label: 'Ph.D. admissions 2026–27', action: { kind: 'notice' as const, id: 'nh2' } },
                        { label: 'Post-doctoral fellowships', action: { kind: 'programme' as const, level: 'phd' as const } },
                        { label: 'JRF / SRF positions', action: { kind: 'noticeCategory' as const, category: 'Jobs' as const } },
                        { label: 'Funded projects', action: { kind: 'department' as const, id: 'crf' } },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => handleAction(item.action)}
                          className="group flex items-center justify-between px-4 py-3.5 rounded-lg bg-[var(--card)] border border-[var(--rule)] hover:border-[var(--link)] text-left transition-colors cursor-pointer"
                        >
                          <span className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--link)]">
                            {item.label}
                          </span>
                          <ArrowRight className="w-4 h-4 text-[var(--mute)] group-hover:text-[var(--link)] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              </div>
            </section>

            {/* Student Corner Carousel */}
            <section id="student-corner" className="py-5 sm:py-6 bg-[var(--bg)]">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="rounded-2xl bg-[var(--card)] border border-[#A12A2E]/22 dark:border-[#F2C46D]/20 border-t-[3px] border-t-[#A12A2E]/85 p-5 sm:p-7 shadow-[0_6px_24px_-16px_rgba(161,42,46,0.16)]">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
                  <div>
                    <p className="text-sm font-semibold text-[var(--red)] mb-1">
                      {t('Student corner')}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--link)]">
                      {t('Everything a student needs, in one place')}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollRail(studentRailRef, -1)}
                      aria-label="Scroll student corner left"
                      className="w-9 h-9 rounded-full border border-[var(--rule)] bg-[var(--card)] inline-flex items-center justify-center text-[var(--ink)] hover:border-[var(--link)] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRail(studentRailRef, 1)}
                      aria-label="Scroll student corner right"
                      className="w-9 h-9 rounded-full border border-[var(--rule)] bg-[var(--card)] inline-flex items-center justify-center text-[var(--ink)] hover:border-[var(--link)] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div
                  ref={studentRailRef}
                  className="flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x"
                >
                  {STUDENT_CORNER_ITEMS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleAction(item.action)}
                      className="group w-[240px] shrink-0 snap-start text-left p-5 rounded-xl bg-[var(--card)] border border-[var(--rule)] hover:border-[var(--link)] flex flex-col justify-between transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-lg bg-[var(--tint)] inline-flex items-center justify-center mb-4">
                          <StudentIcon iconKey={item.iconKey} />
                        </div>
                        <h3 className="text-base font-bold text-[var(--ink)] group-hover:text-[var(--link)]">
                          {t(item.label)}
                        </h3>
                        <p className="text-xs sm:text-sm text-[var(--mute)] mt-1.5 leading-relaxed">
                          {t(item.description)}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--link)]">
                        {t('Open →')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              </div>
            </section>

            {/* Research & Partnerships Carousel */}
            <section
              id="research"
              className="py-5 sm:py-6 bg-[var(--bg)]"
            >
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="rounded-2xl bg-[var(--tint)] border border-[#A12A2E]/24 dark:border-[#F2C46D]/22 border-t-[3px] border-t-[#A12A2E] p-5 sm:p-7 shadow-[0_6px_24px_-16px_rgba(161,42,46,0.2)]">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
                  <div>
                    <p className="text-sm font-semibold text-[var(--red)] mb-1">
                      {t('Research & outreach')}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--link)]">
                      {t('Research and partnerships')}
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigatePeople('All')}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--card)] border border-[var(--rule)] text-[var(--link)] hover:border-[var(--link)] transition-colors cursor-pointer"
                    >
                      Faculty &amp; Profiles
                    </button>
                    <button
                      type="button"
                      onClick={() => navigatePage('publications')}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--navy)] text-white hover:brightness-110 transition-all cursor-pointer"
                    >
                      Publications
                    </button>
                    <button
                      type="button"
                      onClick={() => navigatePage('patents')}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--card)] border border-[var(--rule)] text-[var(--link)] hover:border-[var(--link)] transition-colors cursor-pointer"
                    >
                      Patents
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRail(researchRailRef, -1)}
                      aria-label="Scroll research left"
                      className="w-9 h-9 rounded-full border border-[var(--rule)] bg-[var(--card)] inline-flex items-center justify-center text-[var(--ink)] hover:border-[var(--link)] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRail(researchRailRef, 1)}
                      aria-label="Scroll research right"
                      className="w-9 h-9 rounded-full border border-[var(--rule)] bg-[var(--card)] inline-flex items-center justify-center text-[var(--ink)] hover:border-[var(--link)] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div
                  ref={researchRailRef}
                  className="flex gap-5 overflow-x-auto no-scrollbar pb-2 snap-x"
                >
                  {RESEARCH_CARDS.map((card) => (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => handleAction(card.action)}
                      className="group w-[300px] shrink-0 snap-start text-left rounded-xl overflow-hidden bg-[var(--card)] border border-[var(--rule)] hover:border-[var(--link)] flex flex-col transition-colors cursor-pointer"
                    >
                      <div className="h-40 overflow-hidden bg-[var(--bg)]">
                        <img
                          src={card.image}
                          alt={card.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-base font-bold text-[var(--ink)] group-hover:text-[var(--link)]">
                            {t(card.title)}
                          </h3>
                          <p className="text-sm text-[var(--mute)] mt-1.5 leading-relaxed">
                            {t(card.description)}
                          </p>
                        </div>
                        <span className="mt-4 inline-flex items-center text-xs font-semibold text-[var(--link)]">
                          {t('Explore →')}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              </div>
            </section>

            {/* Student Achievements */}
            <section id="achievements" className="py-5 sm:py-6 bg-[var(--bg)]">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="rounded-2xl bg-[var(--card)] border border-[#A12A2E]/22 dark:border-[#F2C46D]/20 border-t-[3px] border-t-[#A12A2E]/85 p-5 sm:p-7 shadow-[0_6px_24px_-16px_rgba(161,42,46,0.16)]">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
                  <div>
                    <p className="text-sm font-semibold text-[var(--red)] mb-1">
                      {t('Student achievements')}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--link)]">
                      {t('Making the institute proud')}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setGalleryOpen(true)}
                    className="text-sm font-semibold text-[var(--link)] hover:underline cursor-pointer"
                  >
                    {t('Photo gallery')} →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {ACHIEVEMENTS_CARDS.map((card) => (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => setGalleryOpen(true)}
                      className="group text-left p-6 rounded-xl bg-[var(--card)] border border-[var(--rule)] hover:border-[var(--link)] transition-colors cursor-pointer"
                    >
                      <div className="w-11 h-11 rounded-lg bg-[var(--tint)] inline-flex items-center justify-center mb-4">
                        <AchievementIcon title={card.title} />
                      </div>
                      <h3 className="text-base font-bold text-[var(--ink)] group-hover:text-[var(--link)]">
                        {t(card.title)}
                      </h3>
                      <p className="text-sm text-[var(--mute)] mt-1.5 leading-relaxed">
                        {t(card.description)}
                      </p>
                      <p className="text-xs text-[var(--red)] font-medium mt-4">
                        {card.metric}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
              </div>
            </section>

            {/* Training & Placements */}
            <section
              id="placements"
              className="py-5 sm:py-6 bg-[var(--bg)]"
            >
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="rounded-2xl bg-[var(--card)] border border-[#A12A2E]/22 dark:border-[#F2C46D]/20 border-t-[3px] border-t-[#A12A2E] p-5 sm:p-7 shadow-[0_6px_24px_-16px_rgba(161,42,46,0.18)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
                  <div className="lg:col-span-7">
                    <p className="text-sm font-semibold text-[var(--red)] mb-1">
                      {t('Training & placements')}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--link)]">
                      {t('Work with the next generation of engineers')}
                    </h2>
                    <p className="mt-3 text-[15px] text-[var(--mute)] max-w-2xl leading-relaxed">
                      {t('Recruiters, internship hosts and industry partners connect with students through the Training & Placement Cell.')}
                    </p>
                  </div>
                  <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3 lg:pt-6">
                    <button
                      type="button"
                      onClick={() => navigatePage('placements')}
                      className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#A12A2E] text-white hover:brightness-110 transition-all cursor-pointer"
                    >
                      {t('Training & Placement Cell')}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAction({ kind: 'noticeCategory', category: 'Jobs' })}
                      className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-[var(--bg)] text-[var(--link)] border border-[var(--rule)] hover:bg-[var(--tint)] transition-colors cursor-pointer"
                    >
                      {t('Placement notifications')}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {PLACEMENT_CARDS.map((card) => (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => handleAction(card.action)}
                      className="group text-left p-6 rounded-xl bg-[var(--bg)] border border-[var(--rule)] hover:border-[var(--link)] flex flex-col justify-between transition-colors cursor-pointer"
                    >
                      <div>
                        <h3 className="text-lg font-bold text-[var(--ink)] group-hover:text-[var(--link)]">
                          {t(card.title)}
                        </h3>
                        <p className="text-sm text-[var(--mute)] mt-1.5">
                          {t(card.description)}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--link)]">
                        Connect <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              </div>
            </section>

            {/* Campus Life Split & Aerial Photo Mosaic */}
            <section
              id="campus-life"
              className="py-5 sm:py-6 pb-8 bg-[var(--bg)]"
            >
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="rounded-2xl bg-[var(--tint)] border border-[#A12A2E]/24 dark:border-[#F2C46D]/22 border-t-[3px] border-t-[#A12A2E] p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center shadow-[0_6px_24px_-16px_rgba(161,42,46,0.2)]">
                <div className="lg:col-span-5">
                  <p className="text-sm font-semibold text-[var(--red)] mb-1">
                    {t('The campus experience')}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[var(--link)]">
                    {t('Campus life')}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink)]">
                    {t('Hostels, sports, clubs and the library on the Hazratbal campus by the Dal Lake: life at NIT Srinagar beyond the classroom.')}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {[
                      'Hostels',
                      'Sports & gymkhana',
                      'Clubs & societies',
                      'Health centre',
                      'Library',
                      'Guest house',
                    ].map((label) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => {
                          if (label === 'Hostels') navigatePage('hostels');
                          else if (label === 'Sports & gymkhana') navigatePage('sports');
                          else if (label === 'Clubs & societies') navigatePage('clubs');
                          else if (label === 'Health centre') navigatePage('medical');
                          else if (label === 'Library') navigatePage('library');
                          else navigatePage('guest-house');
                        }}
                        className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--card)] border border-[var(--rule)] text-[var(--ink)] hover:border-[var(--link)] hover:text-[var(--link)] transition-colors cursor-pointer"
                      >
                        {t(label)}
                      </button>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-4">
                    <button
                      type="button"
                      onClick={() => setGalleryOpen(true)}
                      className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#A12A2E] text-white hover:brightness-110 transition-all cursor-pointer"
                    >
                      {t('Photo gallery')}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigatePage('visit')}
                      className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-[var(--card)] text-[var(--link)] border border-[var(--rule)] hover:bg-[var(--bg)] transition-colors cursor-pointer"
                    >
                      {t('Visit the campus')}
                    </button>
                  </div>
                </div>

                {/* Real Aerial NIT Srinagar Campus Mosaic */}
                <div className="lg:col-span-7 grid grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setGalleryOpen(true)}
                    className="col-span-2 overflow-hidden rounded-xl border border-[var(--rule)] group cursor-pointer"
                  >
                    <img
                      src={MEDIA.campus2}
                      alt="Aerial view of NIT Srinagar academic blocks overlooking Dal Lake"
                      referrerPolicy="no-referrer"
                      className="w-full h-56 sm:h-64 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setGalleryOpen(true)}
                    className="overflow-hidden rounded-xl border border-[var(--rule)] group cursor-pointer"
                  >
                    <img
                      src={MEDIA.campus1}
                      alt="NIT Srinagar hostels and green courtyards"
                      referrerPolicy="no-referrer"
                      className="w-full h-36 sm:h-44 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setGalleryOpen(true)}
                    className="overflow-hidden rounded-xl border border-[var(--rule)] group cursor-pointer"
                  >
                    <img
                      src={MEDIA.campus3}
                      alt="Main Faculty Block and central fountain at NIT Srinagar"
                      referrerPolicy="no-referrer"
                      className="w-full h-36 sm:h-44 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </button>
                </div>
              </div>
              </div>
            </section>

            {/* Crimson 3-Column Call-to-Action Band */}
            <section className="bg-[#741E21] text-white">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15">
                {[
                  {
                    title: 'Admissions 2026',
                    desc: 'Programmes, eligibility and JoSAA counselling',
                    action: { kind: 'programme' as const, level: 'ug' as const },
                  },
                  {
                    title: 'Visit the campus',
                    desc: 'Directions to Hazratbal, Srinagar',
                    action: { kind: 'info' as const, key: 'visit' as const },
                  },
                  {
                    title: 'Alumni and industry',
                    desc: 'Connect, collaborate and give back',
                    action: { kind: 'info' as const, key: 'alumni' as const },
                  },
                ].map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => handleAction(item.action)}
                    className="group text-left py-5 md:px-7 first:md:pl-0 last:md:pr-0 flex items-center justify-between gap-4 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="font-bold text-lg text-white">{t(item.title)}</p>
                      <p className="text-sm text-[#F1E4E1]/85 mt-0.5">{t(item.desc)}</p>
                    </div>
                    <span className="text-xl text-[#F2C46D] group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      {/* Rich 6-Column Institutional Footer */}
      <footer className="bg-[var(--footer-bg)] text-[var(--footer-ink)]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center gap-3">
              <NitEmblem className="w-10 h-10 shrink-0" />
              <span className="font-bold text-base leading-tight text-white">
                National Institute of Technology Srinagar
              </span>
            </div>
            <p className="text-xs text-[var(--footer-mute)]">
              Est. 1960 · Institute of National Importance
            </p>
            <p className="text-sm text-[var(--footer-mute)] leading-relaxed">
              Hazratbal, Srinagar 190006, J&amp;K, India
              <br />
              0194-242-2032
            </p>
            <a
              href="mailto:registrar@nitsri.ac.in"
              className="inline-block text-sm text-[#F2C46D] hover:underline"
            >
              registrar@nitsri.ac.in
            </a>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F2C46D] mb-3">
                  {t(col.heading)}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() => handleAction(link.action)}
                        className="text-xs sm:text-[13px] text-[var(--footer-mute)] hover:text-white transition-colors text-left cursor-pointer"
                      >
                        {t(link.label)}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--footer-rule)]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-4 space-y-3 text-xs text-[var(--footer-mute)]">
            {/* GIGW 3.0 Mandatory Policy Navigation */}
            <nav aria-label="Website compliance and policies" className="flex flex-wrap gap-x-4 gap-y-1.5">
              <button type="button" onClick={() => navigatePage('website-policies')} className="hover:text-white hover:underline cursor-pointer">
                Website Policies
              </button>
              <button type="button" onClick={() => navigatePage('website-policies')} className="hover:text-white hover:underline cursor-pointer">
                Privacy Policy
              </button>
              <button type="button" onClick={() => navigatePage('website-policies')} className="hover:text-white hover:underline cursor-pointer">
                Copyright Policy
              </button>
              <button type="button" onClick={() => navigatePage('website-policies')} className="hover:text-white hover:underline cursor-pointer">
                Hyperlinking Policy
              </button>
              <button type="button" onClick={() => navigatePage('website-policies')} className="hover:text-white hover:underline cursor-pointer">
                Terms &amp; Disclaimer
              </button>
              <button type="button" onClick={() => navigatePage('accessibility')} className="hover:text-white hover:underline cursor-pointer">
                Accessibility Statement
              </button>
              <button type="button" onClick={() => navigatePage('accessibility')} className="hover:text-white hover:underline cursor-pointer">
                Screen Reader Access
              </button>
              <button type="button" onClick={() => navigatePage('feedback')} className="hover:text-white hover:underline cursor-pointer">
                Feedback
              </button>
              <button type="button" onClick={() => navigatePage('rti')} className="hover:text-white hover:underline cursor-pointer">
                RTI
              </button>
              <button type="button" onClick={() => navigatePage('visit')} className="hover:text-white hover:underline cursor-pointer">
                Help
              </button>
              <button type="button" onClick={() => navigatePage('sitemap')} className="hover:text-white hover:underline cursor-pointer">
                Sitemap
              </button>
            </nav>

            {/* GIGW 3.0 Mandatory Ownership, Review Date & National Portal Badge */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pt-2 border-t border-[var(--footer-rule)] text-[11px]">
              <p>
                © 2026 National Institute of Technology Srinagar · Content Owned by NIT Srinagar · Web Information Manager:{' '}
                <a href={`mailto:${WIM_CONTACT.email}`} className="text-[#F2C46D] hover:underline">
                  {WIM_CONTACT.email}
                </a>
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="tabular-nums">Last Updated: {LAST_SITE_UPDATED}</span>
                <a
                  href="https://www.india.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F2C46D] font-semibold hover:underline"
                >
                  National Portal of India ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 w-10 h-10 rounded-full bg-[#A12A2E] text-white shadow-lg hover:brightness-110 inline-flex items-center justify-center transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Interactive Modals & Drawers */}
      <QuickAccessDrawer
        open={quickAccessOpen}
        initialCategory={quickAccessCategory}
        onClose={() => setQuickAccessOpen(false)}
        onSelectNotice={(n) => setSelectedNotice(n)}
        onSelectDepartment={(d) => setSelectedDepartment(d)}
        onScrollTo={scrollTo}
      />
      <NoticeModal notice={selectedNotice} onClose={() => setSelectedNotice(null)} />
      <DepartmentDrawer department={selectedDepartment} onClose={() => setSelectedDepartment(null)} />
      <SearchOverlay
        open={searchOpen}
        lang={lang}
        onClose={() => setSearchOpen(false)}
        onAction={handleAction}
      />
      <InfoModal
        infoKey={infoKey}
        galleryOpen={galleryOpen}
        onClose={() => {
          setInfoKey(null);
          setGalleryOpen(false);
        }}
        onAction={handleAction}
      />
    </div>
  );
}
