import { useMemo, useState } from 'react';
import { ArrowRight, Clock, MapPin, Pause, Play, Search } from 'lucide-react';
import type { NoticeItem } from '../data/instituteData';
import {
  HAPPENING_EVENTS,
  HAPPENING_NEWS,
  HAPPENING_NOTICES,
  HAPPENING_NOTICE_TABS,
  MEDIA,
  translate,
  type HappeningNoticeTab,
} from '../data/siteContent';

interface WhatsHappeningProps {
  lang: 'en' | 'hi';
  onSelectNotice: (notice: NoticeItem) => void;
  onViewAllNotices: () => void;
}

export function WhatsHappening({
  lang,
  onSelectNotice,
  onViewAllNotices,
}: WhatsHappeningProps) {
  const t = (s: string) => translate(s, lang);
  const [activeNoticeTab, setActiveNoticeTab] = useState<HappeningNoticeTab>('Admissions');
  const [noticeSearch, setNoticeSearch] = useState('');
  const [paused, setPaused] = useState({ events: false, news: false });

  function toggle(key: 'events' | 'news') {
    setPaused((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const filteredNotices = useMemo(() => {
    const q = noticeSearch.trim().toLowerCase();
    return HAPPENING_NOTICES.filter((n) => {
      if (n.tabCategory !== activeNoticeTab) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.reference.toLowerCase().includes(q) ||
        n.department.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q)
      );
    });
  }, [activeNoticeTab, noticeSearch]);

  const featuredEvent = HAPPENING_EVENTS[0];
  const otherEvents = HAPPENING_EVENTS.slice(1);

  const featuredNews = HAPPENING_NEWS[0];
  const otherNews = HAPPENING_NEWS.slice(1);

  function openEventModal(ev: typeof HAPPENING_EVENTS[number]) {
    onSelectNotice({
      id: ev.id,
      title: ev.title,
      category: 'Academic',
      date: `${ev.day} ${ev.month}`,
      reference: `NITSRI/EVT/${ev.id.toUpperCase()}`,
      department: 'Events & Academic Calendar',
      summary: ev.summary,
      body: [ev.summary, `Venue: ${ev.venue}`, `Time: ${ev.time}`],
    });
  }

  function openNewsModal(nw: typeof HAPPENING_NEWS[number]) {
    onSelectNotice({
      id: nw.id,
      title: nw.title,
      category: 'Academic',
      date: `${nw.day} ${nw.month} 2026`,
      reference: `NITSRI/PR/2026/${nw.id.toUpperCase()}`,
      department: 'Public Relations & Media Cell',
      summary: nw.summary,
      body: [
        nw.summary,
        'This press release highlights ongoing academic, cultural, and collaborative outreach initiatives at National Institute of Technology Srinagar.',
      ],
    });
  }

  return (
    <>
      {/* Section 1: Dedicated Full-Width Notices Board */}
      <section
        id="happening"
        className="py-5 sm:py-6 bg-[var(--bg)]"
      >
        <div
          id="notices"
          className="max-w-[1240px] mx-auto px-4 sm:px-6"
        >
          <div className="rounded-2xl bg-[var(--tint)] border border-[#A12A2E]/24 dark:border-[#F2C46D]/22 border-t-[3px] border-t-[#A12A2E] p-5 sm:p-6 shadow-[0_6px_24px_-16px_rgba(161,42,46,0.22)]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
            <div>
              <p className="text-sm font-semibold text-[var(--red)] mb-1">
                {t('Announcements desk')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--link)]">
                {t('Notices & circulars')}
              </h2>
            </div>
            <button
              type="button"
              onClick={onViewAllNotices}
              className="text-sm font-semibold text-[var(--link)] hover:underline cursor-pointer"
            >
              {t('Filter all notices & tenders')} →
            </button>
          </div>

          <div className="bg-[var(--card)] border border-[var(--rule)] rounded-xl overflow-hidden">
            {/* Full-width Tabs + Inline Filter Bar */}
            <div className="px-5 py-3.5 border-b border-[var(--rule)] flex flex-col md:flex-row md:items-center justify-between gap-3 bg-[var(--bg)]/55">
              <div
                role="tablist"
                aria-label="Notice categories"
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
              >
                {HAPPENING_NOTICE_TABS.map((tab) => {
                  const active = activeNoticeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveNoticeTab(tab)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#A12A2E] text-white'
                          : 'text-[var(--mute)] hover:text-[var(--ink)] hover:bg-[var(--tint)]'
                      }`}
                    >
                      {t(tab)}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-64 shrink-0">
                <Search className="w-4 h-4 text-[var(--mute)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={noticeSearch}
                  onChange={(e) => setNoticeSearch(e.target.value)}
                  placeholder={`Search ${activeNoticeTab.toLowerCase()}…`}
                  aria-label="Search notices in active category"
                  className="w-full pl-9 pr-3 py-1.5 rounded-lg text-xs sm:text-sm bg-[var(--card)] border border-[var(--rule)] text-[var(--ink)] placeholder:text-[var(--mute)] focus:outline-none focus:border-[var(--link)]"
                />
              </div>
            </div>

            {/* Spacious Full-Width Notice Rows */}
            {filteredNotices.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <p className="text-sm text-[var(--mute)]">
                  No notices match “{noticeSearch}” in {activeNoticeTab}.
                </p>
                <button
                  type="button"
                  onClick={() => setNoticeSearch('')}
                  className="mt-2.5 text-xs font-semibold text-[var(--link)] hover:underline cursor-pointer"
                >
                  Clear search
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-[var(--rule)]">
                {filteredNotices.map((n) => (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => onSelectNotice(n)}
                      className="w-full text-left px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-[var(--tint)]/45 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-start gap-4 flex-1 min-w-0">
                        <div className="w-13 shrink-0 text-center py-1.5 rounded-lg bg-[var(--tint)] border border-[var(--rule)] leading-tight tabular-nums">
                          <span className="block text-base font-bold text-[var(--link)]">{n.day}</span>
                          <span className="block text-[10px] font-semibold uppercase tracking-wider text-[var(--mute)]">
                            {n.month}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--mute)] mb-1">
                            <span className="font-mono font-semibold text-[var(--red)]">
                              {n.reference}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{n.department}</span>
                          </div>
                          <h3 className="text-[15px] font-semibold text-[var(--ink)] group-hover:text-[var(--link)] leading-snug">
                            {t(n.title)}
                          </h3>
                          <p className="text-xs sm:text-[13px] text-[var(--mute)] mt-1 line-clamp-1">
                            {n.summary}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--link)] shrink-0 sm:pl-4">
                        <span>Read</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="px-5 py-3 border-t border-[var(--rule)] bg-[var(--bg)]/45 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--mute)]">
              <span>
                Showing {filteredNotices.length} {filteredNotices.length === 1 ? 'notice' : 'notices'} in{' '}
                <strong className="text-[var(--ink)] font-semibold">{activeNoticeTab}</strong>
              </span>
              <button
                type="button"
                onClick={onViewAllNotices}
                className="font-semibold text-[var(--link)] hover:underline cursor-pointer"
              >
                Browse full archive &amp; tenders →
              </button>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Section 2: Dedicated News & Events 2-Column Section */}
      <section
        id="news-events"
        className="py-5 sm:py-6 bg-[var(--bg)]"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[var(--card)] border border-[#A12A2E]/22 dark:border-[#F2C46D]/20 border-t-[3px] border-t-[#A12A2E]/85 p-5 sm:p-6 shadow-[0_6px_24px_-16px_rgba(161,42,46,0.18)]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-sm font-semibold text-[var(--red)] mb-1">
                {t('Campus stories & calendar')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--link)]">
                {t('News and events')}
              </h2>
            </div>
            <a
              href="#hero-calendar"
              className="text-sm font-semibold text-[var(--link)] hover:underline"
            >
              {t('Academic Calendar')} →
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left (7 cols): News — Wide featured story with image & details + scrolling list */}
            <article className="lg:col-span-7 bg-[var(--card)] border border-[var(--rule)] rounded-xl overflow-hidden flex flex-col lg:h-[465px]">
              <div className="px-5 py-3.5 border-b border-[var(--rule)] flex items-center justify-between bg-[var(--tint)]/45 shrink-0">
                <h3 className="text-base font-bold text-[var(--ink)]">{t('News')}</h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggle('news')}
                    aria-label={paused.news ? 'Play news scrolling' : 'Pause news scrolling'}
                    className="w-7 h-7 rounded inline-flex items-center justify-center border border-[var(--rule)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--link)] cursor-pointer"
                  >
                    {paused.news ? <Play className="w-3 h-3 ml-0.5" /> : <Pause className="w-3 h-3" />}
                  </button>
                  <button
                    type="button"
                    onClick={onViewAllNotices}
                    className="text-xs font-semibold text-[var(--link)] hover:underline cursor-pointer"
                  >
                    {t('View all')}
                  </button>
                </div>
              </div>

              {/* Featured Latest News Story */}
              {featuredNews && (
                <div className="border-b border-[var(--rule)] bg-[var(--card)] shrink-0">
                  <button
                    type="button"
                    onClick={() => openNewsModal(featuredNews)}
                    className="w-full text-left grid grid-cols-1 sm:grid-cols-12 group cursor-pointer"
                  >
                    <div className="sm:col-span-5 h-48 sm:h-full sm:min-h-[196px] overflow-hidden bg-[var(--tint)]">
                      <img
                        src={featuredNews.image}
                        alt={featuredNews.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="sm:col-span-7 p-5 flex flex-col justify-center">
                      <p className="text-[11px] font-semibold text-[var(--red)] tabular-nums mb-1">
                        {featuredNews.day} {featuredNews.month} · {t(featuredNews.category)}
                      </p>
                      <h4 className="text-lg font-bold text-[var(--ink)] group-hover:text-[var(--link)] leading-snug">
                        {t(featuredNews.title)}
                      </h4>
                      <p className="text-sm text-[var(--mute)] leading-relaxed mt-2 line-clamp-3">
                        {featuredNews.summary}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--link)]">
                        Read story <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                </div>
              )}

              {/* Scrolling Older News Items */}
              <div
                className={`ticker-viewport flex-1 min-h-[200px] relative px-5 ${
                  paused.news ? 'overflow-y-auto' : 'overflow-hidden'
                }`}
              >
                <ul className={!paused.news ? 'animate-ticker-y' : ''}>
                  {(!paused.news ? [...otherNews, ...otherNews] : otherNews).map((nw, idx) => (
                    <li
                      key={`${nw.id}-${idx}`}
                      className="py-3.5 border-b border-[var(--rule)]"
                    >
                      <button
                        type="button"
                        onClick={() => openNewsModal(nw)}
                        className="w-full text-left flex items-start gap-3.5 group cursor-pointer"
                      >
                        <img
                          src={nw.image}
                          alt={nw.title}
                          referrerPolicy="no-referrer"
                          className="w-20 h-14 rounded-md object-cover shrink-0 bg-[var(--tint)] border border-[var(--rule)]"
                        />
                        <div className="min-w-0">
                          <span className="block text-[11px] font-semibold text-[var(--red)] mb-0.5 tabular-nums">
                            {nw.day} {nw.month} · {t(nw.category)}
                          </span>
                          <span className="block text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--link)] leading-snug line-clamp-2">
                            {t(nw.title)}
                          </span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Right (5 cols): Events — Pinned upcoming event with details + scrolling list */}
            <article className="lg:col-span-5 bg-[var(--card)] border border-[var(--rule)] rounded-xl overflow-hidden flex flex-col lg:h-[465px]">
              <div className="px-5 py-3.5 border-b border-[var(--rule)] flex items-center justify-between bg-[var(--tint)]/45 shrink-0">
                <h3 className="text-base font-bold text-[var(--ink)]">{t('Events')}</h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggle('events')}
                    aria-label={paused.events ? 'Play events scrolling' : 'Pause events scrolling'}
                    className="w-7 h-7 rounded inline-flex items-center justify-center border border-[var(--rule)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--link)] cursor-pointer"
                  >
                    {paused.events ? <Play className="w-3 h-3 ml-0.5" /> : <Pause className="w-3 h-3" />}
                  </button>
                  <a
                    href="#hero-calendar"
                    className="text-xs font-semibold text-[var(--link)] hover:underline"
                  >
                    {t('View all')}
                  </a>
                </div>
              </div>

              {/* Pinned Upcoming Event with Background Photo & Short Details */}
              {featuredEvent && (
                <div className="relative group border-b border-[var(--rule)] overflow-hidden shrink-0 bg-[#23070A]">
                  <img
                    src={MEDIA.auditorium}
                    alt={featuredEvent.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1D0709]/92 via-[#2A0B0E]/80 to-[#1D0709]/68"
                  />
                  <button
                    type="button"
                    onClick={() => openEventModal(featuredEvent)}
                    className="relative z-10 w-full text-left p-5 min-h-[196px] flex flex-col justify-between cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 shrink-0 text-center py-2 rounded-lg bg-[#A12A2E]/95 border border-[#F2C46D]/45 text-white leading-tight tabular-nums">
                        <span className="block text-xl font-bold">{featuredEvent.day}</span>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#F2C46D]">
                          {featuredEvent.month}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-[#F2C46D] mb-0.5">
                          {t('Next upcoming')} · {t(featuredEvent.category)}
                        </p>
                        <h4 className="text-base sm:text-[17px] font-bold text-white group-hover:text-[#F2C46D] transition-colors leading-snug">
                          {t(featuredEvent.title)}
                        </h4>
                      </div>
                    </div>

                    <div className="mt-3">
                      <p className="text-xs sm:text-[13px] text-[#F1E8E6]/92 leading-relaxed line-clamp-2">
                        {featuredEvent.summary}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#E8DAD7]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#F2C46D] shrink-0" />
                          <span>{featuredEvent.venue}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#F2C46D] shrink-0" />
                          <span>{featuredEvent.time}</span>
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              )}

              {/* Scrolling Remaining Events */}
              <div
                className={`ticker-viewport flex-1 min-h-[200px] relative px-5 ${
                  paused.events ? 'overflow-y-auto' : 'overflow-hidden'
                }`}
              >
                <ul className={!paused.events ? 'animate-ticker-y' : ''}>
                  {(!paused.events ? [...otherEvents, ...otherEvents] : otherEvents).map((ev, idx) => (
                    <li
                      key={`${ev.id}-${idx}`}
                      className="py-3.5 border-b border-[var(--rule)]"
                    >
                      <button
                        type="button"
                        onClick={() => openEventModal(ev)}
                        className="w-full text-left flex items-start gap-3.5 group cursor-pointer"
                      >
                        <div className="w-12 shrink-0 text-center py-1.5 rounded-lg bg-[var(--goldbg)] text-[var(--goldink)] leading-tight tabular-nums">
                          <span className="block text-sm font-bold">{ev.day}</span>
                          <span className="block text-[9px] font-semibold uppercase tracking-wider">
                            {ev.month}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <span className="block text-[11px] font-semibold text-[var(--mute)] mb-0.5">
                            {t(ev.category)} · {ev.time}
                          </span>
                          <span className="block text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--link)] leading-snug">
                            {t(ev.title)}
                          </span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
