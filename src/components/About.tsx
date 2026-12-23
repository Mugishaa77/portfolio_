import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaTimes, FaFeatherAlt } from 'react-icons/fa';
import WritingModal from './Writing';

const About = () => {
  const [showModal, setShowModal] = useState(false);
  const [showWriting, setShowWriting] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Sally_Wanga_CV.pdf';
    link.download = 'Sally_Wanga_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowModal(false);
  };

  return (
    <>
      <section
        id="about"
        className="py-32 px-6 md:px-16 relative overflow-hidden"
        style={{ background: 'var(--night)' }}
      >
        <CitrusSlice />

        {/* thin leaf-green rule, top and bottom echoes the hero's hairline */}
        <div aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'var(--leaf)', opacity: 0.5 }} />
        <div aria-hidden style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'var(--leaf)', opacity: 0.5 }} />

        <div className="max-w-2xl ml-auto relative z-10" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* eyebrow matches hero's italic serif voice */}
            <p style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontStyle: 'italic',
              fontSize: '17px',
              color: 'var(--leaf-soft)',
              marginBottom: '14px',
            }}>
              A little about me
            </p>

            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 500,
              fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)',
              color: 'var(--on-night)',
              marginBottom: '28px',
              letterSpacing: '-0.01em',
            }}>
              About me<span style={{ color: 'var(--citrus)' }}>.</span>
            </h2>

            <div className="space-y-6" style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: '19px',
              lineHeight: 1.75,
            }}>
              <p style={{ color: 'var(--on-night-2)' }}>
                I'm a <span style={{ color: 'var(--leaf-soft)', fontStyle: 'italic' }}>systems software engineer and architect</span> in
                Nairobi, working remotely. I design how software fits together (the data models, services,
                background jobs and integrations underneath, and the APIs and interfaces on top), then build it
                end to end in{' '}
                <span style={{ color: 'var(--on-night-hi)', borderBottom: '1px solid var(--stone)', paddingBottom: '1px' }}>
                  Python, Django, TypeScript and Next.js
                </span>.
              </p>

              <p style={{ color: 'var(--on-night-2)' }}>
                At <span style={{ color: 'var(--on-night-hi)' }}>VeGrid</span> I'm the lead contributor on an 83-model
                energy platform serving customers, installers, distributors, dealers and financiers on web and
                Android. Before that I led the dashboard at DataDrive Africa and was the top contributor on
                Nairobi Verified's marketplace. In my own time I built{' '}
                <span style={{ color: 'var(--on-night-hi)' }}>JaKazi</span>, a verified domestic-staffing marketplace.
              </p>

              <p style={{ color: 'var(--on-night-2)' }}>
                I think in data and state transitions: messy real-world workflows modelled as clean schemas,
                jobs and integrations, with auth and access control designed in from the start. On the interface
                side I care about component architecture, accessibility and the small interaction details. I debug methodically, document what I build, review AI-generated code critically, and
                write publicly about UI engineering.
              </p>
            </div>

            {/* proof, in numbers */}
            <dl className="grid grid-cols-2 md:grid-cols-4" style={{ gap: '14px', marginTop: '40px' }}>
              {[
                { n: '2,000+', l: 'commits authored since 2022' },
                { n: '#1', l: 'contributor on 4 team codebases' },
                { n: '86', l: "PRs merged on VeGrid's production repos" },
                { n: '8+', l: 'live client products' },
              ].map((s, i) => (
                <motion.div
                  key={s.l}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  style={{ borderTop: `1px solid ${i % 2 === 0 ? 'var(--leaf)' : 'var(--citrus)'}`, paddingTop: '12px' }}
                >
                  <dt style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '2.2rem', fontWeight: 500, lineHeight: 1,
                    color: i % 2 === 0 ? 'var(--leaf-soft)' : 'var(--citrus)',
                  }}>
                    {s.n}
                  </dt>
                  <dd style={{ fontFamily: "'EB Garamond', Georgia, serif", fontSize: '15px', color: 'var(--on-night-3)', marginTop: '6px', lineHeight: 1.4 }}>
                    {s.l}
                  </dd>
                </motion.div>
              ))}
            </dl>

            {/* divider */}
            <div style={{
              marginTop: '36px', marginBottom: '32px',
              height: '1px', width: '100%',
              background: 'var(--stone)',
              opacity: 0.3,
            }} />

            {/* CTA same drawn-underline language as the hero, filled here for weight */}
            <motion.button
              onClick={() => setShowModal(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                padding: '13px 30px',
                background: 'var(--leaf)',
                border: '1px solid var(--leaf)',
                color: 'var(--on-leaf)',
                fontFamily: "'EB Garamond', Georgia, serif",
                fontSize: '17px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.2s, color 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--leaf-soft)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--leaf)';
                e.currentTarget.style.color = 'var(--on-leaf)';
              }}
            >
              <FaDownload size={13} />
              Download my CV
            </motion.button>

            {/* writing lives in a modal: available, not in the way */}
            <button
              onClick={() => setShowWriting(true)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                marginLeft: '22px', padding: '13px 4px',
                background: 'none', border: 'none',
                color: 'var(--on-night-2)',
                fontFamily: "'EB Garamond', Georgia, serif",
                fontStyle: 'italic', fontSize: '17px',
                cursor: 'pointer', transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--citrus)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--on-night-2)'}
            >
              <FaFeatherAlt size={13} />
              <span style={{ borderBottom: '1px solid var(--stone)', paddingBottom: '1px' }}>Read my writing</span>
            </button>
          </motion.div>
        </div>
      </section>

      <WritingModal open={showWriting} onClose={() => setShowWriting(false)} />

      {/* Modal same paper-and-ink language as the rest of the site */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4"
          style={{ background: 'color-mix(in srgb, var(--night) 70%, transparent)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{
              background: 'var(--paper)',
              border: '1px solid var(--ink)',
              padding: '30px',
              maxWidth: '420px',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '18px' }}>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '24px', fontWeight: 500, color: 'var(--ink)',
              }}>
                Download CV
              </h3>
              <button
                onClick={() => setShowModal(false)}
                aria-label="Close"
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--stone)', padding: '4px',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--stone)'}
              >
                <FaTimes size={14} />
              </button>
            </div>

            <p style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              color: 'var(--ink-2)', marginBottom: '8px', fontSize: '16px', lineHeight: '1.65',
            }}>
              You're about to download my CV. It covers my experience, skills and background in more detail.
            </p>
            <p style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontStyle: 'italic',
              color: 'var(--stone)', fontSize: '15px', marginBottom: '26px', lineHeight: '1.6',
            }}>
              Please use it only for genuine recruitment purposes.
            </p>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  flex: 1, padding: '11px 16px',
                  border: '1px solid var(--stone)',
                  color: 'var(--ink-2)', background: 'transparent',
                  cursor: 'pointer', fontSize: '15px',
                  fontFamily: "'EB Garamond', Georgia, serif",
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--ink)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--stone)'}
              >
                Cancel
              </button>
              <button
                onClick={handleDownload}
                style={{
                  flex: 1, padding: '11px 16px',
                  border: '1px solid var(--leaf)',
                  color: 'var(--on-leaf)',
                  background: 'var(--leaf)',
                  cursor: 'pointer', fontSize: '15px', fontWeight: 600,
                  fontFamily: "'EB Garamond', Georgia, serif",
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Confirm
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

/* ─── Citrus cross-section ──────────────────────────────────────────────
   A halved mandarin, drawn in line the rind ring in leaf green, segment
   membranes in sea grey, one segment picked out faintly in tangerine.
   Placed opposite the hero's branch so the two sections read as a pair:
   whole fruit on the branch, one cut open here.
   ────────────────────────────────────────────────────────────────────── */
const CitrusSlice = () => {
  const segments = 10;
  const cx = 230, cy = 300, rOuter = 210, rInner = 26;

  const segmentPath = (i: number) => {
    const a0 = (Math.PI * 2 * i) / segments - Math.PI / 2;
    const a1 = (Math.PI * 2 * (i + 1)) / segments - Math.PI / 2;
    const x0 = cx + rOuter * Math.cos(a0), y0 = cy + rOuter * Math.sin(a0);
    const x1 = cx + rOuter * Math.cos(a1), y1 = cy + rOuter * Math.sin(a1);
    const ix0 = cx + rInner * Math.cos(a0), iy0 = cy + rInner * Math.sin(a0);
    return `M${ix0},${iy0} L${x0},${y0} A${rOuter},${rOuter} 0 0 1 ${x1},${y1} Z`;
  };

  return (
    <svg
      aria-hidden
      viewBox="0 0 460 600"
      style={{
        position: 'absolute', top: '50%', left: '-8%',
        width: '58%', maxWidth: '520px', height: 'auto',
        transform: 'translateY(-50%)', zIndex: 0,
      }}
    >
      <motion.circle
        cx={cx} cy={cy} r={rOuter}
        fill="none" stroke="var(--leaf)" strokeWidth={2}
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.35 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />
      {Array.from({ length: segments }).map((_, i) => (
        <motion.path
          key={i}
          d={segmentPath(i)}
          fill={i === 3 ? 'color-mix(in srgb, var(--citrus) 6%, transparent)' : 'none'}
          stroke={i === 3 ? 'var(--citrus)' : 'var(--stone)'}
          strokeWidth={i === 3 ? 1.2 : 0.9}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: i === 3 ? 0.6 : 0.28 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.06, duration: 0.5, ease: 'easeOut' }}
        />
      ))}
      <motion.circle
        cx={cx} cy={cy} r={rInner}
        fill="none" stroke="var(--stone)" strokeWidth={0.9}
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.3 }}
        viewport={{ once: true }}
        transition={{ delay: 1, duration: 0.7 }}
      />
    </svg>
  );
};

export default About;