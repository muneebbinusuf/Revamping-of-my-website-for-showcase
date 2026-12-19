import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  DEPARTMENTS,
  NOTICES,
  QUICK_PORTALS,
  type DepartmentItem,
  type NoticeItem,
} from '../data/instituteData';
import { HAPPENING_NOTICES } from '../data/siteContent';

interface QuickAccessDrawerProps {
  open: boolean;
  initialCategory?: 'All' | 'Academic' | 'Admissions' | 'Tenders' | 'Jobs';
  onClose: () => void;
  onSelectNotice: (notice: NoticeItem) => void;
  onSelectDepartment: (dept: DepartmentItem) => void;
  onScrollTo: (target: string) => void;
}

export function QuickAccessDrawer({
  open,
  initialCategory,
  onClose,
  onSelectNotice,
  onSelectDepartment,
  onScrollTo,
}: QuickAccessDrawerProps) {
  const [query, setQuery] = useState('');
  const [noticeTab, setNoticeTab] = useState<'All' | 'Academic' | 'Admissions' | 'Tenders' | 'Jobs'>('All');

  useEffect(() => {
    if (open && initialCategory) {
      setNoticeTab(initialCategory);
    }
  }, [open, initialCategory]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const allNotices = useMemo(() => {
    const map = new Map<string, NoticeItem>();
    [...HAPPENING_NOTICES, ...NOTICES].forEach((n) => map.set(n.id, n));
    return Array.from(map.values());
  }, []);

  const trimmed = query.trim().toLowerCase();

  const matchingDepts = useMemo(() => {
    if (!trimmed) return [];
    return DEPARTMENTS.filter(
      (d) =>
        d.name.toLowerCase().includes(trimmed) ||
        d.shortCode.toLowerCase().includes(trimmed) ||
        d.summary.toLowerCase().includes(trimmed)
    ).slice(0, 5);
  }, [trimmed]);

  const filteredNotices = useMemo(() => {
    return allNotices.filter((n) => {
      const catOk = noticeTab === 'All' || n.category === noticeTab;
      const qOk =
        !trimmed ||
        n.title.toLowerCase().includes(trimmed) ||
        n.category.toLowerCase().includes(trimmed) ||
        n.reference.toLowerCase().includes(trimmed);
      return catOk && qOk;
    });
  }, [allNotices, noticeTab, trimmed]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Directory, Notices & Quick Access"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="relative z-10 w-full max-w-xl bg-[var(--card)] h-full overflow-y-auto border-l border-[var(--rule)] flex flex-col">
        <div className="px-7 py-5 border-b border-[var(--rule)] flex items-center justify-between">
          <div>
            <p className="text-xl font-bold text-[var(--ink)]">Directory &amp; Notices</p>
            <p className="text-xs text-[var(--mute)] mt-0.5">
              Filter notices, tenders, jobs, departments, and institute portals
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick access panel"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[var(--ink)] hover:bg-[var(--tint)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-7 py-6 space-y-7 flex-1">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--mute)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter notices, tenders, departments, CSE..."
              autoFocus
              className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-[var(--bg)] border border-[var(--rule)] text-[var(--ink)] placeholder:text-[var(--mute)] focus:outline-none focus:border-[var(--link)]"
            />
          </div>

          {matchingDepts.length > 0 && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--red)] mb-2">
                Matching Departments &amp; Centres
              </p>
              <ul className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                {matchingDepts.map((dept) => (
                  <li key={dept.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectDepartment(dept);
                      }}
                      className="w-full py-2.5 text-left flex items-center justify-between gap-3 text-[var(--ink)] hover:text-[var(--link)] cursor-pointer"
                    >
                      <span className="text-sm font-medium">{dept.name}</span>
                      <span className="text-xs font-mono text-[var(--mute)] shrink-0">
                        {dept.shortCode}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-3 mb-2 border-b border-[var(--rule)]">
              {(['All', 'Admissions', 'Academic', 'Tenders', 'Jobs'] as const).map((cat) => {
                const active = noticeTab === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNoticeTab(cat)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#A12A2E] text-white'
                        : 'text-[var(--mute)] hover:bg-[var(--tint)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {filteredNotices.length === 0 ? (
              <p className="text-sm text-[var(--mute)] py-6 text-center">
                No notices match this filter.
              </p>
            ) : (
              <ul className="divide-y divide-[var(--rule)]">
                {filteredNotices.map((notice) => (
                  <li key={notice.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectNotice(notice);
                      }}
                      className="w-full text-left py-3 group cursor-pointer"
                    >
                      <span className="block text-sm font-medium text-[var(--ink)] group-hover:text-[var(--link)] leading-snug">
                        {notice.title}
                      </span>
                      <span className="block text-xs text-[var(--mute)] mt-0.5 tabular-nums">
                        {notice.category} · {notice.date} · {notice.reference}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-5 pt-4 border-t border-[var(--rule)]">
            {QUICK_PORTALS.map((portal) => (
              <div key={portal.group}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--red)] mb-2">
                  {portal.group}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                  {portal.links.map((link) => (
                    <li key={link}>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          const target = link.toLowerCase().includes('placement')
                            ? '#placements'
                            : link.toLowerCase().includes('tender') || link.toLowerCase().includes('job')
                            ? '#happening'
                            : '#campus-life';
                          onScrollTo(target);
                        }}
                        className="group w-full text-left py-1 text-sm text-[var(--ink)] hover:text-[var(--link)] inline-flex items-center justify-between cursor-pointer"
                      >
                        <span>{link}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[var(--link)]" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
