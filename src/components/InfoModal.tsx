import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { InfoModalKey, SiteAction } from '../data/siteContent';
import { MEDIA, SITE_MENUS } from '../data/siteContent';

interface InfoModalProps {
  infoKey: InfoModalKey | null;
  galleryOpen: boolean;
  onClose: () => void;
  onAction: (action: SiteAction) => void;
}

const INFO_CONTENT: Record<InfoModalKey, { kicker: string; title: string; paragraphs: string[]; meta?: { label: string; value: string }[] }> = {
  director: {
    kicker: 'Director’s Desk',
    title: 'Prof. Anurag Misra',
    paragraphs: [
      'Over two decades of experience in engineering education, research and institutional leadership.',
      '“Our mandate goes beyond training capable engineers — it is to anchor rigorous scientific inquiry, entrepreneurial courage, and public service in one of India’s most distinctive Himalayan landscapes.”',
      'As an Institute of National Importance in Hazratbal, Srinagar, NIT Srinagar continues to strengthen interdisciplinary research laboratories, student innovation incubation, and national placement partnerships.',
    ],
    meta: [
      { label: 'Office', value: 'Directorate Block, Hazratbal Campus' },
      { label: 'Email', value: 'director@nitsri.ac.in' },
      { label: 'Phone', value: '+91-194-2420475' },
    ],
  },
  about: {
    kicker: 'Institute Profile',
    title: 'National Institute of Technology Srinagar',
    paragraphs: [
      'Founded in 1960 as a Regional Engineering College (REC) Srinagar during the Second Five-Year Plan, the institute transitioned to National Institute of Technology Srinagar in 2003 and holds Institute of National Importance status under the NIT Act of 2007.',
      'Situated on the banks of the iconic Dal Lake in Hazratbal, the residential campus houses undergraduate, postgraduate, and doctoral programmes across engineering, applied sciences, humanities, and specialized research centres.',
    ],
    meta: [
      { label: 'Established', value: '1960 (INI status since 2003)' },
      { label: 'NIRF 2025', value: '#73 Engineering' },
      { label: 'Location', value: 'Hazratbal, Srinagar 190006, J&K' },
    ],
  },
  vision: {
    kicker: 'About NIT Srinagar',
    title: 'Vision & Mission',
    paragraphs: [
      'Vision: To establish a global identity in technical education and applied research while addressing regional Himalayan engineering challenges and national technological priorities.',
      'Mission: To nurture technically competent, ethically grounded graduates through rigorous curricula, sponsored research, industry collaboration, and inclusive residential campus life.',
    ],
  },
  bog: {
    kicker: 'Governance',
    title: 'Board of Governors & Statutory Committees',
    paragraphs: [
      'The Board of Governors (BoG) serves as the apex policy-making and oversight body of National Institute of Technology Srinagar under the NITSER Act.',
      'Academic standards are governed by the Senate, while capital planning and infrastructure oversight are managed by the Finance Committee and Building & Works Committee (BWC).',
    ],
  },
  erp: {
    kicker: 'Digital Campus',
    title: 'Samarth ERP Portal',
    paragraphs: [
      'Samarth ERP serves as the integrated academic and administrative platform for semester course registration, attendance tracking, examination forms, fee payments, and grade sheets.',
      'In production, this button links directly to the institute’s live Samarth ERP portal.',
    ],
  },
  webmail: {
    kicker: 'Campus Communication',
    title: 'Institute Webmail',
    paragraphs: [
      'Official @nitsri.ac.in email accounts are provisioned by the Computer Services Centre (CSC) for faculty, staff, scholars, and enrolled students.',
    ],
  },
  rti: {
    kicker: 'Compliance & Disclosures',
    title: 'Right to Information (RTI)',
    paragraphs: [
      'In accordance with the Right to Information Act, 2005, proactive disclosures including annual reports, audited accounts, statutory committee minutes, and CPIO contact details are published here.',
    ],
    meta: [
      { label: 'Registrar', value: 'registrar@nitsri.ac.in' },
      { label: 'Helpline', value: '+91-194-2420475' },
    ],
  },
  placement: {
    kicker: 'Training & Placement Cell',
    title: 'Recruit & Partner with NIT Srinagar',
    paragraphs: [
      'The Training & Placement Cell facilitates campus recruitment drives, six-month internships, technical pre-placement talks, and sponsored industry collaborations across all B.Tech, M.Tech, M.Sc., and MBA cohorts.',
    ],
    meta: [
      { label: 'UG Median Package', value: '₹10.3–11 LPA (top offers > ₹35 LPA)' },
      { label: 'Contact', value: 'tpo@nitsri.ac.in' },
    ],
  },
  visit: {
    kicker: 'Hazratbal Campus',
    title: 'Visit NIT Srinagar',
    paragraphs: [
      'Located beside the western shore of Dal Lake in Hazratbal, Srinagar, approximately 18 km from Srinagar International Airport (SXR) and 14 km from Srinagar Railway Station.',
    ],
    meta: [
      { label: 'Address', value: 'Hazratbal, Srinagar, Jammu & Kashmir 190006, India' },
      { label: 'Switchboard', value: '+91-194-2420475' },
    ],
  },
  alumni: {
    kicker: 'Alumni & International Affairs',
    title: 'NIT Srinagar Alumni Network',
    paragraphs: [
      'Graduates of REC Srinagar and NIT Srinagar lead engineering organizations, research laboratories, public institutions, and startups around the world. Connect for mentorship, reunions, and industry collaboration.',
    ],
  },
  sitemap: {
    kicker: 'Navigation',
    title: 'Website Sitemap',
    paragraphs: [
      'Quickly navigate to any major section of the NIT Srinagar portal:',
    ],
  },
};

const GALLERY_PHOTOS = [
  { src: MEDIA.heroPoster, caption: 'Directorate Block & Central Lawn, Hazratbal Campus' },
  { src: MEDIA.campus2, caption: 'Aerial view overlooking academic blocks & Dal Lake' },
  { src: MEDIA.campus1, caption: 'Residential wings and landscaped courts' },
  { src: MEDIA.campus3, caption: 'Main Faculty Block & central fountain' },
  { src: MEDIA.library, caption: 'Central Library reading spaces' },
  { src: MEDIA.research, caption: 'Central Research Facility (CRF) laboratories' },
];

export function InfoModal({ infoKey, galleryOpen, onClose, onAction }: InfoModalProps) {
  useEffect(() => {
    if (!infoKey && !galleryOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [infoKey, galleryOpen, onClose]);

  if (galleryOpen) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Campus Photo Gallery"
      >
        <div className="absolute inset-0 bg-black/75 backdrop-blur-xs" onClick={onClose} />
        <div className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-xl bg-[var(--card)] border border-[var(--rule)] p-6">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--rule)]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--red)]">
                Hazratbal Campus
              </p>
              <h3 className="text-xl font-bold text-[var(--ink)]">Photo Gallery</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="w-9 h-9 rounded-lg inline-flex items-center justify-center hover:bg-[var(--tint)] text-[var(--ink)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GALLERY_PHOTOS.map((p) => (
              <figure key={p.caption} className="overflow-hidden rounded-lg border border-[var(--rule)] bg-[var(--bg)]">
                <img
                  src={p.src}
                  alt={p.caption}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/10] object-cover"
                />
                <figcaption className="px-3 py-2 text-xs text-[var(--mute)]">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!infoKey) return null;
  const content = INFO_CONTENT[infoKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div className="absolute inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl bg-[var(--card)] border border-[var(--rule)] p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--rule)]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--red)] mb-1">
              {content.kicker}
            </p>
            <h3 id="info-modal-title" className="text-2xl font-bold text-[var(--ink)]">
              {content.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[var(--mute)] hover:bg-[var(--tint)] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-5 space-y-4">
          {content.paragraphs.map((p, idx) => (
            <p key={idx} className="text-[15px] leading-relaxed text-[var(--ink)]">
              {p}
            </p>
          ))}

          {content.meta && (
            <dl className="mt-4 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              {content.meta.map((m) => (
                <div key={m.label} className="py-2.5 grid grid-cols-3 gap-4 text-sm">
                  <dt className="font-medium text-[var(--mute)]">{m.label}</dt>
                  <dd className="col-span-2 text-[var(--ink)]">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {infoKey === 'sitemap' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 pt-2">
              {SITE_MENUS.filter((m) => m.columns).map((m) => (
                <div key={m.id}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--red)] mb-2">
                    {m.label}
                  </p>
                  <ul className="space-y-1">
                    {m.columns![0].links.slice(0, 5).map((l) => (
                      <li key={l.label}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onAction(l.action);
                          }}
                          className="text-xs text-[var(--ink)] hover:text-[var(--link)] hover:underline cursor-pointer text-left"
                        >
                          {l.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-[var(--rule)] flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#A12A2E] text-white hover:brightness-110 transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
