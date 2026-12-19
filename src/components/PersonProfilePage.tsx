import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  Check,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Home,
  Link2,
  Mail,
  MapPin,
  Phone,
  Printer,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { PersonProfile } from '../data/peopleDirectory';
import type { PageId } from '../data/pageCatalog';
import { LAST_SITE_UPDATED } from '../data/pageCatalog';
import {
  downloadProfileCV,
  getCustomOrcid,
  setCustomOrcid,
  syncAcademicProfile,
  type LiveAcademicProfile,
} from '../services/academicApi';
import { PersonAvatar } from './PersonAvatar';
import { PageRoadmap } from './PageRoadmap';

interface PersonProfilePageProps {
  person: PersonProfile;
  onBackDirectory: () => void;
  onBackHome: () => void;
  onNavigatePage: (pageId: PageId, param?: string) => void;
}

export function PersonProfilePage({
  person,
  onBackDirectory,
  onBackHome,
  onNavigatePage,
}: PersonProfilePageProps) {
  const [liveData, setLiveData] = useState<LiveAcademicProfile | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [editingOrcid, setEditingOrcid] = useState(false);
  const [orcidInput, setOrcidInput] = useState('');
  const [pubFilter, setPubFilter] = useState('');

  useEffect(() => {
    let active = true;
    setLiveData(null);
    setEditingOrcid(false);
    setOrcidInput(getCustomOrcid(person.id) ?? person.orcidId ?? '');
    setSyncing(true);

    syncAcademicProfile(person, false)
      .then((res) => {
        if (active) setLiveData(res);
      })
      .finally(() => {
        if (active) setSyncing(false);
      });

    return () => {
      active = false;
    };
  }, [person]);

  async function handleRefresh() {
    setSyncing(true);
    try {
      const res = await syncAcademicProfile(person, true);
      setLiveData(res);
    } finally {
      setSyncing(false);
    }
  }

  async function handleSaveOrcid() {
    setCustomOrcid(person.id, orcidInput);
    setEditingOrcid(false);
    await handleRefresh();
  }

  function handleCopyEmail() {
    navigator.clipboard?.writeText(person.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const combinedInterests = Array.from(
    new Set([...(person.researchInterests ?? []), ...(liveData?.keywords ?? [])])
  );

  const visiblePublications = (liveData?.publications ?? []).filter((p) => {
    if (!pubFilter.trim()) return true;
    const q = pubFilter.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.venue.toLowerCase().includes(q) ||
      p.year.toLowerCase().includes(q)
    );
  });

  const roadmapSteps = [
    { id: 'prof-about', step: '01', title: 'Profile & Bio', subtitle: person.designation },
    { id: 'prof-sync', step: '02', title: 'Live ORCID Sync', subtitle: liveData?.orcidId ?? 'Auto-updated API' },
    { id: 'prof-publications', step: '03', title: 'Publications', subtitle: `${liveData?.publications.length ?? 0} live works` },
    { id: 'prof-patents', step: '04', title: 'Patents & IP', subtitle: 'Research output' },
    ...(liveData?.employments.length || liveData?.educations.length
      ? [{ id: 'prof-career', step: '05', title: 'Career & Education', subtitle: 'ORCID record' }]
      : []),
    { id: 'prof-contact', step: liveData?.employments.length || liveData?.educations.length ? '06' : '05', title: 'Contact & CV', subtitle: 'Resume download' },
  ];

  const primaryPhone = person.phone?.split('·')[0]?.trim();

  return (
    <div className="bg-[var(--bg)] text-[var(--ink)]">
      {/* Maroon Institutional Profile Hero */}
      <section className="relative overflow-hidden bg-[var(--navy2)] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#581518] via-[#741E21] to-[#8C2428]"
        />
        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 pt-7 pb-9">
          {/* GIGW Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-5 print:hidden">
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
              <li>
                <button
                  type="button"
                  onClick={onBackDirectory}
                  className="hover:text-[#F2C46D] cursor-pointer"
                >
                  People Directory
                </button>
              </li>
              <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5 opacity-60" /></li>
              <li aria-current="page" className="font-semibold text-[#F2C46D]">{person.name}</li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center gap-6 sm:gap-8">
            <PersonAvatar name={person.name} src={person.photoUrl} size="xl" />

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F2C46D]/20 text-[#F2C46D] border border-[#F2C46D]/40">
                  {person.category}
                </span>
                {person.isHoD && (
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 text-white border border-white/25">
                    Head of Department
                  </span>
                )}
                {person.isCentreHead && (
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 text-white border border-white/25">
                    Centre Head
                  </span>
                )}
              </div>

              <h1
                className="font-bold text-white leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)' }}
              >
                {person.name}
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#F2C46D] mt-1">
                {person.designation}
              </p>
              {person.secondaryRole && (
                <p className="text-sm text-white/85 mt-0.5">{person.secondaryRole}</p>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#F2C46D] shrink-0" />
                  <span>{person.department}</span>
                </span>
                <a
                  href={`mailto:${person.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#F2C46D] underline-offset-2 hover:underline"
                >
                  <Mail className="w-4 h-4 text-[#F2C46D] shrink-0" />
                  <span>{person.email}</span>
                </a>
                {person.phone && (
                  <a
                    href={`tel:${primaryPhone?.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#F2C46D] underline-offset-2 hover:underline"
                  >
                    <Phone className="w-4 h-4 text-[#F2C46D] shrink-0" />
                    <span>{person.phone}</span>
                  </a>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 print:hidden">
                <button
                  type="button"
                  onClick={() => downloadProfileCV(person, liveData)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#F2C46D] text-[#3a1214] hover:brightness-105 transition-all cursor-pointer shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume / CV</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-white/14 border border-white/30 text-white hover:bg-white/22 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Profile</span>
                </button>
                <button
                  type="button"
                  onClick={onBackDirectory}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All People</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-lg font-bold text-[#F2C46D] tabular-nums">
                {syncing && !liveData ? '…' : liveData?.publications.length ?? 0}
              </p>
              <p className="text-xs text-white/80">Synced Publications</p>
            </div>
            <div>
              <p className="text-lg font-bold text-[#F2C46D] truncate">
                {liveData?.orcidId ? 'Connected' : 'Auto-Match'}
              </p>
              <p className="text-xs text-white/80">ORCID Status</p>
            </div>
            <div>
              <p className="text-lg font-bold text-[#F2C46D]">{person.category}</p>
              <p className="text-xs text-white/80">Cadre / Group</p>
            </div>
            <div>
              <p className="text-lg font-bold text-[#F2C46D]">Updated</p>
              <p className="text-xs text-white/80">{liveData?.syncedAt ?? LAST_SITE_UPDATED}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Right-Side Vertical Roadmap */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6 min-w-0">
            {/* GIGW Ownership Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-[var(--card)] border border-[var(--rule)] text-xs text-[var(--mute)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--link)]" />
                <span>
                  Profile Maintained by: <strong className="text-[var(--ink)]">{person.department}</strong>
                </span>
              </span>
              <span>Last Reviewed: {LAST_SITE_UPDATED}</span>
            </div>

            {/* 01 About & Expertise */}
            <section
              id="prof-about"
              className="scroll-mt-24 rounded-xl bg-[var(--card)] border border-[var(--rule)] p-5 sm:p-7 space-y-4"
            >
              <h2 className="text-xl font-bold text-[var(--link)] border-b border-[var(--rule)] pb-2.5">
                Biography &amp; Areas of Expertise
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--ink)]">
                {liveData?.biography || person.bio}
              </p>

              {combinedInterests.length > 0 && (
                <div className="pt-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--mute)] mb-2">
                    Research &amp; Domain Keywords
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {combinedInterests.map((topic) => (
                      <span
                        key={topic}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--tint)] border border-[var(--rule)] text-[var(--link)]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                {person.deptId && (
                  <button
                    type="button"
                    onClick={() => onNavigatePage('department-detail', person.deptId)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-[var(--rule)] bg-[var(--bg)] text-[var(--link)] hover:border-[var(--link)] cursor-pointer"
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Visit {person.department} Page</span>
                  </button>
                )}
                {person.officialProfileUrl && (
                  <a
                    href={person.officialProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-[var(--rule)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--link)]"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--link)]" />
                    <span>Official nitsri.ac.in Listing</span>
                  </a>
                )}
              </div>
            </section>

            {/* 02 Live ORCID & Crossref Sync Bar */}
            <section
              id="prof-sync"
              className="scroll-mt-24 rounded-xl bg-[var(--tint)] border border-[#A12A2E]/25 p-5 sm:p-6 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--link)]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Live Academic API Integration</span>
                  </p>
                  <p className="text-sm text-[var(--ink)] mt-1">
                    Source: <strong>{syncing ? 'Querying ORCID & Crossref…' : liveData?.sourceLabel ?? 'Pending sync'}</strong>
                  </p>
                  {liveData?.orcidId && (
                    <a
                      href={`https://orcid.org/${liveData.orcidId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[var(--link)] hover:underline mt-0.5"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>https://orcid.org/{liveData.orcidId}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 print:hidden">
                  <button
                    type="button"
                    disabled={syncing}
                    onClick={handleRefresh}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--navy)] text-white hover:brightness-110 disabled:opacity-60 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
                    <span>{syncing ? 'Syncing…' : 'Re-sync Live'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingOrcid((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--card)] border border-[var(--rule)] text-[var(--ink)] hover:border-[var(--link)] cursor-pointer"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>{editingOrcid ? 'Cancel' : 'Link ORCID ID'}</span>
                  </button>
                </div>
              </div>

              {editingOrcid && (
                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-[var(--rule)]">
                  <input
                    type="text"
                    value={orcidInput}
                    onChange={(e) => setOrcidInput(e.target.value)}
                    placeholder="e.g. 0000-0002-1825-0097"
                    className="flex-1 px-3.5 py-2 rounded-lg border border-[var(--rule)] bg-[var(--card)] text-sm text-[var(--ink)] font-mono focus:outline-none focus:border-[var(--link)]"
                  />
                  <button
                    type="button"
                    onClick={handleSaveOrcid}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#A12A2E] text-white hover:brightness-110 cursor-pointer whitespace-nowrap"
                  >
                    Save &amp; Sync ORCID
                  </button>
                </div>
              )}

              <p className="text-[11px] text-[var(--mute)]">
                Automatically pulls public publications, DOIs, positions, and education from ORCID Public API v3.0 and Crossref Open Index. Downloaded Resume/CV always includes the latest synced data.
              </p>
            </section>

            {/* 03 Live Publications */}
            <section
              id="prof-publications"
              className="scroll-mt-24 rounded-xl bg-[var(--card)] border border-[var(--rule)] p-5 sm:p-7 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] pb-3">
                <h2 className="text-xl font-bold text-[var(--link)] inline-flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  <span>Publications ({liveData?.publications.length ?? 0})</span>
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigatePage('publications')}
                  className="text-xs font-semibold text-[var(--link)] hover:underline cursor-pointer"
                >
                  Institute Publications →
                </button>
              </div>

              {(liveData?.publications.length ?? 0) > 4 && (
                <input
                  type="search"
                  value={pubFilter}
                  onChange={(e) => setPubFilter(e.target.value)}
                  placeholder="Filter publications by title, journal, or year…"
                  className="w-full px-3.5 py-2 rounded-lg border border-[var(--rule)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--link)]"
                />
              )}

              {syncing && !liveData ? (
                <div className="py-10 text-center text-sm text-[var(--mute)]">
                  Fetching live scholarly records from ORCID &amp; Crossref…
                </div>
              ) : visiblePublications.length === 0 ? (
                <div className="py-8 px-4 rounded-xl bg-[var(--bg)] border border-dashed border-[var(--rule)] text-center space-y-2">
                  <p className="text-sm font-semibold text-[var(--ink)]">
                    No public ORCID or Crossref publications matched automatically.
                  </p>
                  <p className="text-xs text-[var(--mute)] max-w-md mx-auto">
                    Use &ldquo;Link ORCID ID&rdquo; above to bind this profile to an exact ORCID record — publications and Resume/CV will update immediately.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--rule)]">
                  {visiblePublications.map((pub, idx) => (
                    <li key={`${pub.doi ?? pub.title}-${idx}`} className="py-3.5 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                        <span className="px-2 py-0.5 rounded-full bg-[var(--navy)] text-white tabular-nums">
                          {pub.year}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[var(--tint)] border border-[var(--rule)] text-[var(--link)]">
                          {pub.source}
                        </span>
                        <span className="text-[var(--mute)]">{pub.type}</span>
                      </div>
                      <p className="text-sm sm:text-[15px] font-semibold text-[var(--ink)] leading-snug">
                        {pub.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--mute)]">
                        <span>{pub.venue}</span>
                        {pub.url && (
                          <a
                            href={pub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[var(--link)] hover:underline"
                          >
                            <span>{pub.doi ? `DOI: ${pub.doi}` : 'View Record'}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* 04 Patents & IP */}
            <section
              id="prof-patents"
              className="scroll-mt-24 rounded-xl bg-[var(--card)] border border-[var(--rule)] p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <h2 className="text-lg font-bold text-[var(--link)] inline-flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  <span>Patents &amp; Intellectual Property</span>
                </h2>
                <p className="text-sm text-[var(--mute)] mt-1 leading-relaxed">
                  Explore patents filed, published, and granted across NIT Srinagar departments and IIED Centre innovation cells.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigatePage('patents')}
                className="self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[var(--navy)] text-white hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Patents Portal</span>
              </button>
            </section>

            {/* 05 Career & Education (when ORCID returns data) */}
            {(liveData?.employments.length || liveData?.educations.length) ? (
              <section
                id="prof-career"
                className="scroll-mt-24 rounded-xl bg-[var(--card)] border border-[var(--rule)] p-5 sm:p-7 space-y-5"
              >
                <h2 className="text-xl font-bold text-[var(--link)] border-b border-[var(--rule)] pb-2.5 inline-flex items-center gap-2 w-full">
                  <GraduationCap className="w-5 h-5" />
                  <span>Academic Record (ORCID)</span>
                </h2>
                {liveData.employments.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--mute)] mb-2">
                      Positions &amp; Affiliations
                    </h3>
                    <ul className="space-y-1.5 text-sm text-[var(--ink)]">
                      {liveData.employments.map((emp, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C98A1B] mt-2 shrink-0" />
                          <span>{emp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {liveData.educations.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--mute)] mb-2">
                      Education
                    </h3>
                    <ul className="space-y-1.5 text-sm text-[var(--ink)]">
                      {liveData.educations.map((ed, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#A12A2E] mt-2 shrink-0" />
                          <span>{ed}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            ) : null}

            {/* 06 Contact & CV Download */}
            <section
              id="prof-contact"
              className="scroll-mt-24 rounded-xl bg-[var(--card)] border border-[var(--rule)] p-5 sm:p-7 space-y-4"
            >
              <h2 className="text-xl font-bold text-[var(--link)] border-b border-[var(--rule)] pb-2.5">
                Official Contact &amp; Resume
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--rule)] space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--mute)]">Email Address</p>
                  <div className="flex items-center justify-between gap-2">
                    <a href={`mailto:${person.email}`} className="font-semibold text-[var(--link)] hover:underline truncate">
                      {person.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="p-1.5 rounded-md border border-[var(--rule)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--link)] cursor-pointer shrink-0"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--rule)] space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--mute)]">Phone / Exchange</p>
                  <p className="font-semibold text-[var(--ink)]">{person.phone ?? '0194-2422032 (Institute Exchange)'}</p>
                </div>
                <div className="sm:col-span-2 p-4 rounded-xl bg-[var(--bg)] border border-[var(--rule)] flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[var(--link)] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--mute)]">Office Location</p>
                    <p className="font-medium text-[var(--ink)] mt-0.5">{person.office}</p>
                  </div>
                </div>
              </div>
              <div className="pt-1 flex flex-wrap gap-2.5 print:hidden">
                <button
                  type="button"
                  onClick={() => downloadProfileCV(person, liveData)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#A12A2E] text-white hover:brightness-110 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Auto-Updated CV (HTML / PDF Print)</span>
                </button>
              </div>
            </section>
          </div>

          {/* Right-Side Sticky Roadmap */}
          <div className="lg:col-span-4 print:hidden">
            <PageRoadmap
              title="Profile Roadmap"
              steps={roadmapSteps}
              quickLinks={[
                { label: 'Publications Portal', pageId: 'publications' },
                { label: 'Patents & IP', pageId: 'patents' },
                { label: 'Organisation Structure', pageId: 'org-structure' },
                { label: 'Telephone Directory', pageId: 'directories' },
              ]}
              contact={{
                office: person.name,
                email: person.email,
                phone: person.phone ?? '0194-2422032',
                location: 'Hazratbal Campus, Srinagar 190006',
              }}
              onNavigatePage={onNavigatePage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
