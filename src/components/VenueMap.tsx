import { event } from '../config/event';
import { bs } from '../i18n/bs';
import styles from './VenueMap.module.css';

/**
 * Embedded Google map of the venue, as big as the step allows. The whole map is
 * one link to Google Maps (a badge in the corner says so); panning a tiny map on
 * a phone is fiddly anyway, and the Maps app is what guests need.
 */
export function VenueMap() {
  return (
    <div className={styles.frame}>
      <iframe
        className={styles.map}
        src={event.mapEmbedUrl}
        title={bs.event.mapTitle}
        loading="lazy"
        // Only our origin, never the path: the path contains the invitation code.
        referrerPolicy="strict-origin"
        // The link on top is the way in; keep the map itself out of the tab order.
        tabIndex={-1}
      />
      <a
        className={styles.link}
        href={event.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={bs.event.map}
      >
        <span className={styles.badge}>
          {bs.event.mapBadge}
          <span aria-hidden="true"> ↗</span>
        </span>
      </a>
    </div>
  );
}
