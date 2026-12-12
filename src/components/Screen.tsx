import { useEffect, useRef, type ReactNode } from 'react';
import { useFitToHeight } from '../hooks/useFitToHeight';
import styles from './Screen.module.css';

/**
 * The framed invitation page every screen sits on: exactly one screen tall, the
 * content shrinks to fit instead of scrolling. Moves focus to the heading when a
 * screen (or step) appears, so screen readers announce it.
 */
export function Screen({
  title,
  titleStyle = 'serif',
  frame = 'light',
  eyebrow,
  children,
}: {
  title: string;
  /** 'serif' for headings and greetings, 'script' for a big decorative word. */
  titleStyle?: 'script' | 'serif';
  /** 'light': red frame on cream. 'dark': cream arch on red. */
  frame?: 'light' | 'dark';
  /** Small caps line above the title. */
  eyebrow?: ReactNode;
  children?: ReactNode;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  useFitToHeight(contentRef);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <main className={`${styles.page} ${frame === 'dark' ? styles.dark : ''}`}>
      <article className={styles.card}>
        <div ref={contentRef} className={styles.content}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h1
            ref={headingRef}
            tabIndex={-1}
            className={titleStyle === 'script' ? styles.titleScript : styles.title}
          >
            {title}
          </h1>
          {children}
        </div>
      </article>
    </main>
  );
}
