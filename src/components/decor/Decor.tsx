// Ornaments. Purely decorative: hidden from screen readers (empty alt / aria-hidden).
import { event } from '../../config/event';
import styles from './Decor.module.css';

/** "Z & A" inside a double gold ring, like a foil stamp. */
export function Monogram({ size = 96 }: { size?: number }) {
  return (
    <svg
      className={styles.monogram}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="60" cy="60" r="57" className={styles.ring} />
      <circle cx="60" cy="60" r="52" className={styles.ringThin} />
      <text x="40" y="73" className={styles.letter}>
        {event.brideName.charAt(0)}
      </text>
      <text x="60" y="66" className={styles.amp}>
        &amp;
      </text>
      <text x="80" y="80" className={styles.letter}>
        {event.groomName.charAt(0)}
      </text>
    </svg>
  );
}

/** The leaf ornament with two swirls from the design (static SVG, allowed by the CSP). */
export function Divider() {
  return <img className={styles.divider} src="/images/frame/divider.svg" alt="" />;
}
