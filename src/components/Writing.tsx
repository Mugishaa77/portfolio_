import { motion } from 'framer-motion';
import { FaMedium, FaArrowRight } from 'react-icons/fa';

const fontVoice = "'EB Garamond', Georgia, serif";
const fontHead = "'Cormorant Garamond', Georgia, serif";

interface Post {
  title: string;
  note: string;
  date: string;
  href: string;
  featured?: string;
}

const posts: Post[] = [
  {
    title: 'UI Navigation',
    note: 'A three-part series on navigation and content-display patterns',
    date: 'Aug – Sep 2026',
    href: 'https://swugisha.medium.com/ui-navigation-51b8aeaa9467',
  },
  {
    title: 'Pessimistic Updates',
    note: 'When to wait for the server before updating the UI',
    date: 'Oct 2025',
    href: 'https://javascript.plainenglish.io/pessimistic-updates-part-1-2-dcd0de94979f',
    featured: 'Published by JavaScript in Plain English',
  },
  {
    title: 'Concept of Optimistic Updates',
    note: 'Instant feedback with GraphQL and React',
    date: 'Sep 2025',
    href: 'https://swugisha.medium.com/concept-of-optimistic-updates-682c5504dfa9',
  },
  {
    title: 'Implementation of a Functional Modal',
    note: 'Accessible modals with the native <dialog> element',
    date: 'Sep 2025',
    href: 'https://swugisha.medium.com/implementation-of-a-functional-modal-e9f21265d9fe',
  },
  {
    title: 'Modals, What Are They?',
    note: 'The when and why before the how',
    date: 'Aug 2025',
    href: 'https://swugisha.medium.com/modals-what-are-they-8b0b3d9754ac',
  },
  {
    title: 'Image Sizing',
    note: 'Getting images right with object-fit',
    date: 'Sep 2024',
    href: 'https://swugisha.medium.com/image-sizing-f40c1f5ed725',
  },
  {
    title: 'Sample Interview Questions',
    note: 'Frontend interview questions from my own experience',
    date: 'Sep 2024',
    href: 'https://swugisha.medium.com/sample-interview-questions-d655e339c75e',
  },
  {
    title: 'Diary of a React Dev',
    note: 'Debugging in the terminal and with Git',
    date: 'Aug 2024',
    href: 'https://swugisha.medium.com/diary-of-a-react-dev-1d56906869f8',
  },
];

const Writing = () => {
  return (
    <section
      id="writing"
      className="py-20 md:py-28 px-6 md:px-16 relative overflow-hidden"
      style={{ background: '#26221E' }}
    >
      <div aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: '#457534', opacity: 0.5 }} />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p style={{ fontFamily: fontVoice, fontStyle: 'italic', fontSize: '17px', color: '#8FBB6E', marginBottom: '10px' }}>
            Notes from the work
          </p>
          <h2 style={{
            fontFamily: fontHead, fontWeight: 500,
            fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)', color: '#F2EFE9',
            marginBottom: '10px', letterSpacing: '-0.01em',
          }}>
            Writing<span style={{ color: '#F58F1F' }}>.</span>
          </h2>
          <p style={{ fontFamily: fontVoice, fontSize: '18px', color: '#A9A59D', maxWidth: '38rem', lineHeight: 1.6 }}>
            I write on Medium about frontend architecture and UX engineering, and share it with
            1,400+ followers on LinkedIn.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2" style={{ columnGap: '48px' }}>
          {posts.map((post, idx) => (
            <motion.a
              key={post.href}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 4) * 0.06 }}
              className="group"
              style={{
                display: 'block', textDecoration: 'none',
                padding: '18px 0',
                borderBottom: '1px dashed rgba(125,130,133,0.45)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px' }}>
                <h3
                  className="transition-colors group-hover:text-[#F58F1F]"
                  style={{ fontFamily: fontHead, fontSize: '1.35rem', fontWeight: 600, color: '#F2EFE9', lineHeight: 1.25 }}
                >
                  {post.title}
                </h3>
                <span style={{ fontFamily: fontVoice, fontStyle: 'italic', fontSize: '14px', color: '#7D8285', whiteSpace: 'nowrap' }}>
                  {post.date}
                </span>
              </div>
              <p style={{ fontFamily: fontVoice, fontSize: '16px', color: '#C9C5BD', marginTop: '4px', lineHeight: 1.5 }}>
                {post.note}
              </p>
              {post.featured && (
                <span style={{
                  display: 'inline-block', marginTop: '8px',
                  fontFamily: fontVoice, fontStyle: 'italic', fontSize: '13.5px',
                  color: '#F58F1F', border: '1px solid rgba(245,143,31,0.5)',
                  borderRadius: '20px', padding: '1px 10px',
                }}>
                  {post.featured}
                </span>
              )}
            </motion.a>
          ))}
        </div>

        <motion.a
          href="https://swugisha.medium.com/"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px', marginTop: '36px',
            fontFamily: fontVoice, fontStyle: 'italic', fontSize: '19px',
            color: '#8FBB6E', textDecoration: 'none',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#F58F1F'}
          onMouseLeave={e => e.currentTarget.style.color = '#8FBB6E'}
        >
          <FaMedium size={16} /> Read everything on Medium <FaArrowRight size={12} />
        </motion.a>
      </div>
    </section>
  );
};

export default Writing;
