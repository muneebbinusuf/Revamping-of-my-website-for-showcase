import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { NoticeItem } from '../data/instituteData';

interface NoticeModalProps {
  notice: NoticeItem | null;
  onClose: () => void;
}

export function NoticeModal({ notice, onClose }: NoticeModalProps) {
  useEffect(() => {
    if (!notice) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [notice, onClose]);

  if (!notice) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl rounded-xl bg-[var(--card)] border border-[var(--rule)] p-7 sm:p-9 max-h-[88vh] overflow-y-auto shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--rule)]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--mute)] tabular-nums mb-2">
              <span className="font-semibold text-[var(--red)]">{notice.category}</span>
              <span aria-hidden="true">·</span>
              <span>{notice.date}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px]">{notice.reference}</span>
            </div>
            <h3
              id="notice-modal-title"
              className="text-xl sm:text-2xl font-bold text-[var(--ink)] leading-snug"
            >
              {notice.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice"
            className="w-10 h-10 -mr-2 rounded-lg inline-flex items-center justify-center text-[var(--mute)] hover:bg-[var(--tint)] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-4">
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--mute)]">
            Issued by {notice.department}
          </p>
          {notice.body.map((paragraph, index) => (
            <p
              key={index}
              className="text-[15px] leading-relaxed text-[var(--ink)] max-w-prose"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="pt-5 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-[var(--mute)]">
            Official PDF attachments link here in production
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#A12A2E] hover:brightness-110 transition-all cursor-pointer"
          >
            Close Notice
          </button>
        </div>
      </div>
    </div>
  );
}
