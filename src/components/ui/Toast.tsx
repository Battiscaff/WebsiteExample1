import { CheckIcon } from './Icons';
import styles from './Toast.module.css';

interface ToastProps {
  productName: string | null;
}

export function Toast({ productName }: ToastProps) {
  if (!productName) return null;
  return (
    <div className={styles.toast} role="status" aria-live="polite">
      <span className={styles.check}><CheckIcon size={18} /></span>
      <span className={styles.text}>
        <span className={styles.title}>Добавлено</span>
        <span className={styles.subtitle}>{productName} — в вашей корзине</span>
      </span>
    </div>
  );
}
