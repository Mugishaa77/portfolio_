import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';

/* ─── Palette ──────────────────────────────────────────────────────────────
   Basalt Black  var(--ink)   Leaf Green  var(--leaf)
   Sea Grey      var(--stone)   Tangerine   var(--citrus)
   ────────────────────────────────────────────────────────────────────── */
const fontVoice = "'EB Garamond', Georgia, serif";
const fontHead = "'Cormorant Garamond', Georgia, serif";

const ACCENTS = ['var(--leaf)', 'var(--citrus)', 'var(--accent-3)', 'var(--accent-4)'];

interface Job {
  when: string;
  role: string;
  org: string;
  orgNote: string;
  headline: string;
  proof: string[];
  points: string[];
  tags: string[];
  link?: { href: string; label: string };
}

const jobs: Job[] = [
  {
    when: 'Mar 2026 – Present',
    role: 'Software Engineer',
    org: 'VeGrid',
    orgNote: 'Solar-as-a-Service · Kenya',
    headline: 'VeGrid Energy Management Platform',
    proof: ['391 commits · #1 of 7 contributors', '74 of 116 merged PRs', '3 Android apps'],
    points: [
      'Lead engineer on a multi-role Django platform with portals for customers, installers and their teams, distributors, dealers, financiers and investors, built on an 83-model domain.',
      'Real-time solar monitoring on the DeyeCloud and Solis APIs. Celery jobs ingest PV, battery, grid and load data every minute, raise alerts and build daily and monthly reports. Time-series data lives in its own PostgreSQL database behind a Django router.',
      'The installation workflow end to end: applications, site surveys and load calculations, RFQs to distributors, automated quotations, work orders, incidents, invoicing and M-Pesa payments.',
      'Three Capacitor Android apps and an in-app WebRTC call centre. Customers and partners call support from the app, every call is logged with call-backs, and accepting one opens a pre-filled incident.',
      'OTP login over SMS and email, RBAC and installer SLAs. Code ships through GitHub Actions CI with Postgres and Redis service containers, SSH deploys, and Trivy and Gitleaks scans.',
    ],
    tags: ['Python', 'Django', 'DRF', 'Celery', 'Redis', 'PostgreSQL', 'Docker', 'GitHub Actions', 'Capacitor', 'WebRTC'],
    link: { href: 'https://www.vegrid.co.ke/', label: 'vegrid.co.ke' },
  },
  {
    when: 'Dec 2024 – Sep 2025',
    role: 'Frontend Engineer',
    org: 'DataDrive Africa',
    orgNote: 'Fleet & logistics data SaaS',
    headline: 'DataDrive Dashboard & Website',
    proof: ['111 of 129 dashboard commits (86%)', '38 commits · 5 PRs on the website'],
    points: [
      'Lead engineer on the React and TypeScript dashboard, built on a Django REST API hosted on AWS.',
      'Designed a multi-step onboarding engine for individual, business and enterprise accounts, with shared state, per-step validation, reset logic, and country and dialling-code selectors.',
      'Built the driver and business screens (deliveries, payments, invoices, profile, settings) plus accessible form primitives on Radix UI, and documented the component and form architecture.',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Radix UI', 'React Router', 'REST'],
  },
  {
    when: 'Mar 2025 – Aug 2025',
    role: 'Full-Stack Developer',
    org: 'Nairobi Verified',
    orgNote: 'Sikos Marketing dev team',
    headline: 'Verified-merchant marketplace',
    proof: ['177 commits · #1 of 4 contributors'],
    points: [
      'Built the Node/Express and MongoDB REST API: 14 route modules and 10 models covering auth, merchants, products, cart, orders, reviews, favourites and flash sales.',
      'Merchant verification with document and gallery uploads and admin approval, Passport local and Google OAuth, JWT, Helmet, rate limiting and request validation.',
      'A separate admin SPA (React, shadcn/ui, TanStack Query and Table, Recharts), with Jest and Sinon tests and coverage reporting.',
    ],
    tags: ['Node.js', 'Express', 'MongoDB', 'React', 'TypeScript', 'Jest', 'Passport'],
    link: { href: 'https://nairobiverified.co.ke/', label: 'nairobiverified.co.ke' },
  },
  {
    when: '2023 – Present',
    role: 'Independent Engineer',
    org: 'Freelance',
    orgNote: 'Client products & own ventures',
    headline: 'Client websites, platforms & CMS work',
    proof: ['8+ live client products'],
    points: [
      'Rafiki Marine Life: a Next.js 16 catalogue for a Mombasa aquarium and exporter, with a Postgres-backed admin, a Cloudinary media pipeline, JSON-LD, sitemaps and multilingual support.',
      'Discover Golf: a React 19 site built with the React Compiler for a junior golf programme. Atlas Tea Brokers: auction schedules, sale catalogues and industry reports.',
      'Founder-engineer of JaKazi, a verified domestic-staffing marketplace on the web and Android. WordPress and WooCommerce builds under NDA.',
    ],
    tags: ['Next.js', 'React 19', 'PostgreSQL', 'Cloudinary', 'WordPress', 'WooCommerce'],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 px-6 md:px-16 relative overflow-hidden"
      style={{ background: 'var(--glow-a)' }}
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p style={{ fontFamily: fontVoice, fontStyle: 'italic', fontSize: '17px', color: 'var(--leaf)', marginBottom: '10px' }}>
            Where I've worked
          </p>
          <h2 style={{
            fontFamily: fontHead, fontWeight: 500,
            fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)', color: 'var(--ink)',
            marginBottom: '10px', letterSpacing: '-0.01em',
          }}>
            Experience<span style={{ color: 'var(--citrus)' }}>.</span>
          </h2>
          <p style={{ fontFamily: fontVoice, fontSize: '18px', color: 'var(--stone)', maxWidth: '36rem' }}>
            Lead roles on production teams. The numbers come from GitHub commit and PR history.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* the vine: one hairline running down the date column */}
          <div aria-hidden className="hidden md:block" style={{
            position: 'absolute', left: '7px', top: '10px', bottom: '10px', width: '1px',
            background: 'linear-gradient(to bottom, var(--leaf), color-mix(in srgb, var(--citrus) 60%, transparent), color-mix(in srgb, var(--stone) 40%, transparent), transparent)',
            opacity: 0.6,
          }} />

          <div className="space-y-10">
            {jobs.map((job, idx) => {
              const accent = ACCENTS[idx % ACCENTS.length];
              return (
                <motion.article
                  key={job.org}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="grid md:grid-cols-[230px_1fr] gap-4 md:gap-8"
                >
                  {/* When / who */}
                  <div className="relative md:pl-8">
                    <span aria-hidden className="hidden md:block" style={{
                      position: 'absolute', left: '2px', top: '8px',
                      width: '11px', height: '11px', borderRadius: '50%',
                      background: 'var(--paper)', border: `2px solid ${accent}`,
                    }} />
                    <p style={{ fontFamily: fontVoice, fontStyle: 'italic', fontSize: '16px', color: 'var(--leaf)' }}>
                      {job.when}
                    </p>
                    <p style={{ fontFamily: fontHead, fontSize: '22px', fontWeight: 600, color: 'var(--ink)', lineHeight: 1.2, marginTop: '4px' }}>
                      {job.org}
                    </p>
                    <p style={{ fontFamily: fontVoice, fontSize: '16px', color: 'var(--ink-2)', marginTop: '2px' }}>
                      {job.role}
                    </p>
                    <p style={{ fontFamily: fontVoice, fontStyle: 'italic', fontSize: '14px', color: 'var(--stone)', marginTop: '2px' }}>
                      {job.orgNote}
                    </p>
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ y: -4, boxShadow: `6px 6px 0 ${accent}` }}
                    transition={{ duration: 0.2 }}
                    style={{
                      background: 'var(--card)',
                      border: '1px solid var(--ink)',
                      borderRadius: '12px',
                      padding: 'clamp(1.1rem, 2.5vw, 1.6rem)',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px 16px' }}>
                      <h3 style={{ fontFamily: fontHead, fontSize: '1.45rem', fontWeight: 600, color: 'var(--ink)', lineHeight: 1.25 }}>
                        {job.headline}
                      </h3>
                      {job.link && (
                        <a href={job.link.href} target="_blank" rel="noopener noreferrer"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: fontVoice, fontStyle: 'italic', fontSize: '15px', color: 'var(--leaf)', textDecoration: 'none' }}
                          onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                        >
                          {job.link.label} <FaExternalLinkAlt style={{ fontSize: '10px' }} />
                        </a>
                      )}
                    </div>

                    {/* proof chips */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
                      {job.proof.map(p => (
                        <span key={p} style={{
                          fontFamily: fontVoice, fontSize: '14px', fontWeight: 600,
                          color: 'var(--citrus-ink)', background: 'color-mix(in srgb, var(--citrus) 12%, transparent)',
                          border: '1px solid color-mix(in srgb, var(--citrus) 45%, transparent)',
                          borderRadius: '6px', padding: '2px 10px',
                        }}>
                          {p}
                        </span>
                      ))}
                    </div>

                    <ul style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {job.points.map(point => (
                        <li key={point} style={{
                          display: 'grid', gridTemplateColumns: '14px 1fr', gap: '8px',
                          fontFamily: fontVoice, fontSize: '16.5px', lineHeight: 1.6, color: 'var(--ink-2)',
                        }}>
                          <span aria-hidden style={{ color: accent, lineHeight: 1.6 }}>❧</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div style={{ height: '1px', background: 'var(--ink)', opacity: 0.1, margin: '18px 0 14px' }} />

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {job.tags.map(tag => (
                        <span key={tag} style={{
                          background: 'var(--paper)', border: '1px solid var(--stone)',
                          padding: '0.15rem 0.65rem', borderRadius: '4px',
                          fontSize: '0.78rem', fontFamily: fontVoice, color: 'var(--ink-2)',
                        }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
