import { testimonials } from '../../data/testimonials';
import { StarIcon } from '../ui/Icons';
import { useReveal } from '../../hooks/useReveal';
import styles from './Reviews.module.css';

export function Reviews() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className={styles.section} id="reviews" ref={ref}>
      <div className="container">
        <div className={`${styles.center} reveal`}>
          <span className={`section-kicker ${styles.kicker}`}>Отзывы</span>
          <h2 className={styles.title}>Говорят <em>наши клиентки</em></h2>
          <p className={styles.subtitle}>
            Истории тех, кто сделал NOIRÉ частью своего ежедневного ритуала красоты.
          </p>
        </div>
        <div className={`${styles.grid} reveal`}>
          {testimonials.map((item) => (
            <article className={styles.card} key={item.id}>
              <div className={styles.stars} aria-label={`${item.rating} из 5 звёзд`}>
                {Array.from({ length: item.rating }).map((_, i) => (
                  <StarIcon key={i} size={15} />
                ))}
              </div>
              <p className={styles.quote}>{item.text}</p>
              <div className={styles.author}>
                <span className={styles.avatar}>{item.name.charAt(0)}</span>
                <span>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.location}>{item.location}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
