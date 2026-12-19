import { useState } from 'react';
import {
  IA_BLUEPRINT_FEEDBACK,
  NAV_MENUS,
  SECTION_ORDER_GUIDE,
} from '../data/instituteData';

type BlueprintTab = 'critique' | 'menus' | 'sections';

export function ArchitectureBlueprint() {
  const [activeTab, setActiveTab] = useState<BlueprintTab>('critique');

  return (
    <section
      id="blueprint"
      className="py-20 md:py-24 bg-[#F3EFE8] border-t border-[#E4DED4]"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D6CEBE]">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.16em] text-[#7C5A2B] mb-2">
              Revamp Review & Architecture
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1917] leading-tight">
              Proposed navigation & homepage blueprint
            </h2>
            <p className="text-[15px] leading-relaxed text-[#57534E] mt-3">
              A structured guide comparing the classic <span className="font-mono text-xs text-[#1C1917]">nitsri.ac.in</span> layout against this revamped architecture — ready to refine together once you share your <span className="font-mono text-xs text-[#1C1917]">beta.nitsri.ac.in</span> menu items.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Blueprint view selector"
            className="inline-flex items-center gap-1 p-1 bg-[#E8E2D7] self-start lg:self-auto"
          >
            {[
              { id: 'critique' as const, label: 'Revamp Critique' },
              { id: 'menus' as const, label: 'Dropdown Map' },
              { id: 'sections' as const, label: 'Section Order' },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#FFFFFF] text-[#1B365D] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Current vs Proposed Critique */}
        {activeTab === 'critique' && (
          <div className="divide-y divide-[#D6CEBE]">
            {IA_BLUEPRINT_FEEDBACK.map((row, idx) => (
              <div
                key={row.area}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
              >
                <div className="md:col-span-3">
                  <span className="text-xs font-mono text-[#7C5A2B] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-serif text-xl font-medium text-[#1C1917] mt-1">
                    {row.area}
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] mb-1.5">
                    What typically breaks
                  </p>
                  <p className="text-sm leading-relaxed text-[#57534E]">
                    {row.currentIssue}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#1B365D] mb-1.5">
                    Recommended change
                  </p>
                  <p className="text-sm leading-relaxed text-[#1C1917]">
                    {row.revampSolution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Exact 5-Menu Dropdown Architecture */}
        {activeTab === 'menus' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-8">
            {NAV_MENUS.map((menu, index) => (
              <div key={menu.id} className="pt-5 border-t border-[#D6CEBE]">
                <div className="flex items-baseline justify-between gap-3 mb-3">
                  <h3 className="font-serif text-xl font-medium text-[#1B365D]">
                    {index + 1}. {menu.label}
                  </h3>
                  <span className="text-[11px] font-mono text-[#78716C] tabular-nums">
                    {menu.columns.reduce((sum, c) => sum + c.items.length, 0)} links
                  </span>
                </div>
                <div className="space-y-4">
                  {menu.columns.map((col) => (
                    <div key={col.heading}>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] mb-1.5">
                        {col.heading}
                      </p>
                      <ul className="space-y-1">
                        {col.items.map((item) => (
                          <li key={item.label} className="text-sm text-[#292524]">
                            {item.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="pt-5 border-t border-[#D6CEBE]">
              <div className="flex items-baseline justify-between gap-3 mb-3">
                <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                  + Quick Access
                </h3>
                <span className="text-[11px] font-mono text-[#78716C]">
                  Utility Drawer
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#57534E] mb-3">
                Keeps daily operational tools one click away without crowding the primary bar.
              </p>
              <ul className="space-y-1 text-sm text-[#292524]">
                <li>Live Institute Search</li>
                <li>eOffice & Institute ERP</li>
                <li>Active Tenders (CPPP)</li>
                <li>Faculty & Non-Teaching Jobs</li>
                <li>RTI, Anti-Ragging & Grievance</li>
              </ul>
            </div>
          </div>
        )}

        {/* Tab 3: Main Page Section Order */}
        {activeTab === 'sections' && (
          <div className="divide-y divide-[#D6CEBE]">
            {SECTION_ORDER_GUIDE.map((section) => (
              <div
                key={section.order}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <span className="md:col-span-1 font-mono text-sm text-[#7C5A2B] tabular-nums">
                  {section.order}
                </span>
                <h3 className="md:col-span-4 font-serif text-xl font-medium text-[#1C1917]">
                  {section.name}
                </h3>
                <p className="md:col-span-7 text-sm leading-relaxed text-[#57534E]">
                  {section.purpose}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
