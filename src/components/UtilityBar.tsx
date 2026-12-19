import { translate } from '../data/siteContent';

export type ThemeMode = 'light' | 'dark' | 'contrast';

interface UtilityBarProps {
  theme: ThemeMode;
  onToggleDark: () => void;
  onToggleContrast: () => void;
  fontSize: number;
  onChangeFontSize: (delta: -1 | 0 | 1) => void;
  lang: 'en' | 'hi';
  onToggleLang: () => void;
  onOpenInfo: (key: 'sitemap' | 'erp' | 'webmail' | 'rti') => void;
}

export function UtilityBar({
  theme,
  onToggleDark,
  onToggleContrast,
  fontSize,
  onChangeFontSize,
  lang,
  onToggleLang,
  onOpenInfo,
}: UtilityBarProps) {
  const t = (s: string) => translate(s, lang);

  return (
    <div className="bg-[var(--navy2)] text-[#F1E4E1] text-xs print:hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:text-black focus:px-3 focus:py-2"
      >
        {t('Skip to main content')}
      </a>
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
        <span className="whitespace-nowrap text-[#F1E4E1]/95">
          {t('GoI भारत सरकार · Ministry of Education')}
        </span>

        <nav aria-label="Utility" className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
          <div className="inline-flex items-center gap-1" role="group" aria-label="Text size">
            <button
              type="button"
              onClick={() => onChangeFontSize(-1)}
              aria-label="Smaller text"
              className={`px-1 hover:text-[#FCD34D] transition-colors cursor-pointer ${fontSize < 16 ? 'text-[#FCD34D] font-semibold' : ''}`}
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => onChangeFontSize(0)}
              aria-label="Normal text"
              className={`px-1 hover:text-[#FCD34D] transition-colors cursor-pointer ${fontSize === 16 ? 'text-[#FCD34D] font-semibold' : ''}`}
            >
              A
            </button>
            <button
              type="button"
              onClick={() => onChangeFontSize(1)}
              aria-label="Larger text"
              className={`px-1 hover:text-[#FCD34D] transition-colors cursor-pointer ${fontSize > 16 ? 'text-[#FCD34D] font-semibold' : ''}`}
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleContrast}
            aria-pressed={theme === 'contrast'}
            className={`whitespace-nowrap hover:text-[#FCD34D] transition-colors cursor-pointer ${theme === 'contrast' ? 'text-[#FCD34D] underline' : ''}`}
          >
            {t('High contrast')}
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-pressed={theme === 'dark'}
            className={`whitespace-nowrap hover:text-[#FCD34D] transition-colors cursor-pointer ${theme === 'dark' ? 'text-[#FCD34D] underline' : ''}`}
          >
            {t('Dark mode')}
          </button>

          <button
            type="button"
            lang={lang === 'en' ? 'hi' : 'en'}
            onClick={onToggleLang}
            aria-label="Switch language"
            className="whitespace-nowrap font-medium text-[#F2C46D] hover:text-white transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'हिन्दी' : 'English'}
          </button>

          <span aria-hidden="true" className="hidden sm:inline opacity-40">|</span>

          <button
            type="button"
            onClick={() => onOpenInfo('sitemap')}
            className="hidden sm:inline whitespace-nowrap hover:text-[#FCD34D] transition-colors cursor-pointer"
          >
            {t('Sitemap')}
          </button>
          <button
            type="button"
            onClick={() => onOpenInfo('erp')}
            className="hidden sm:inline whitespace-nowrap hover:text-[#FCD34D] transition-colors cursor-pointer"
          >
            {t('Samarth ERP')}
          </button>
          <button
            type="button"
            onClick={() => onOpenInfo('webmail')}
            className="hidden md:inline whitespace-nowrap hover:text-[#FCD34D] transition-colors cursor-pointer"
          >
            {t('Webmail')}
          </button>
          <button
            type="button"
            onClick={() => onOpenInfo('rti')}
            className="hidden md:inline whitespace-nowrap hover:text-[#FCD34D] transition-colors cursor-pointer"
          >
            {t('RTI')}
          </button>
        </nav>
      </div>
    </div>
  );
}
