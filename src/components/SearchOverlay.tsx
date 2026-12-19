import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { DEPARTMENTS, NOTICES } from '../data/instituteData';
import { HAPPENING_EVENTS, HAPPENING_NEWS, HAPPENING_NOTICES, translate, type SiteAction } from '../data/siteContent';

interface SearchOverlayProps {
  open: boolean;
  lang: 'en' | 'hi';
  onClose: () => void;
  onAction: (action: SiteAction) => void;
}

interface SearchRecord {
  label: string;
  meta: string;
  action: SiteAction;
}

export function SearchOverlay({ open, lang, onClose, onAction }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const t = (s: string) => translate(s, lang);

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

  const index: SearchRecord[] = useMemo(() => {
    const items: SearchRecord[] = [
      { label: 'Admissions 2026 (B.Tech / JoSAA)', meta: 'Programmes', action: { kind: 'programme', level: 'ug' } },
      { label: 'Postgraduate Programmes (M.Tech, M.Sc., MBA)', meta: 'Programmes', action: { kind: 'programme', level: 'pg' } },
      { label: 'Doctoral Programmes (Ph.D.)', meta: 'Programmes', action: { kind: 'programme', level: 'phd' } },
      { label: 'Director’s Desk — Prof. Anurag Misra', meta: 'Leadership', action: { kind: 'info', key: 'director' } },
      { label: 'Board of Governors & Governance', meta: 'Administration', action: { kind: 'info', key: 'bog' } },
      { label: 'Training & Placement Cell', meta: 'Placements', action: { kind: 'scroll', target: '#placements' } },
      { label: 'Campus Life & Central Library', meta: 'Campus', action: { kind: 'scroll', target: '#campus-life' } },
      { label: 'Samarth ERP', meta: 'Portal', action: { kind: 'info', key: 'erp' } },
      { label: 'RTI & Mandatory Disclosures', meta: 'Compliance', action: { kind: 'info', key: 'rti' } },
      { label: 'Sitemap', meta: 'Navigation', action: { kind: 'info', key: 'sitemap' } },
    ];
    DEPARTMENTS.forEach((d) =>
      items.push({ label: `${d.name} (${d.shortCode})`, meta: 'Department', action: { kind: 'department', id: d.id } })
    );
    HAPPENING_NOTICES.forEach((n) =>
      items.push({ label: n.title, meta: `Notice · ${n.category}`, action: { kind: 'notice', id: n.id } })
    );
    NOTICES.forEach((n) =>
      items.push({ label: n.title, meta: `Notice · ${n.category}`, action: { kind: 'notice', id: n.id } })
    );
    HAPPENING_EVENTS.forEach((e) =>
      items.push({ label: e.title, meta: `Event · ${e.day} ${e.month}`, action: { kind: 'scroll', target: '#happening' } })
    );
    HAPPENING_NEWS.forEach((nw) =>
      items.push({ label: nw.title, meta: 'News', action: { kind: 'scroll', target: '#happening' } })
    );
    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 8);
    return index
      .filter((r) => r.label.toLowerCase().includes(q) || r.meta.toLowerCase().includes(q))
      .slice(0, 12);
  }, [index, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl rounded-xl bg-[var(--card)] border border-[var(--rule)] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--rule)]">
          <Search className="w-5 h-5 text-[var(--mute)] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'hi' ? 'पृष्ठ, विभाग, सूचनाएँ खोजें…' : 'Search pages, departments, notices…'}
            aria-label="Search"
            className="flex-1 bg-transparent text-base text-[var(--ink)] placeholder:text-[var(--mute)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-md inline-flex items-center justify-center text-[var(--mute)] hover:bg-[var(--tint)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[56vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="text-sm text-[var(--mute)] text-center py-10">
              No results found for “{query}”.
            </p>
          ) : (
            <ul>
              {results.map((item, i) => (
                <li key={`${item.label}-${i}`}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onAction(item.action);
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-[var(--tint)] flex items-center justify-between gap-4 group cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="block text-sm font-medium text-[var(--ink)] group-hover:text-[var(--link)] truncate">
                        {item.label}
                      </span>
                      <span className="block text-xs text-[var(--mute)]">{t(item.meta)}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--mute)] group-hover:text-[var(--link)] shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-[var(--rule)] bg-[var(--bg)] text-xs text-[var(--mute)] flex items-center justify-between">
          <span>Press Esc to close · Ctrl+K to open</span>
          <span>NIT Srinagar</span>
        </div>
      </div>
    </div>
  );
}
