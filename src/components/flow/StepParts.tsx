import { bs } from '../../i18n/bs';
import common from '../common.module.css';
import styles from './Steps.module.css';

/** Primary action ("Dalje" / "Spasi") with "Nazad" underneath. */
export function StepActions({
  label,
  onNext,
  onBack,
  disabled = false,
  hint,
  hintId,
  type = 'button',
}: {
  label: string;
  onNext?: () => void;
  onBack: () => void;
  disabled?: boolean;
  /** Shown (and announced) while the primary action is disabled. */
  hint?: string;
  hintId?: string;
  type?: 'button' | 'submit';
}) {
  return (
    <div className={`${common.actions} ${styles.stepActions}`}>
      <button
        type={type}
        className={common.primaryButton}
        onClick={onNext}
        disabled={disabled}
        aria-describedby={disabled && hint ? hintId : undefined}
      >
        {label}
      </button>
      {disabled && hint && (
        <p id={hintId} className={common.muted}>
          {hint}
        </p>
      )}
      <button type="button" className={styles.backButton} onClick={onBack}>
        <span aria-hidden="true">‹ </span>
        {bs.steps.back}
      </button>
    </div>
  );
}
