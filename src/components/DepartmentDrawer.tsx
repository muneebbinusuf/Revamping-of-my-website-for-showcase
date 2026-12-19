import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { DepartmentItem } from '../data/instituteData';

interface DepartmentDrawerProps {
  department: DepartmentItem | null;
  onClose: () => void;
}

export function DepartmentDrawer({ department, onClose }: DepartmentDrawerProps) {
  useEffect(() => {
    if (!department) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [department, onClose]);

  if (!department) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="department-drawer-title"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="relative z-10 w-full max-w-md bg-[var(--card)] border-l border-[var(--rule)] h-full overflow-y-auto flex flex-col">
        <div className="px-7 py-5 border-b border-[var(--rule)] flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--link)]">
            {department.shortCode} · {department.established}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close department dossier"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[var(--ink)] hover:bg-[var(--tint)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-7 py-7 space-y-7 flex-1">
          <div>
            <h3
              id="department-drawer-title"
              className="text-2xl sm:text-3xl font-bold text-[var(--ink)] leading-tight"
            >
              {department.name}
            </h3>
            <p className="text-sm text-[var(--mute)] mt-2">{department.programmes}</p>
          </div>

          <p className="text-[15px] leading-relaxed text-[var(--ink)]">{department.summary}</p>

          <dl className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
            <div className="py-3.5 grid grid-cols-3 gap-4">
              <dt className="text-xs uppercase tracking-[0.12em] text-[var(--mute)]">Focus</dt>
              <dd className="col-span-2 text-sm text-[var(--ink)]">
                {department.focusAreas.join(' · ')}
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-3 gap-4">
              <dt className="text-xs uppercase tracking-[0.12em] text-[var(--mute)]">Unit Type</dt>
              <dd className="col-span-2 text-sm text-[var(--ink)] capitalize">
                {department.category === 'centres'
                  ? 'Specialized Centre'
                  : department.category === 'sciences'
                  ? 'Applied Sciences & HSS'
                  : 'Engineering Department'}
              </dd>
            </div>
          </dl>

          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--red)] font-semibold mb-3">
              Key Academic Highlights
            </p>
            <ul className="space-y-2.5">
              {department.highlights.map((item) => (
                <li
                  key={item}
                  className="text-sm text-[var(--ink)] pb-2.5 border-b border-[var(--rule)] last:border-b-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-7 py-5 border-t border-[var(--rule)] flex items-center justify-between gap-4 bg-[var(--tint)]">
          <span className="text-xs text-[var(--mute)]">
            In production: links to faculty directory, labs &amp; syllabus
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#A12A2E] hover:brightness-110 transition-all shrink-0 cursor-pointer"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
