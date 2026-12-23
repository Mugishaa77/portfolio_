import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import {
  SiDjango, SiPython, SiReact, SiTypescript, SiTailwindcss,
  SiNextdotjs, SiPostgresql, SiDocker, SiGit, SiLinux, SiVite,
  SiNodedotjs, SiPrisma, SiCelery, SiRedis, SiMongodb, SiExpress,
  SiGraphql, SiFramer, SiPwa, SiCapacitor, SiAndroid, SiExpo, SiWebrtc,
  SiGithubactions, SiNginx, SiVercel, SiJest, SiCloudinary, SiRedux,
} from 'react-icons/si';
import { FaServer, FaKey, FaTachometerAlt, FaBell, FaMobileAlt, FaShieldAlt, FaUniversalAccess } from 'react-icons/fa';

type Category = 'backend' | 'frontend' | 'mobile' | 'devops';

const skills: { icon: IconType; name: string; category: Category }[] = [
  { icon: SiPython,         name: 'Python',            category: 'backend' },
  { icon: SiDjango,         name: 'Django',            category: 'backend' },
  { icon: FaServer,         name: 'Django REST',       category: 'backend' },
  { icon: SiCelery,         name: 'Celery',            category: 'backend' },
  { icon: SiRedis,          name: 'Redis',             category: 'backend' },
  { icon: SiPostgresql,     name: 'PostgreSQL',        category: 'backend' },
  { icon: SiNodedotjs,      name: 'Node.js',           category: 'backend' },
  { icon: SiExpress,        name: 'Express',           category: 'backend' },
  { icon: SiPrisma,         name: 'Prisma',            category: 'backend' },
  { icon: SiMongodb,        name: 'MongoDB',           category: 'backend' },
  { icon: FaKey,            name: 'Auth · OTP · RBAC', category: 'backend' },

  { icon: SiTypescript,     name: 'TypeScript',        category: 'frontend' },
  { icon: SiReact,          name: 'React 19',          category: 'frontend' },
  { icon: SiNextdotjs,      name: 'Next.js',           category: 'frontend' },
  { icon: SiTailwindcss,    name: 'Tailwind',          category: 'frontend' },
  { icon: SiVite,           name: 'Vite',              category: 'frontend' },
  { icon: SiFramer,         name: 'Framer Motion',     category: 'frontend' },
  { icon: SiRedux,          name: 'Redux Toolkit',     category: 'frontend' },
  { icon: SiGraphql,        name: 'GraphQL · Apollo',  category: 'frontend' },
  { icon: SiPwa,            name: 'PWA',               category: 'frontend' },
  { icon: FaUniversalAccess, name: 'Accessibility',    category: 'frontend' },
  { icon: FaTachometerAlt,  name: 'Core Web Vitals',   category: 'frontend' },

  { icon: SiCapacitor,      name: 'Capacitor',         category: 'mobile' },
  { icon: SiAndroid,        name: 'Android',           category: 'mobile' },
  { icon: SiExpo,           name: 'React Native · Expo', category: 'mobile' },
  { icon: SiWebrtc,         name: 'WebRTC',            category: 'mobile' },
  { icon: FaBell,           name: 'Web Push',          category: 'mobile' },
  { icon: FaMobileAlt,      name: 'M-Pesa · SMS OTP',  category: 'mobile' },

  { icon: SiDocker,         name: 'Docker',            category: 'devops' },
  { icon: SiGithubactions,  name: 'GitHub Actions',    category: 'devops' },
  { icon: SiJest,           name: 'Jest · pytest',     category: 'devops' },
  { icon: FaShieldAlt,      name: 'Trivy · Gitleaks',  category: 'devops' },
  { icon: SiLinux,          name: 'Linux',             category: 'devops' },
  { icon: SiNginx,          name: 'Nginx',             category: 'devops' },
  { icon: SiVercel,         name: 'Vercel',            category: 'devops' },
  { icon: SiCloudinary,     name: 'Cloudinary',        category: 'devops' },
  { icon: SiGit,            name: 'Git · PR workflow', category: 'devops' },
];

const categoryMeta: Record<Category, { label: string; accent: string }> = {
  backend:  { label: 'Backend, data & auth',        accent: 'var(--leaf)' },
  frontend: { label: 'Frontend',                    accent: 'var(--citrus)' },
  mobile:   { label: 'Mobile, real-time & payments', accent: 'var(--accent-3)' },
  devops:   { label: 'DevOps, quality & tooling',   accent: 'var(--accent-4)' },
};

// Ghosted brand icons down the right edge, generated from the skills above
const GHOST_LEFTS = [82, 88, 78, 86, 80, 89, 84, 91, 79, 87];
const ghostSource = skills.filter((_, i) => i % 2 === 0);
const ghostIcons = ghostSource.map((s, i) => ({
  Icon: s.icon,
  color: categoryMeta[s.category].accent,
  top: `${3 + (i * 95) / (ghostSource.length - 1)}%`,
  left: `${GHOST_LEFTS[i % GHOST_LEFTS.length]}%`,
  size: 52 + ((i * 7) % 16),
  delay: (i * 0.3) % 3,
  duration: 11 + (i % 6),
  xOffset: i % 2 === 0 ? 8 : -8,
  yOffset: i % 3 === 0 ? -6 : 7,
}));

const Skills = () => {
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<Category, typeof skills>);

  // Dots arc (unchanged, stays in the middle-right area)
  const dotCount = 8;
  const centerX = 88;
  const centerY = 50;
  const radiusX = 14;
  const radiusY = 22;
  const startAngle = -50;
  const endAngle = 230;

  const dots = Array.from({ length: dotCount }).map((_, i) => {
    const angle = startAngle + (i / (dotCount - 1)) * (endAngle - startAngle);
    const rad = (angle * Math.PI) / 180;
    const left = centerX + radiusX * Math.cos(rad);
    const top = centerY + radiusY * Math.sin(rad);
    return { left, top };
  });

  return (
    <section
      id="skills"
      className="py-20 px-6 md:px-12 relative overflow-hidden"
      style={{ background: 'var(--glow-b)' }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=EB+Garamond:ital,wght@0,400;1,500;1,600&display=swap');
      `}</style>

      {/* Wavy SVG divider top */}
      <div aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 48" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%' }}>
          <path d="M0,24 C240,48 480,0 720,24 C960,48 1200,0 1440,24 L1440,0 L0,0 Z" fill="var(--night)" fillOpacity="0.06" />
        </svg>
      </div>

      {/* Subtle cross-hatch pattern */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(color-mix(in srgb, var(--stone) 6%, transparent) 1px, transparent 1px),
          linear-gradient(90deg, color-mix(in srgb, var(--stone) 6%, transparent) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
        maskImage: 'radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%)',
      }} />

      {/* === GHOSTED ICONS, filling the right side from top to bottom === */}
      {ghostIcons.map(({ Icon, color, top, left, size, delay, duration, xOffset, yOffset }, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{
            opacity: [0.35, 0.55, 0.35],
            y: [0, yOffset, 0],
            x: [0, xOffset, 0],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block"
          style={{
            position: 'absolute',
            top,
            left,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <Icon style={{ fontSize: size, color, opacity: 0.45, filter: 'blur(0.8px)' }} />
        </motion.div>
      ))}

      {/* === DELICATE PARTICLE RING (dots + dashed line) - unchanged === */}
      <svg
        aria-hidden
        className="hidden md:block"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <path
          d={`
            M ${dots[0].left}% ${dots[0].top}%
            A ${radiusX} ${radiusY} 0 0 1 ${dots[dots.length - 1].left}% ${dots[dots.length - 1].top}%
          `}
          fill="none"
          stroke="var(--leaf)"
          strokeWidth="1.2"
          strokeDasharray="3 6"
          opacity="0.4"
        />
      </svg>

      {dots.map((dot, i) => (
        <motion.div
          key={i}
          className="hidden md:block"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.5, 0.85, 0.5],
            scale: [0.9, 1.2, 0.9],
            x: [0, (i % 2 === 0 ? 6 : -6), 0],
            y: [0, (i % 3 === 0 ? -8 : 5), 0],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
          style={{
            position: 'absolute',
            left: `${dot.left}%`,
            top: `${dot.top}%`,
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: i % 3 === 0 ? 'var(--leaf)' : (i % 3 === 1 ? 'var(--citrus)' : 'var(--stone)'),
            boxShadow: `0 0 8px ${i % 3 === 0 ? 'var(--leaf)' : (i % 3 === 1 ? 'var(--citrus)' : 'var(--stone)')}`,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      ))}

      <div className="max-w-4xl w-full relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            marginBottom: '16px',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--leaf)', display: 'inline-block' }} />
            <p style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontStyle: 'italic', fontSize: '17px', color: 'var(--leaf)',
            }}>
              My tech stack
            </p>
          </div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 500,
            fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)',
            color: 'var(--ink)',
            marginBottom: '10px',
            letterSpacing: '-0.01em',
          }}>
            Skills & tools<span style={{ color: 'var(--citrus)' }}>.</span>
          </h2>
          <p style={{
            fontFamily: "'EB Garamond', Georgia, serif",
            fontSize: '18px', color: 'var(--stone)',
          }}>
            What I use day to day, from schema and background jobs to interfaces and Android apps
          </p>
        </motion.div>

        {/* Skill groups */}
        <div className="space-y-10">
          {Object.entries(groupedSkills).map(([category, items]) => {
            const meta = categoryMeta[category as Category];
            return (
              <div key={category}>
                {/* Category label */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <span style={{
                    display: 'inline-block', width: '10px', height: '10px',
                    borderRadius: '50%', background: meta.accent,
                    boxShadow: `0 0 8px color-mix(in srgb, ${meta.accent} 53%, transparent)`,
                  }} />
                  <h3 style={{
                    fontFamily: "'EB Garamond', Georgia, serif",
                    fontStyle: 'italic',
                    fontSize: '17px',
                    color: `color-mix(in srgb, ${meta.accent} 58%, var(--ink))`,
                  }}>
                    {meta.label}
                  </h3>
                  <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, color-mix(in srgb, ${meta.accent} 20%, transparent), transparent)` }} />
                </div>

                {/* Skill cards */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}>
                  {items.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      whileHover={{ y: -3, scale: 1.03 }}
                      style={{
                        minWidth: '100px',
                        flex: '0 0 auto',
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        padding: '16px 20px',
                        borderRadius: '8px',
                        border: `1px solid var(--ink)`,
                        background: 'var(--card)',
                        transition: 'all 0.2s ease',
                        cursor: 'default',
                      }}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLDivElement).style.borderColor = `${meta.accent}`;
                          (e.currentTarget as HTMLDivElement).style.boxShadow = `4px 4px 0 ${meta.accent}`;
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--ink)';
                          (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                        }}
                      >
                        <skill.icon style={{ fontSize: '26px', color: meta.accent }} />
                        <span style={{
                          fontFamily: "'EB Garamond', Georgia, serif",
                          fontSize: '13px', color: 'var(--ink-2)', whiteSpace: 'nowrap',
                        }}>
                          {skill.name}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ marginTop: '48px' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '10px 20px',
            borderRadius: '8px',
            border: '1px solid var(--ink)',
            background: 'var(--card)',
          }}>
            <span style={{ fontSize: '14px' }}>⚡</span>
            <p style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontStyle: 'italic',
              fontSize: '14px', color: 'var(--leaf)',
            }}>
              Systems engineer & architect · Django · Next.js · PostgreSQL · Android
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;