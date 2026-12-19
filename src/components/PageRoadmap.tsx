import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import type { PageId, RoadmapStep } from '../data/pageCatalog';

interface PageRoadmapProps {
  title?: string;
  steps: RoadmapStep[];
  quickLinks?: { label: string; pageId: PageId; param?: string }[];
  contact?: {
    office: string;
    email: string;
    phone: string;
    location?: string;
  };
  onNavigatePage: (pageId: PageId, param?: string) => void;
}

export function PageRoadmap({
  title = 'On This Page',
  steps,
  quickLinks,
  contact,
  onNavigatePage,
}: PageRoadmapProps) {
  const [activeId, setActiveId] = useState<string>(steps[0]?.id ?? '');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setActiveId(steps[0]?.id ?? '');
    if (steps.length === 0) return;

    const elements = steps
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -55% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [steps]);

  function jumpTo(id: string) {
    setActiveId(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <aside aria-label={title} className="w-full lg:sticky lg:top-[84px] space-y-4">
      {/* Mobile Collapsible Roadmap */}
      <div className="lg:hidden rounded-xl border border-[var(--rule)] bg-[var(--card)] overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-expanded={mobileOpen}
          className="w-full px-4 py-3 flex items-center justify-between text-sm font-semibold text-[var(--ink)] cursor-pointer"
        >
          <span>{title} ({steps.length} steps)</span>
          <ChevronDown
            className={`w-4 h-4 text-[var(--link)] transition-transform ${mobileOpen ? 'rotate-180' : ''}`}
          />
        </button>
        {mobileOpen && (
          <nav aria-label={`${title} mobile`} className="px-4 pb-4 pt-1 border-t border-[var(--rule)]">
            <RoadmapTrack steps={steps} activeId={activeId} onJump={jumpTo} />
          </nav>
        )}
      </div>

      {/* Desktop Sticky Vertical Right-Side Roadmap */}
      <div className="hidden lg:block rounded-xl border border-[var(--rule)] bg-[var(--card)] p-5 shadow-[0_6px_22px_-12px_rgba(31,20,22,0.12)]">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--rule)]">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--link)]">
            {title}
          </p>
          <span className="text-[11px] font-mono text-[var(--mute)] tabular-nums">
            {steps.length} steps
          </span>
        </div>
        <nav aria-label={title}>
          <RoadmapTrack steps={steps} activeId={activeId} onJump={jumpTo} />
        </nav>
      </div>

      {/* Quick Related Pages */}
      {quickLinks && quickLinks.length > 0 && (
        <div className="rounded-xl border border-[var(--rule)] bg-[var(--tint)] p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--link)] mb-2.5">
            Related Pages
          </p>
          <ul className="space-y-1">
            {quickLinks.map((lnk) => (
              <li key={`${lnk.pageId}-${lnk.label}`}>
                <button
                  type="button"
                  onClick={() => onNavigatePage(lnk.pageId, lnk.param)}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[var(--ink)] bg-[var(--card)] border border-[var(--rule)] hover:border-[var(--link)] hover:text-[var(--link)] transition-colors cursor-pointer"
                >
                  <span className="truncate">{lnk.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[var(--link)]" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Contextual Office Contact Card */}
      {contact && (
        <div className="rounded-xl border border-[var(--rule)] bg-[var(--card)] p-4 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--link)]">
            Key Contact
          </p>
          <p className="text-sm font-bold text-[var(--ink)]">{contact.office}</p>
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-2 text-xs text-[var(--link)] hover:underline"
          >
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{contact.email}</span>
          </a>
          <p className="flex items-center gap-2 text-xs text-[var(--mute)]">
            <Phone className="w-3.5 h-3.5 shrink-0 text-[var(--link)]" />
            <span>{contact.phone}</span>
          </p>
          {contact.location && (
            <p className="flex items-start gap-2 text-xs text-[var(--mute)]">
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--link)]" />
              <span>{contact.location}</span>
            </p>
          )}
        </div>
      )}
    </aside>
  );
}

function RoadmapTrack({
  steps,
  activeId,
  onJump,
}: {
  steps: RoadmapStep[];
  activeId: string;
  onJump: (id: string) => void;
}) {
  const activeIdx = Math.max(
    0,
    steps.findIndex((s) => s.id === activeId)
  );

  return (
    <ol className="relative space-y-1">
      {/* Vertical connecting rail */}
      <span
        aria-hidden="true"
        className="absolute left-[15px] top-4 bottom-4 w-[2px] bg-[var(--rule)]"
      />
      {steps.map((step, idx) => {
        const isActive = step.id === activeId;
        const isPassed = idx < activeIdx;
        return (
          <li key={step.id} className="relative">
            <button
              type="button"
              onClick={() => onJump(step.id)}
              aria-current={isActive ? 'step' : undefined}
              className={`w-full text-left flex items-start gap-3 py-2 px-1.5 rounded-lg transition-colors cursor-pointer group ${
                isActive ? 'bg-[var(--tint)]' : 'hover:bg-[var(--tint)]/60'
              }`}
            >
              <span
                className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold font-mono shrink-0 mt-0.5 border transition-all ${
                  isActive
                    ? 'bg-[var(--navy)] border-[var(--navy)] text-white shadow-[0_0_0_3px_rgba(201,138,27,0.28)]'
                    : isPassed
                    ? 'bg-[#C98A1B] border-[#C98A1B] text-[#1F1416]'
                    : 'bg-[var(--card)] border-[var(--rule)] text-[var(--mute)] group-hover:border-[var(--link)] group-hover:text-[var(--link)]'
                }`}
              >
                {step.step}
              </span>
              <span className="min-w-0 leading-snug">
                <span
                  className={`block text-[13px] font-semibold transition-colors ${
                    isActive
                      ? 'text-[var(--link)]'
                      : 'text-[var(--ink)] group-hover:text-[var(--link)]'
                  }`}
                >
                  {step.title}
                </span>
                {step.subtitle && (
                  <span className="block text-[11px] text-[var(--mute)] mt-0.5">
                    {step.subtitle}
                  </span>
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
