import type { PersonProfile } from '../data/peopleDirectory';

export interface LivePublication {
  title: string;
  year: string;
  venue: string;
  type: string;
  doi?: string;
  url?: string;
  source: 'ORCID' | 'Crossref';
}

export interface LiveAcademicProfile {
  orcidId?: string;
  biography?: string;
  keywords: string[];
  employments: string[];
  educations: string[];
  publications: LivePublication[];
  externalLinks: { label: string; url: string }[];
  sourceLabel: string;
  syncedAt: string;
}

const CACHE_PREFIX = 'nitsri_academic_v1_';
const CUSTOM_ORCID_PREFIX = 'nitsri_orcid_override_';
const CACHE_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function normalizeName(name: string): string {
  return name
    .replace(/^(prof\.|dr\.|mr\.|mrs\.|ms\.|shri|smt\.)\s*/gi, '')
    .replace(/[^a-zA-Z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getCustomOrcid(personId: string): string | null {
  try {
    return localStorage.getItem(`${CUSTOM_ORCID_PREFIX}${personId}`);
  } catch {
    return null;
  }
}

export function setCustomOrcid(personId: string, orcidId: string): void {
  const clean = orcidId.trim().replace(/^https?:\/\/orcid\.org\//i, '');
  try {
    if (clean) {
      localStorage.setItem(`${CUSTOM_ORCID_PREFIX}${personId}`, clean);
    } else {
      localStorage.removeItem(`${CUSTOM_ORCID_PREFIX}${personId}`);
    }
    localStorage.removeItem(`${CACHE_PREFIX}${personId}`);
  } catch {
    // ignore storage quota errors
  }
}

export function readCachedProfile(personId: string): LiveAcademicProfile | null {
  try {
    const raw = localStorage.getItem(`${CACHE_PREFIX}${personId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { ts: number; data: LiveAcademicProfile };
    if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCachedProfile(personId: string, data: LiveAcademicProfile): void {
  try {
    localStorage.setItem(`${CACHE_PREFIX}${personId}`, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // ignore storage quota errors
  }
}

async function fetchJson(url: string, headers: Record<string, string> = {}): Promise<unknown> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 9000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json', ...headers },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    window.clearTimeout(timer);
  }
}

async function searchOrcidId(personName: string): Promise<string | null> {
  const clean = normalizeName(personName);
  const parts = clean.split(' ').filter(Boolean);
  if (parts.length === 0) return null;
  const family = parts[parts.length - 1];
  const given = parts[0];

  const query = `family-name:${family} AND given-names:${given} AND affiliation-org-name:"National Institute of Technology Srinagar"`;
  try {
    const data = (await fetchJson(
      `https://pub.orcid.org/v3.0/search/?q=${encodeURIComponent(query)}&rows=3`
    )) as { result?: Array<{ 'orcid-identifier'?: { path?: string } }> };
    const hit = data.result?.[0]?.['orcid-identifier']?.path;
    if (hit) return hit;
  } catch {
    // try broader query
  }

  // Broader affiliation keyword fallback (NIT Srinagar)
  const broadQuery = `family-name:${family} AND given-names:${given} AND affiliation-org-name:"NIT Srinagar"`;
  try {
    const data = (await fetchJson(
      `https://pub.orcid.org/v3.0/search/?q=${encodeURIComponent(broadQuery)}&rows=3`
    )) as { result?: Array<{ 'orcid-identifier'?: { path?: string } }> };
    return data.result?.[0]?.['orcid-identifier']?.path ?? null;
  } catch {
    return null;
  }
}

interface OrcidRecordJson {
  person?: {
    biography?: { content?: string };
    keywords?: { keyword?: Array<{ content?: string }> };
    'researcher-urls'?: {
      'researcher-url'?: Array<{ 'url-name'?: string; url?: { value?: string } }>;
    };
  };
  'activities-summary'?: {
    employments?: {
      'affiliation-group'?: Array<{
        summaries?: Array<{
          'employment-summary'?: {
            'role-title'?: string;
            organization?: { name?: string };
            'start-date'?: { year?: { value?: string } };
          };
        }>;
      }>;
    };
    educations?: {
      'affiliation-group'?: Array<{
        summaries?: Array<{
          'education-summary'?: {
            'role-title'?: string;
            organization?: { name?: string };
            'end-date'?: { year?: { value?: string } };
          };
        }>;
      }>;
    };
    works?: {
      group?: Array<{
        'work-summary'?: Array<{
          title?: { title?: { value?: string } };
          'publication-date'?: { year?: { value?: string } };
          'journal-title'?: { value?: string };
          type?: string;
          'external-ids'?: {
            'external-id'?: Array<{
              'external-id-type'?: string;
              'external-id-value'?: string;
              'external-id-url'?: { value?: string };
            }>;
          };
        }>;
      }>;
    };
  };
}

function parseOrcidRecord(orcidId: string, record: OrcidRecordJson): LiveAcademicProfile {
  const bio = record.person?.biography?.content?.trim();
  const keywords = (record.person?.keywords?.keyword ?? [])
    .map((k) => k.content?.trim())
    .filter((v): v is string => Boolean(v))
    .slice(0, 10);

  const externalLinks = (record.person?.['researcher-urls']?.['researcher-url'] ?? [])
    .map((r) => ({ label: r['url-name'] ?? 'Profile', url: r.url?.value ?? '' }))
    .filter((x) => Boolean(x.url))
    .slice(0, 5);

  const employments = (record['activities-summary']?.employments?.['affiliation-group'] ?? [])
    .map((g) => g.summaries?.[0]?.['employment-summary'])
    .filter(Boolean)
    .map((e) => {
      const role = e?.['role-title'] ?? 'Faculty / Staff';
      const org = e?.organization?.name ?? '';
      const yr = e?.['start-date']?.year?.value;
      return `${role}${org ? `, ${org}` : ''}${yr ? ` (${yr}–)` : ''}`;
    })
    .slice(0, 5);

  const educations = (record['activities-summary']?.educations?.['affiliation-group'] ?? [])
    .map((g) => g.summaries?.[0]?.['education-summary'])
    .filter(Boolean)
    .map((ed) => {
      const deg = ed?.['role-title'] ?? 'Degree';
      const org = ed?.organization?.name ?? '';
      const yr = ed?.['end-date']?.year?.value;
      return `${deg}${org ? `, ${org}` : ''}${yr ? ` (${yr})` : ''}`;
    })
    .slice(0, 5);

  const publications: LivePublication[] = (record['activities-summary']?.works?.group ?? [])
    .map((g) => g['work-summary']?.[0])
    .filter(Boolean)
    .map((w) => {
      const doiObj = w?.['external-ids']?.['external-id']?.find(
        (id) => id['external-id-type']?.toLowerCase() === 'doi'
      );
      const doi = doiObj?.['external-id-value'];
      return {
        title: w?.title?.title?.value ?? 'Untitled Work',
        year: w?.['publication-date']?.year?.value ?? '—',
        venue: w?.['journal-title']?.value ?? 'Peer-Reviewed Venue',
        type: (w?.type ?? 'journal-article').replace(/-/g, ' '),
        doi,
        url: doi ? `https://doi.org/${doi}` : doiObj?.['external-id-url']?.value,
        source: 'ORCID' as const,
      };
    })
    .sort((a, b) => Number(b.year || 0) - Number(a.year || 0))
    .slice(0, 20);

  return {
    orcidId,
    biography: bio,
    keywords,
    employments,
    educations,
    publications,
    externalLinks,
    sourceLabel: `ORCID Public API (${orcidId})`,
    syncedAt: new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  };
}

interface CrossrefResponse {
  message?: {
    items?: Array<{
      title?: string[];
      DOI?: string;
      URL?: string;
      type?: string;
      'container-title'?: string[];
      published?: { 'date-parts'?: number[][] };
      issued?: { 'date-parts'?: number[][] };
      author?: Array<{ given?: string; family?: string; affiliation?: Array<{ name?: string }> }>;
    }>;
  };
}

async function fetchCrossrefPublications(personName: string): Promise<LivePublication[]> {
  const clean = normalizeName(personName);
  const parts = clean.split(' ').filter(Boolean);
  if (parts.length < 2) return [];
  const lastName = parts[parts.length - 1].toLowerCase();

  try {
    const query = `${clean} Srinagar`;
    const data = (await fetchJson(
      `https://api.crossref.org/works?query.author=${encodeURIComponent(clean)}&query.affiliation=${encodeURIComponent('NIT Srinagar')}&rows=12&sort=published&order=desc`
    )) as CrossrefResponse;

    const items = data.message?.items ?? [];
    const filtered = items.filter((item) => {
      const authors = item.author ?? [];
      return authors.some((a) => (a.family ?? '').toLowerCase().includes(lastName));
    });

    const sourceList = filtered.length > 0 ? filtered : items.slice(0, 5);
    return sourceList.slice(0, 12).map((item) => {
      const yr =
        item.published?.['date-parts']?.[0]?.[0] ??
        item.issued?.['date-parts']?.[0]?.[0];
      return {
        title: item.title?.[0] ?? `Publication (${query})`,
        year: yr ? String(yr) : '—',
        venue: item['container-title']?.[0] ?? 'Academic Publication',
        type: (item.type ?? 'article').replace(/-/g, ' '),
        doi: item.DOI,
        url: item.DOI ? `https://doi.org/${item.DOI}` : item.URL,
        source: 'Crossref' as const,
      };
    });
  } catch {
    return [];
  }
}

export async function syncAcademicProfile(
  person: PersonProfile,
  forceRefresh = false
): Promise<LiveAcademicProfile> {
  if (!forceRefresh) {
    const cached = readCachedProfile(person.id);
    if (cached) return cached;
  }

  const overrideOrcid = getCustomOrcid(person.id);
  const targetOrcid = overrideOrcid || person.orcidId || (await searchOrcidId(person.name));

  let profile: LiveAcademicProfile | null = null;

  if (targetOrcid) {
    try {
      const record = (await fetchJson(
        `https://pub.orcid.org/v3.0/${encodeURIComponent(targetOrcid)}/record`
      )) as OrcidRecordJson;
      profile = parseOrcidRecord(targetOrcid, record);
    } catch {
      // fall through to Crossref
    }
  }

  if (profile && profile.publications.length >= 3) {
    writeCachedProfile(person.id, profile);
    return profile;
  }

  // Supplement or populate via Crossref API (open, DOI-verified, zero API key)
  const crossrefPubs = await fetchCrossrefPublications(person.name);

  if (profile) {
    const seen = new Set(profile.publications.map((p) => (p.doi ?? p.title).toLowerCase()));
    const merged = [...profile.publications];
    for (const pub of crossrefPubs) {
      const key = (pub.doi ?? pub.title).toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(pub);
      }
    }
    profile = {
      ...profile,
      publications: merged.slice(0, 20),
      sourceLabel:
        crossrefPubs.length > 0
          ? `ORCID (${targetOrcid}) + Crossref`
          : profile.sourceLabel,
    };
    writeCachedProfile(person.id, profile);
    return profile;
  }

  const result: LiveAcademicProfile = {
    orcidId: targetOrcid ?? undefined,
    keywords: [],
    employments: [],
    educations: [],
    publications: crossrefPubs,
    externalLinks: [],
    sourceLabel:
      crossrefPubs.length > 0
        ? 'Crossref Open DOI Index'
        : 'NIT Srinagar Directory (no public ORCID matched yet)',
    syncedAt: new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  };

  writeCachedProfile(person.id, result);
  return result;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadProfileCV(person: PersonProfile, liveData: LiveAcademicProfile | null): void {
  const pubsHtml =
    liveData && liveData.publications.length > 0
      ? liveData.publications
          .map(
            (p) =>
              `<li style="margin-bottom:8px;">
                <strong>${escapeHtml(p.title)}</strong><br/>
                <span style="color:#4a3b3d;font-size:12px;">${escapeHtml(p.venue)} · ${escapeHtml(p.year)} · ${escapeHtml(p.type)}${p.doi ? ` · DOI: ${escapeHtml(p.doi)}` : ''}</span>
              </li>`
          )
          .join('')
      : `<li style="color:#555;font-size:13px;">No live ORCID/Crossref works synced yet. Link an ORCID ID on the profile page to auto-populate publications.</li>`;

  const interests =
    liveData && liveData.keywords.length > 0
      ? Array.from(new Set([...(person.researchInterests ?? []), ...liveData.keywords]))
      : person.researchInterests ?? [];

  const interestsHtml =
    interests.length > 0
      ? `<section><h2>Research &amp; Expertise</h2><p>${interests.map((k) => `<span class="tag">${escapeHtml(k)}</span>`).join(' ')}</p></section>`
      : '';

  const employmentsHtml =
    liveData && liveData.employments.length > 0
      ? `<section><h2>Academic &amp; Administrative Positions (ORCID)</h2><ul>${liveData.employments.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}</ul></section>`
      : '';

  const educationsHtml =
    liveData && liveData.educations.length > 0
      ? `<section><h2>Education (ORCID)</h2><ul>${liveData.educations.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}</ul></section>`
      : '';

  const bioText = liveData?.biography || person.bio;
  const generatedOn = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(person.name)} — Curriculum Vitae | NIT Srinagar</title>
<style>
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Segoe UI", system-ui, Arial, sans-serif; color: #1f1416; line-height: 1.48; background: #fff; }
  .banner { background: #741E21; color: #fff; padding: 22px 26px; display: flex; align-items: center; gap: 20px; border-bottom: 4px solid #C98A1B; }
  .avatar { width: 88px; height: 88px; border-radius: 50%; object-fit: cover; object-position: top; border: 3px solid #F2C46D; background: #A12A2E; flex-shrink: 0; }
  .banner h1 { margin: 0; font-size: 22px; letter-spacing: -0.01em; }
  .banner .role { margin: 3px 0 0; font-size: 13.5px; color: #F2C46D; font-weight: 600; }
  .banner .dept { margin: 2px 0 0; font-size: 12.5px; opacity: 0.92; }
  .contact { background: #faf4f4; border-bottom: 1px solid #e7d8da; padding: 11px 26px; font-size: 12px; display: flex; flex-wrap: wrap; gap: 10px 22px; color: #3a2326; }
  main { padding: 18px 26px; }
  section { margin-bottom: 18px; page-break-inside: avoid; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #741E21; border-bottom: 1.5px solid #e7d8da; padding-bottom: 4px; margin: 0 0 8px; }
  p { margin: 0; font-size: 13px; }
  ul, ol { margin: 0; padding-left: 18px; font-size: 12.5px; }
  .tag { display: inline-block; background: #faf4f4; border: 1px solid #dcc4c6; color: #741E21; font-size: 11px; padding: 2px 8px; border-radius: 99px; margin: 2px 3px 2px 0; }
  footer { border-top: 1px solid #e7d8da; padding: 10px 26px; font-size: 11px; color: #6b585b; display: flex; justify-content: space-between; }
  .print-btn { position: fixed; top: 14px; right: 14px; background: #A12A2E; color: #fff; border: 0; border-radius: 99px; padding: 8px 16px; font-size: 12px; font-weight: 600; cursor: pointer; }
  @media print { .print-btn { display: none; } }
</style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">Print / Save PDF</button>
  <div class="banner">
    <img class="avatar" src="${escapeHtml(person.photoUrl)}" alt="${escapeHtml(person.name)}" referrerpolicy="no-referrer" />
    <div>
      <h1>${escapeHtml(person.name)}</h1>
      <p class="role">${escapeHtml(person.designation)}${person.secondaryRole ? ` · ${escapeHtml(person.secondaryRole)}` : ''}</p>
      <p class="dept">${escapeHtml(person.department)} · National Institute of Technology Srinagar</p>
    </div>
  </div>
  <div class="contact">
    <span><strong>Email:</strong> ${escapeHtml(person.email)}</span>
    ${person.phone ? `<span><strong>Phone:</strong> ${escapeHtml(person.phone)}</span>` : ''}
    <span><strong>Office:</strong> ${escapeHtml(person.office)}</span>
    ${liveData?.orcidId ? `<span><strong>ORCID:</strong> ${escapeHtml(liveData.orcidId)}</span>` : ''}
  </div>
  <main>
    <section>
      <h2>Profile Summary</h2>
      <p>${escapeHtml(bioText)}</p>
    </section>
    ${interestsHtml}
    ${employmentsHtml}
    ${educationsHtml}
    <section>
      <h2>Selected Publications &amp; Scholarly Works (${liveData?.publications.length ?? 0})</h2>
      <ol>${pubsHtml}</ol>
    </section>
  </main>
  <footer>
    <span>Generated from NIT Srinagar Portal · Source: ${escapeHtml(liveData?.sourceLabel ?? 'Institute Directory')}</span>
    <span>Updated: ${escapeHtml(generatedOn)}</span>
  </footer>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = `${person.id}-nitsri-cv.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
}
