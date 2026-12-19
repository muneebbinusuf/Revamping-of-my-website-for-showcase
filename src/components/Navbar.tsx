import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { NAV_MENUS, type NavMenuItem } from '../data/instituteData';

interface NavbarProps {
  onOpenQuickAccess: () => void;
  onSelectNavItem: (item: NavMenuItem) => void;
  onLogoClick?: () => void;
}

export function Navbar({ onOpenQuickAccess, onSelectNavItem, onLogoClick }: NavbarProps) {
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>('institute');
  const headerRef = useRef<HTMLElement>(null);

  const activeMenu = NAV_MENUS.find((m) => m.id === activeMenuId) ?? null;

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setActiveMenuId(null);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenuId(null);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  function handleItemClick(item: NavMenuItem) {
    setActiveMenuId(null);
    setMobileOpen(false);
    onSelectNavItem(item);
  }

  function handleFeaturedClick(target: string) {
    setActiveMenuId(null);
    setMobileOpen(false);
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#E4DED4]"
      onMouseLeave={() => setActiveMenuId(null)}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveMenuId(null);
            if (onLogoClick) {
              onLogoClick();
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="font-serif text-xl font-semibold tracking-tight text-[#1B365D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 rounded-sm"
        >
          NIT Srinagar
        </a>

        {/* Zone 2: 5 concise single-line mega-menu links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_MENUS.map((menu) => {
            const isOpen = activeMenuId === menu.id;
            return (
              <button
                key={menu.id}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mega-menu-${menu.id}`}
                onMouseEnter={() => setActiveMenuId(menu.id)}
                onClick={() => setActiveMenuId(isOpen ? null : menu.id)}
                className={`relative py-2 inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] rounded-sm ${
                  isOpen ? 'text-[#1B365D]' : 'text-[#44403C] hover:text-[#1B365D]'
                }`}
              >
                <span>{menu.label}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180 text-[#1B365D]' : 'opacity-60'}`}
                  strokeWidth={1.75}
                />
                {isOpen && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1B365D]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setActiveMenuId(null);
              onOpenQuickAccess();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-wide text-white bg-[#1B365D] hover:bg-[#122643] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2"
          >
            Quick Access
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1C1917] hover:bg-[#F3EFE8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu Dropdown Panel */}
      {activeMenu && (
        <div
          id={`mega-menu-${activeMenu.id}`}
          className="hidden lg:block absolute left-0 right-0 top-full bg-[#FFFFFF] border-b border-[#E4DED4] shadow-[0_18px_40px_-24px_rgba(27,54,93,0.18)]"
        >
          <div className="max-w-[1280px] mx-auto px-10 py-9 grid grid-cols-12 gap-10 items-start">
            {/* Context Column */}
            <div className="col-span-3 pr-6 border-r border-[#E4DED4]">
              <p className="font-serif text-xl font-medium text-[#1C1917] mb-2">
                {activeMenu.label}
              </p>
              <p className="text-sm leading-relaxed text-[#57534E] mb-6">
                {activeMenu.summary}
              </p>
              <button
                type="button"
                onClick={() => handleFeaturedClick(activeMenu.featuredTarget)}
                className="group text-left w-full pt-4 border-t border-[#E4DED4] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]"
              >
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B365D] group-hover:underline">
                  {activeMenu.featuredTitle}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="block text-xs leading-relaxed text-[#57534E] mt-1">
                  {activeMenu.featuredDescription}
                </span>
              </button>
            </div>

            {/* Structured Link Columns */}
            <div className="col-span-9 grid grid-cols-2 gap-10">
              {activeMenu.columns.map((column) => (
                <div key={column.heading}>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#78716C] mb-4 pb-2 border-b border-[#EFEAE2]">
                    {column.heading}
                  </p>
                  <ul className="space-y-1">
                    {column.items.map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => handleItemClick(item)}
                          className="w-full text-left py-2.5 px-2 -mx-2 hover:bg-[#F7F4EE] transition-colors group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]"
                        >
                          <span className="flex items-center justify-between text-sm font-medium text-[#1C1917] group-hover:text-[#1B365D]">
                            <span>{item.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[#1B365D]" />
                          </span>
                          <span className="block text-xs text-[#57534E] mt-0.5">
                            {item.description}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E4DED4] bg-[#FFFFFF] max-h-[82vh] overflow-y-auto">
          <div className="px-6 py-5 space-y-2">
            {NAV_MENUS.map((menu) => {
              const expanded = mobileExpandedId === menu.id;
              return (
                <div key={menu.id} className="border-b border-[#EFEAE2] pb-2">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpandedId(expanded ? null : menu.id)}
                    className="w-full min-h-[44px] flex items-center justify-between py-2 text-left font-serif text-lg font-medium text-[#1C1917] cursor-pointer"
                  >
                    <span>{menu.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#57534E] transition-transform ${expanded ? 'rotate-180 text-[#1B365D]' : ''}`}
                    />
                  </button>
                  {expanded && (
                    <div className="pb-3 pt-1 space-y-4">
                      {menu.columns.map((col) => (
                        <div key={col.heading}>
                          <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] mb-1.5">
                            {col.heading}
                          </p>
                          <ul className="space-y-1">
                            {col.items.map((item) => (
                              <li key={item.label}>
                                <button
                                  type="button"
                                  onClick={() => handleItemClick(item)}
                                  className="w-full min-h-[40px] text-left py-1.5 text-sm text-[#292524] hover:text-[#1B365D] flex items-center justify-between cursor-pointer"
                                >
                                  <span>{item.label}</span>
                                  <ArrowRight className="w-3.5 h-3.5 opacity-40" />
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

            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuickAccess();
                }}
                className="w-full min-h-[44px] bg-[#1B365D] text-white text-sm font-medium tracking-wide cursor-pointer"
              >
                Open Quick Access & Search
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
