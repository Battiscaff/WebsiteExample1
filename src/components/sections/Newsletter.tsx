import { useState, type FormEvent } from 'react';
import { Button } from '../ui/Button';
import { CheckIcon } from '../ui/Icons';
import { useReveal } from '../../hooks/useReveal';
import styles from './Newsletter.module.css';

export function Newsletter() {
  const ref = useReveal<HTMLElement>();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Пожалуйста, введите корректный email');
      return;
    }
    setError('');
    setDone(true);
  };

  return (
    <section className={styles.section} id="newsletter" ref={ref}>
      <div className={`container ${styles.grid}`}>
        <div className="reveal">
          <span className="section-kicker">Будьте ближе</span>
          <h2 className={styles.title}>Первыми узнавайте <em>новинки</em></h2>
          <p className={styles.text}>
            Истории о новых формулах, советы дерматологов и специальные предложения для подписчиков.
            Только то, что действительно стоит вашего внимания.
          </p>
        </div>

        <div className="reveal">
          {done ? (
            <div className={styles.success} role="status">
              <CheckIcon size={20} /> Спасибо! Вы подписаны на рассылку NOIRÉ.
            </div>
          ) : (
            <form className={styles.form} onSubmit={submit} noValidate>
              <div className={styles.row}>
                <label className="sr-only" htmlFor="newsletter-email">Ваш email</label>
                <input
                  id="newsletter-email"
                  className={`${styles.input} ${error ? styles.inputError : ''}`}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Ваш email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'newsletter-error' : undefined}
                />
                <Button type="submit">Подписаться</Button>
              </div>
              <span className={styles.error} id="newsletter-error" role="alert">{error}</span>
              <span className={styles.hint}>Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.</span>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
