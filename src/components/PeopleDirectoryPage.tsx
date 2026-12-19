import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  ChevronRight,
  Home,
  Mail,
  Phone,
  Search,
  Users,
} from 'lucide-react';
import { PEOPLE_DIRECTORY, type PersonCategory } from '../data/peopleDirectory';
import type { PageId } from '../data/pageCatalog';
import { PersonAvatar } from './PersonAvatar';

interface PeopleDirectoryPageProps {
  initialFilter?: 'All' | PersonCategory;
  onSelectProfile: (personId: string) => void;
  onBackHome: () => void;
  onNavigatePage: (pageId: PageId, param?: string) => void;
}

export function PeopleDirectoryPage({
  initialFilter = 'All',
  onSelectProfile,
  onBackHome,
  onNavigatePage,
}: PeopleDirectoryPageProps) {
  const [category, setCategory] = useState<'All' | PersonCategory>(initialFilter);
  const [department, setDepartment] = useState('All');
  const [query, setQuery] = useState('');

  const departments = useMemo(
    () => Array.from(new Set(PEOPLE_DIRECTORY.map((p) => p.department))).sort(),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...PEOPLE_DIRECTORY]
      .sort((a, b) => a.priority - b.priority)
      .filter((p) => {
        if (category !== 'All' && p.category !== category) return false;
        if (department !== 'All' && p.department !== department) return false;
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.designation.toLowerCase().includes(q) ||
          p.department.toLowerCase().includes(q) ||
          p.email.toLowerCase().includes(q) ||
          (p.researchInterests ?? []).some((r) => r.toLowerCase().includes(q))
        );
      });
  }, [category, department, query]);

  const counts = useMemo(
    () => ({
      All: PEOPLE_DIRECTORY.length,
      Leadership: PEOPLE_DIRECTORY.filter((p) => p.category === 'Leadership').length,
      Faculty: PEOPLE_DIRECTORY.filter((p) => p.category === 'Faculty').length,
      'Non-Faculty': PEOPLE_DIRECTORY.filter((p) => p.category === 'Non-Faculty').length,
    }),
    []
  );

  return (
    <div className="bg-[var(--bg)] text-[var(--ink)]">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[var(--navy2)] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#581518] via-[#741E21] to-[#8C2428]"
        />
        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 pt-8 pb-9">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/80">
              <li>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-1 hover:text-[#F2C46D] cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Home</span>
                </button>
              </li>
              <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5 opacity-60" /></li>
              <li aria-current="page" className="font-semibold text-[#F2C46D]">
                People Directory
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F2C46D] mb-2">
                Faculty, Leadership &amp; Administration
              </p>
              <h1
                className="font-bold text-white leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
              >
                People Directory &amp; Full Profiles
              </h1>
              <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl">
                Official directory of NIT Srinagar leadership, Heads of Departments, Associate Deans, Centre Chairmen, faculty, and administrative officers with live ORCID/Crossref publication sync and downloadable CVs.
              </p>
            </div>
            <button
              type="button"
              onClick={onBackHome}
              className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/14 border border-white/30 text-white hover:bg-white/22 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>
          </div>

          <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigatePage('publications')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/15 border border-white/25 text-white hover:bg-white/25 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#F2C46D]" />
              <span>Publications Portal</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('patents')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/15 border border-white/25 text-white hover:bg-white/25 cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-[#F2C46D]" />
              <span>Patents &amp; IP</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('org-structure')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/15 border border-white/25 text-white hover:bg-white/25 cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-[#F2C46D]" />
              <span>Organisation Hierarchy</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filters & Cards */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <div className="rounded-xl bg-[var(--card)] border border-[var(--rule)] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Leadership', 'Faculty', 'Non-Faculty'] as const).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--navy)] text-white'
                      : 'bg-[var(--bg)] text-[var(--ink)] border border-[var(--rule)] hover:border-[var(--link)]'
                  }`}
                >
                  {cat} ({counts[cat]})
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="relative sm:col-span-7">
              <Search className="w-4 h-4 text-[var(--mute)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, designation, email, or research topic…"
                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[var(--rule)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--link)]"
              />
            </div>
            <div className="sm:col-span-5">
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                aria-label="Filter by department or office"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--rule)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--link)]"
              >
                <option value="All">All Departments &amp; Offices</option>
                {departments.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <p className="text-xs text-[var(--mute)]">
          Showing <strong className="text-[var(--ink)]">{filtered.length}</strong> profile{filtered.length === 1 ? '' : 's'} with verified official contacts &amp; photos.
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--rule)] bg-[var(--card)] py-14 text-center text-sm text-[var(--mute)]">
            No matching profiles found. Try clearing your search or selecting &ldquo;All&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((person) => (
              <article
                key={person.id}
                className="group rounded-xl bg-[var(--card)] border border-[var(--rule)] hover:border-[var(--link)] p-5 flex flex-col justify-between gap-4 transition-all shadow-[0_4px_16px_-12px_rgba(31,20,22,0.12)]"
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-4">
                    <PersonAvatar name={person.name} src={person.photoUrl} size="md" />
                    <div className="min-w-0 flex-1">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--tint)] border border-[var(--rule)] text-[var(--link)] mb-1">
                        {person.isHoD ? 'HoD' : person.isCentreHead ? 'Centre Head' : person.category}
                      </span>
                      <h2 className="text-[15px] font-bold text-[var(--ink)] group-hover:text-[var(--link)] leading-snug">
                        {person.name}
                      </h2>
                      <p className="text-xs font-medium text-[var(--link)] mt-0.5 leading-snug">
                        {person.designation}
                      </p>
                      <p className="text-[11px] text-[var(--mute)] mt-0.5 truncate">
                        {person.department}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-[var(--mute)] pt-2 border-t border-[var(--rule)]">
                    <a
                      href={`mailto:${person.email}`}
                      className="flex items-center gap-2 hover:text-[var(--link)] truncate"
                    >
                      <Mail className="w-3.5 h-3.5 text-[var(--link)] shrink-0" />
                      <span className="truncate">{person.email}</span>
                    </a>
                    {person.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-[var(--link)] shrink-0" />
                        <span className="truncate">{person.phone}</span>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProfile(person.id)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--tint)] border border-[var(--rule)] text-[var(--link)] hover:bg-[var(--navy)] hover:text-white hover:border-[var(--navy)] transition-colors cursor-pointer"
                >
                  <span>View Full Profile &amp; CV</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
