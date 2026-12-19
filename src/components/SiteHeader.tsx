import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import {
  SITE_MENUS,
  TICKER_UPDATES,
  translate,
  type SiteAction,
} from '../data/siteContent';

interface SiteHeaderProps {
  lang: 'en' | 'hi';
  overlayHero?: boolean;
  onAction: (action: SiteAction) => void;
  onLogoClick: () => void;
  onOpenSearch: () => void;
}

export function NitEmblem({
  className = 'w-11 h-11',
  ink = 'light',
}: {
  className?: string;
  ink?: 'light' | 'dark';
}) {
  const mainStroke = ink === 'light' ? '#FFFFFF' : '#A12A2E';
  const accentStroke = ink === 'light' ? '#F2C46D' : '#C98A1B';
  const subStroke = ink === 'light' ? '#FFFFFF' : '#741E21';
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <circle cx="50" cy="50" r="46" fill="none" stroke={mainStroke} strokeWidth="2.4" strokeOpacity="0.95" />
      <circle cx="50" cy="50" r="40" stroke={accentStroke} strokeWidth="2" />
      <circle cx="50" cy="50" r="32" stroke={subStroke} strokeWidth="1.2" strokeOpacity="0.6" />
      {/* Subtle stylized Himalayan peaks & Dal Lake waves */}
      <path
        d="M27 56L40 37L49 49L57 34L73 56"
        stroke={mainStroke}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 63Q39 58 50 63T72 63"
        stroke={accentStroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M34 70Q42 66 50 70T66 70"
        stroke={subStroke}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <text
        x="50"
        y="29"
        textAnchor="middle"
        fill={mainStroke}
        fontSize="10"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="1.5"
      >
        NIT
      </text>
      <text
        x="50"
        y="82"
        textAnchor="middle"
        fill={accentStroke}
        fontSize="7.2"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="1.2"
      >
        SRINAGAR
      </text>
    </svg>
  );
}

export function SiteHeader({
  lang,
  overlayHero = true,
  onAction,
  onLogoClick,
  onOpenSearch,
}: SiteHeaderProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('academics');
  const [tickerPaused, setTickerPaused] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const t = (s: string) => translate(s, lang);
  const activeMenu = SITE_MENUS.find((m) => m.id === openMenuId && m.columns) ?? null;
  const isSolidMaroon = !overlayHero || pastHero;

  useEffect(() => {
    function handleScroll() {
      setPastHero(window.scrollY > 100);
    }
    handleScroll();
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenMenuId(null);
        setMobileOpen(false);
      }
    }
    function handleOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, []);

  function runAction(action: SiteAction) {
    setOpenMenuId(null);
    setMobileOpen(false);
    onAction(action);
  }

  return (
    <>
      {/* Scrolling Updates Ticker Strip — placed cleanly above the floating transparent header */}
      <div className="bg-[var(--tint)] border-b border-[var(--rule)] relative z-30">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-9 flex items-center gap-3 overflow-hidden">
          <span className="text-[10px] font-semibold uppercase tracking-wider bg-[#A12A2E] text-white px-2 py-0.5 rounded shrink-0">
            {t('Updates')}
          </span>
          <div className="marquee-wrap flex-1 overflow-hidden">
            <div className={`animate-marquee-x gap-10 ${tickerPaused ? 'is-paused' : ''}`}>
              {[...TICKER_UPDATES, ...TICKER_UPDATES].map((item, idx) => (
                <button
                  key={`${item.text}-${idx}`}
                  type="button"
                  onClick={() => runAction(item.action)}
                  className="text-xs text-[var(--ink)] hover:text-[var(--link)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t(item.text)}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTickerPaused((p) => !p)}
            aria-label={tickerPaused ? 'Play updates' : 'Pause updates'}
            className="text-[11px] font-medium text-[var(--link)] border border-[var(--rule)] bg-[var(--card)] px-2 py-0.5 rounded hover:bg-[var(--bg)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {tickerPaused ? t('Play') : t('Pause')}
          </button>
        </div>
      </div>

      <header
        ref={headerRef}
        onMouseLeave={() => setOpenMenuId(null)}
        className={`sticky top-0 z-40 transition-all duration-300 text-white ${
          overlayHero ? '-mb-[66px]' : ''
        } ${
          isSolidMaroon
            ? 'bg-[var(--navy)] border-b border-white/15 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.38)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-[66px] flex items-center justify-between gap-4">
          {/* Brand Emblem + Wordmark — transparent at top over hero, solid maroon header when scrolled */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setOpenMenuId(null);
              setMobileOpen(false);
              onLogoClick();
            }}
            className="flex items-center gap-3 shrink-0 group bg-transparent focus-visible:outline-none"
          >
            <NitEmblem
              ink="light"
              className={`w-11 h-11 shrink-0 transition-transform duration-200 group-hover:scale-[1.03] ${
                isSolidMaroon ? '' : 'drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]'
              }`}
            />
            <span className="flex flex-col leading-tight bg-transparent">
              <span
                className={`text-[11px] font-medium hidden sm:block text-white/95 transition-all ${
                  isSolidMaroon ? '' : 'drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)]'
                }`}
              >
                राष्ट्रीय प्रौद्योगिकी संस्थान श्रीनगर
              </span>
              <span
                className={`font-bold text-[15px] whitespace-nowrap tracking-tight text-white transition-all ${
                  isSolidMaroon ? '' : 'drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]'
                }`}
              >
                <span className="hidden 2xl:inline">
                  {lang === 'en' ? 'National Institute of Technology Srinagar' : 'राष्ट्रीय प्रौद्योगिकी संस्थान श्रीनगर'}
                </span>
                <span className="2xl:hidden">
                  {lang === 'en' ? 'NIT Srinagar' : 'एनआईटी श्रीनगर'}
                </span>
              </span>
            </span>
          </a>

          {/* Primary Single-Line Navigation (maroon capsule over hero, seamless on solid maroon sticky bar) */}
          <nav
            aria-label="Primary navigation"
            className={`hidden lg:flex items-center gap-0.5 px-1.5 py-1 rounded-full transition-all duration-300 ${
              isSolidMaroon
                ? 'bg-transparent border border-transparent shadow-none'
                : 'bg-[var(--navy)] border border-white/20 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.35)]'
            }`}
          >
            {SITE_MENUS.map((menu) => {
              const isOpen = openMenuId === menu.id;
              if (!menu.columns && menu.action) {
                return (
                  <button
                    key={menu.id}
                    type="button"
                    onClick={() => runAction(menu.action!)}
                    className="px-2.5 xl:px-3 py-1.5 rounded-full text-[13px] font-medium text-white bg-transparent border border-transparent hover:bg-white/18 hover:border-white/30 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t(menu.label)}
                  </button>
                );
              }
              return (
                <button
                  key={menu.id}
                  type="button"
                  aria-expanded={isOpen}
                  onMouseEnter={() => setOpenMenuId(menu.id)}
                  onClick={() => setOpenMenuId(isOpen ? null : menu.id)}
                  className={`inline-flex items-center gap-0.5 px-2.5 xl:px-3 py-1.5 rounded-full text-[13px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer border ${
                    isOpen
                      ? 'bg-white/22 text-white border-[#F2C46D]/75'
                      : 'text-white bg-transparent border-transparent hover:bg-white/18 hover:border-white/30'
                  }`}
                >
                  <span>{t(menu.label)}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180 text-[#F2C46D]' : 'opacity-80'}`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Search & Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Open search"
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-full border text-sm text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSolidMaroon
                  ? 'border-white/35 bg-white/12 hover:bg-white/22'
                  : 'border-white/40 bg-black/25 backdrop-blur-sm hover:bg-black/40'
              }`}
            >
              <Search className="w-4 h-4 shrink-0" />
              <span className="hidden 2xl:inline">{lang === 'en' ? 'Search' : 'खोजें'}</span>
              <kbd
                className={`hidden 2xl:inline text-[11px] font-mono px-1.5 py-0.5 rounded border text-white/90 ${
                  isSolidMaroon
                    ? 'bg-black/20 border-white/25'
                    : 'bg-black/30 border-white/25'
                }`}
              >
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border text-white transition-colors cursor-pointer ${
                isSolidMaroon
                  ? 'border-white/35 bg-white/12 hover:bg-white/22'
                  : 'border-white/40 bg-black/25 hover:bg-black/40'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Panel — Frosted Glass */}
        {activeMenu && activeMenu.columns && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-[#1C0A0D]/76 backdrop-blur-2xl border-b border-white/18 shadow-[0_24px_50px_-16px_rgba(0,0,0,0.48)] text-white">
            <div className="max-w-[1240px] mx-auto px-6 py-7 grid grid-cols-12 gap-8 items-start">
              <div
                className={`col-span-9 grid gap-8 ${
                  activeMenu.columns.length >= 3 ? 'grid-cols-3' : 'grid-cols-2'
                }`}
              >
                {activeMenu.columns.map((col) => (
                  <div key={col.heading}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C46D] mb-2.5 pb-2 border-b border-white/18">
                      {t(col.heading)}
                    </p>
                    <ul className="space-y-0.5">
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <button
                            type="button"
                            onClick={() => runAction(link.action)}
                            className="w-full text-left py-1.5 px-2.5 -mx-2.5 rounded-lg text-sm text-white/92 hover:bg-white/14 hover:text-[#F2C46D] transition-colors cursor-pointer"
                          >
                            {t(link.label)}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {activeMenu.featured && (
                <aside className="col-span-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/18 p-5">
                  <p className="font-semibold text-base text-white">
                    {t(activeMenu.featured.title)}
                  </p>
                  <p className="text-sm text-white/80 leading-relaxed mt-1.5 mb-4">
                    {t(activeMenu.featured.description)}
                  </p>
                  <button
                    type="button"
                    onClick={() => runAction(activeMenu.featured!.action)}
                    className="inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-semibold bg-[#A12A2E] text-white border border-[#F2C46D]/45 hover:brightness-110 transition-all cursor-pointer"
                  >
                    {t(activeMenu.featured.ctaLabel)}
                  </button>
                </aside>
              )}
            </div>
          </div>
        )}

        {/* Mobile Drawer — Frosted Glass */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/15 bg-[#1C0A0D]/88 backdrop-blur-2xl text-white max-h-[78vh] overflow-y-auto px-4 sm:px-6 py-4">
            <div className="space-y-1">
              {SITE_MENUS.map((menu) => {
                if (!menu.columns && menu.action) {
                  return (
                    <button
                      key={menu.id}
                      type="button"
                      onClick={() => runAction(menu.action!)}
                      className="w-full min-h-[44px] text-left py-2 border-b border-white/15 font-medium text-white hover:text-[#F2C46D] cursor-pointer"
                    >
                      {t(menu.label)}
                    </button>
                  );
                }
                const expanded = mobileExpanded === menu.id;
                return (
                  <div key={menu.id} className="border-b border-white/15">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : menu.id)}
                      aria-expanded={expanded}
                      className="w-full min-h-[44px] flex items-center justify-between py-2 font-medium text-white cursor-pointer"
                    >
                      <span>{t(menu.label)}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-white/75 transition-transform ${expanded ? 'rotate-180 text-[#F2C46D]' : ''}`}
                      />
                    </button>
                    {expanded && menu.columns && (
                      <div className="pb-4 pt-1 space-y-4">
                        {menu.columns.map((col) => (
                          <div key={col.heading}>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F2C46D] mb-1.5">
                              {t(col.heading)}
                            </p>
                            <ul className="space-y-1">
                              {col.links.map((link) => (
                                <li key={link.label}>
                                  <button
                                    type="button"
                                    onClick={() => runAction(link.action)}
                                    className="w-full min-h-[38px] text-left text-sm text-white/90 hover:text-[#F2C46D] cursor-pointer"
                                  >
                                    {t(link.label)}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
