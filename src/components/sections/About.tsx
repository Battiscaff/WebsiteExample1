import { Button } from '../ui/Button';
import { ArrowRightIcon } from '../ui/Icons';
import { useReveal } from '../../hooks/useReveal';
import styles from './About.module.css';

const aboutImage =
  'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=1200&auto=format&fit=crop';

export function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className={styles.section} id="about" ref={ref}>
      <div className={styles.glow} />
      <div className={`container ${styles.grid}`}>
        <div className={`${styles.visual} reveal`}>
          <div className={styles.imageFrame}>
            <img src={aboutImage} alt="Философия бренда NOIRÉ" loading="lazy" />
            <div className={styles.caption}>
              <span className={styles.captionNum}>01</span>
              <span className={styles.captionLabel}>Наш подход</span>
            </div>
          </div>
          <div className={styles.smallCard}>
            <div className={styles.smallCardTitle}>Чистота формулы</div>
            <p className={styles.smallCardText}>
              Мы исключаем всё лишнее — и оставляем только ингредиенты с доказанной эффективностью.
            </p>
          </div>
        </div>

        <div className={`${styles.content} reveal`}>
          <span className="section-kicker">Философия бренда</span>
          <h2 className={styles.title}>
            Красота начинается с <em>заботы</em>
          </h2>
          <p className={styles.paragraph}>
            NOIRÉ родился из простого убеждения: уход за собой — это не рутина, а момент близости
            с самим собой. Каждая текстура, каждый аромат и каждая упаковка продуманы до мелочей,
            чтобы превратить обычный вечер в маленький ритуал.
          </p>
          <p className={styles.paragraph}>
            Мы работаем с дерматологами и технологами, отбираем сырьё у проверенных поставщиков
            и тестируем каждую партию. Никаких компромиссов между эффективностью и безопасностью.
          </p>
          <blockquote className={styles.quote}>
            <span className={styles.quoteText}>
              «Мы не создаём продукты. Мы создаём ощущение уверенности в своей коже».
            </span>
            <span className={styles.quoteAuthor}>Мария Лебедева, основатель NOIRÉ</span>
          </blockquote>
          <Button to="/catalog" variant="outline">
            Познакомиться с коллекцией <ArrowRightIcon size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
