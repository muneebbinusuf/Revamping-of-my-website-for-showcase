import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  GraduationCap,
  LayoutGrid,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
} from 'lucide-react';
import {
  CALENDAR_EVENTS,
  GLANCE_STATS,
  MEDIA,
  QUICK_TILES,
  translate,
  type SiteAction,
} from '../data/siteContent';
import { CAMPUS_COORDS } from '../data/pageCatalog';

interface HeroSectionProps {
  lang: 'en' | 'hi';
  onAction: (action: SiteAction) => void;
}

function QuickTileIcon({ iconKey }: { iconKey: string }) {
  const cls = 'w-5 h-5 text-[var(--link)]';
  switch (iconKey) {
    case 'admissions':
      return <GraduationCap className={cls} />;
    case 'erp':
      return <LayoutGrid className={cls} />;
    case 'notices':
      return <Mail className={cls} />;
    case 'tenders':
      return <FileText className={cls} />;
    case 'jobs':
      return <Briefcase className={cls} />;
    default:
      return <Phone className={cls} />;
  }
}

export function HeroSection({ lang, onAction }: HeroSectionProps) {
  const t = (s: string) => translate(s, lang);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPlaying, setVideoPlaying] = useState(true);

  const today = useMemo(() => new Date(), []);
  const [calYear, setCalYear] = useState(2026);
  const [calMonth, setCalMonth] = useState(11); // December 2026

  // Animated stats
  const [statsReady, setStatsReady] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm && videoRef.current) {
      videoRef.current.pause();
      setVideoPlaying(false);
    }
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStatsReady(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function toggleVideo() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setVideoPlaying(true);
    } else {
      v.pause();
      setVideoPlaying(false);
    }
  }

  function shiftMonth(delta: number) {
    const d = new Date(calYear, calMonth + delta, 1);
    setCalYear(d.getFullYear());
    setCalMonth(d.getMonth());
  }

  const locale = lang === 'hi' ? 'hi-IN' : 'en-IN';
  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(new Date(calYear, calMonth, 1));

  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { weekday: 'narrow' }).format(new Date(2023, 0, 1 + i))
  );

  const firstDayOfWeek = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);

  const eventMap = useMemo(() => {
    const map = new Map<string, string>();
    CALENDAR_EVENTS.forEach((ev) => map.set(ev.date, ev.title));
    return map;
  }, []);

  const upcomingEvents = CALENDAR_EVENTS.slice(0, 2);

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--hdr)] text-white min-h-[580px] sm:min-h-[620px] lg:min-h-[660px] lg:h-[min(calc(100svh-68px),780px)] flex items-center">
        {/* Ambient Aerial Campus Video — wider 16:9 framing for clearer, zoomed-out shots */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={MEDIA.heroPoster}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-[center_42%]"
        >
          <source src={MEDIA.heroVideo} type="video/mp4" />
        </video>

        {/* Light Neutral Contrast Scrim (zero maroon tint) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/48 via-black/18 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/36 via-transparent to-black/28"
        />

        {/* Video Play/Pause Affordance */}
        <button
          type="button"
          onClick={toggleVideo}
          aria-label={videoPlaying ? 'Pause background video' : 'Play background video'}
          className="absolute bottom-14 right-5 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 border border-white/30 text-white backdrop-blur-sm transition-colors cursor-pointer"
        >
          {videoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>

        {/* Main Hero Grid (extra top padding clears transparent floating header) */}
        <div className="relative z-10 w-full max-w-[1240px] mx-auto px-4 sm:px-6 pt-24 pb-16 lg:pt-28 lg:pb-18 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-8 max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wider text-[#F2C46D] mb-3 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              {t('Est. 1960 · Institute of National Importance')}
            </p>
            <h1
              className="font-bold text-white leading-[1.08] tracking-[-0.02em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.65rem)' }}
            >
              {t('Engineering education at the foot of the Himalaya')}
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-white max-w-xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
              {t('Undergraduate, postgraduate and doctoral programmes on the Hazratbal campus, beside the Dal Lake.')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onAction({ kind: 'programme', level: 'ug' })}
                className="px-6 py-3 rounded-lg text-sm font-semibold bg-[#A12A2E] text-white hover:bg-[#892226] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t('Admissions 2026')}
              </button>
              <button
                type="button"
                onClick={() => onAction({ kind: 'page', pageId: 'about' })}
                className="px-6 py-3 rounded-lg text-sm font-semibold bg-white/12 text-white border border-white/40 hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t('Explore the institute')}
              </button>
            </div>
          </div>

          {/* Right Widget Column: NIRF #73 + Campus Map side-by-side above Mini Academic Calendar */}
          <aside
            id="hero-calendar"
            aria-label="NIRF ranking, campus map and calendar"
            className="lg:col-span-4 w-full max-w-sm lg:ml-auto space-y-2.5"
          >
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="https://www.nirfindia.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between px-3 py-2.5 rounded-xl bg-[#A12A2E]/95 border border-[#F2C46D]/45 text-white hover:bg-[#8C2327] transition-colors"
              >
                <div className="flex items-start justify-between gap-1">
                  <span className="text-2xl font-extrabold text-[#F2C46D] tabular-nums leading-none">
                    #73
                  </span>
                  <ExternalLink className="w-3 h-3 text-[#F2C46D]/85 shrink-0 mt-0.5" />
                </div>
                <div className="mt-1.5 leading-tight">
                  <span className="block text-[10px] uppercase tracking-wider text-white/75">
                    NIRF 2025
                  </span>
                  <span className="block text-xs font-semibold text-white">
                    {t('Engineering')}
                  </span>
                </div>
              </a>

              <div className="flex flex-col justify-between px-3 py-2.5 rounded-xl bg-[#1F0B0E]/82 backdrop-blur-md border border-[#F2C46D]/40 text-white hover:border-[#F2C46D]/75 transition-colors">
                <div className="flex items-start justify-between gap-1">
                  <button
                    type="button"
                    onClick={() => onAction({ kind: 'page', pageId: 'visit' })}
                    aria-label="View campus map and directions"
                    className="w-7 h-7 rounded-full bg-[#A12A2E] border border-[#F2C46D]/60 inline-flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#F2C46D]" />
                  </button>
                  <a
                    href={CAMPUS_COORDS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open NIT Srinagar in Google Maps"
                    className="text-[#F2C46D]/90 hover:text-[#F2C46D] mt-0.5"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => onAction({ kind: 'page', pageId: 'visit' })}
                  className="mt-1.5 text-left leading-tight cursor-pointer group"
                >
                  <span className="block text-[10px] uppercase tracking-wider text-[#F2C46D]">
                    Campus Map
                  </span>
                  <span className="block text-xs font-semibold text-white group-hover:underline truncate">
                    Hazratbal, SXR
                  </span>
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-[#1F0B0E]/82 backdrop-blur-md border border-white/20 p-4 text-white">
              <div className="flex items-center justify-between mb-3">
                <button
                  type="button"
                  onClick={() => shiftMonth(-1)}
                  aria-label="Previous month"
                  className="w-7 h-7 rounded-md inline-flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold capitalize">{monthLabel}</span>
                <button
                  type="button"
                  onClick={() => shiftMonth(1)}
                  aria-label="Next month"
                  className="w-7 h-7 rounded-md inline-flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-y-1 text-center text-[11px]">
                {weekdays.map((w, i) => (
                  <span key={`${w}-${i}`} className="font-semibold text-white/60 pb-1">
                    {w}
                  </span>
                ))}
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <span key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }, (_, i) => {
                  const day = i + 1;
                  const key = `${calYear}-${pad(calMonth + 1)}-${pad(day)}`;
                  const evTitle = eventMap.get(key);
                  const isToday =
                    day === today.getDate() &&
                    calMonth === today.getMonth() &&
                    calYear === today.getFullYear();
                  return (
                    <span
                      key={key}
                      title={evTitle}
                      className={`mx-auto w-7 h-7 rounded-full inline-flex items-center justify-center tabular-nums transition-colors ${
                        evTitle
                          ? 'bg-[#C98A1B] text-[#1F1416] font-bold'
                          : isToday
                          ? 'border border-[#F2C46D] text-[#F2C46D] font-semibold'
                          : 'text-white/85'
                      }`}
                    >
                      {day}
                    </span>
                  );
                })}
              </div>

              <div className="mt-3 pt-3 border-t border-white/15">
                <p className="text-[11px] uppercase tracking-wider text-white/65 mb-2">
                  {t('Upcoming')}
                </p>
                <ul className="space-y-1.5">
                  {upcomingEvents.map((ev) => {
                    const d = new Date(`${ev.date}T00:00:00`);
                    return (
                      <li key={ev.date} className="flex items-start gap-2.5 text-xs">
                        <span className="font-mono text-[#F2C46D] shrink-0 tabular-nums w-12">
                          {new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short' }).format(d)}
                        </span>
                        <span className="text-white/90 leading-snug">{ev.title}</span>
                      </li>
                    );
                  })}
                </ul>
                <button
                  type="button"
                  onClick={() => onAction({ kind: 'scroll', target: '#happening' })}
                  className="mt-3 text-xs font-medium text-[#F2C46D] hover:underline cursor-pointer"
                >
                  {t('Academic Calendar')} →
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Overlapping 6-Tile Quick Links Strip */}
      <div className="relative z-20 max-w-[1240px] mx-auto px-4 sm:px-6 -mt-9">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 bg-[var(--card)] border border-[var(--rule)] rounded-xl p-2.5 shadow-[0_12px_30px_-14px_rgba(31,20,22,0.18)]">
          {QUICK_TILES.map((tile) => (
            <button
              key={tile.label}
              type="button"
              onClick={() => onAction(tile.action)}
              className="group flex flex-col items-center justify-center gap-2 py-3.5 px-2 rounded-lg hover:bg-[var(--tint)] transition-colors cursor-pointer"
            >
              <QuickTileIcon iconKey={tile.iconKey} />
              <span className="text-xs sm:text-[13px] font-semibold text-[var(--ink)] group-hover:text-[var(--link)] whitespace-nowrap">
                {t(tile.label)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Compact Key Figures Strip */}
      <div
        ref={statsRef}
        aria-label="Institute at a glance"
        className="max-w-[1240px] mx-auto px-4 sm:px-6 py-2.5"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--rule)]">
          {GLANCE_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-2 px-3 flex items-baseline justify-center gap-2 ${
                idx % 2 === 1 ? 'border-l lg:border-l-0 border-[var(--rule)]' : ''
              }`}
            >
              <StatNumber
                target={stat.target}
                plain={stat.plain}
                suffix={stat.suffix}
                active={statsReady}
              />
              <span className="text-xs sm:text-[13px] font-medium text-[var(--mute)] whitespace-nowrap">
                {t(stat.label)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function StatNumber({
  target,
  plain,
  suffix,
  active,
}: {
  target: number;
  plain: boolean;
  suffix: string;
  active: boolean;
}) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!active) return;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) {
      setVal(target);
      return;
    }
    const start = performance.now();
    const duration = 900;
    let raf = 0;
    function tick(now: number) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return (
    <b className="font-bold text-lg sm:text-xl text-[var(--link)] tabular-nums leading-none">
      {plain ? val : val.toLocaleString('en-IN')}
      {suffix}
    </b>
  );
}
