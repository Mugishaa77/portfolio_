import { useEffect, useRef } from 'react';
import { FaMedium, FaArrowRight, FaTimes } from 'react-icons/fa';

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

/* Native <dialog>: showModal() gives focus trapping, Esc to close and an
   inert page behind it for free. Clicking the backdrop also closes it. */
const WritingModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="writing-title"
      onClose={onClose}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      className="writing-dialog"
      style={{
        width: 'min(760px, calc(100vw - 2rem))',
        maxHeight: '86vh',
        margin: 'auto',
        padding: 0,
        border: '1px solid var(--stone)',
        borderRadius: '12px',
        background: 'var(--night)',
        color: 'var(--on-night)',
      }}
    >
      <div style={{ padding: 'clamp(1.25rem, 4vw, 2.25rem)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
          <div>
            <p style={{ fontFamily: fontVoice, fontStyle: 'italic', fontSize: '16px', color: 'var(--leaf-soft)', marginBottom: '6px' }}>
              Notes from the work
            </p>
            <h2 id="writing-title" style={{ fontFamily: fontHead, fontWeight: 500, fontSize: 'clamp(1.9rem, 4vw, 2.5rem)', color: 'var(--on-night)', lineHeight: 1.1 }}>
              Writing<span style={{ color: 'var(--citrus)' }}>.</span>
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            autoFocus
            style={{ background: 'none', border: '1px solid var(--stone)', borderRadius: '50%', width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--on-night-2)', cursor: 'pointer', flexShrink: 0 }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--citrus)'; e.currentTarget.style.color = 'var(--citrus)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--stone)'; e.currentTarget.style.color = 'var(--on-night-2)'; }}
          >
            <FaTimes size={13} />
          </button>
        </div>

        <p style={{ fontFamily: fontVoice, fontSize: '16.5px', color: 'var(--on-night-3)', marginTop: '10px', lineHeight: 1.6 }}>
          I write on Medium about frontend architecture and UX engineering, and share it with 1,400+ followers on LinkedIn.
        </p>

        <div style={{ marginTop: '12px' }}>
          {posts.map(post => (
            <a
              key={post.href}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              style={{ display: 'block', textDecoration: 'none', padding: '14px 0', borderBottom: '1px dashed color-mix(in srgb, var(--stone) 45%, transparent)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px' }}>
                <h3
                  className="transition-colors group-hover:text-[color:var(--citrus)]"
                  style={{ fontFamily: fontHead, fontSize: '1.25rem', fontWeight: 600, color: 'var(--on-night)', lineHeight: 1.25 }}
                >
                  {post.title}
                </h3>
                <span style={{ fontFamily: fontVoice, fontStyle: 'italic', fontSize: '14px', color: 'var(--stone)', whiteSpace: 'nowrap' }}>
                  {post.date}
                </span>
              </div>
              <p style={{ fontFamily: fontVoice, fontSize: '15.5px', color: 'var(--on-night-2)', marginTop: '2px', lineHeight: 1.5 }}>
                {post.note}
              </p>
              {post.featured && (
                <span style={{
                  display: 'inline-block', marginTop: '6px',
                  fontFamily: fontVoice, fontStyle: 'italic', fontSize: '13px',
                  color: 'var(--citrus)', border: '1px solid color-mix(in srgb, var(--citrus) 50%, transparent)',
                  borderRadius: '20px', padding: '1px 10px',
                }}>
                  {post.featured}
                </span>
              )}
            </a>
          ))}
        </div>

        <a
          href="https://swugisha.medium.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginTop: '22px', fontFamily: fontVoice, fontStyle: 'italic', fontSize: '18px', color: 'var(--leaf-soft)', textDecoration: 'none' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--citrus)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--leaf-soft)'}
        >
          <FaMedium size={15} /> Read everything on Medium <FaArrowRight size={11} />
        </a>
      </div>
    </dialog>
  );
};

export default WritingModal;
