import { Button } from '../ui/Button';
import { ArrowRightIcon } from '../ui/Icons';
import { useReveal } from '../../hooks/useReveal';
import styles from './CollectionBanner.module.css';

const bannerImage =
  'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1600&auto=format&fit=crop';

export function CollectionBanner() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className={styles.banner} ref={ref}>
      <img className={styles.image} src={bannerImage} alt="Коллекция NOIRÉ" loading="lazy" />
      <div className={styles.overlay} />
      <div className={styles.decor} />
      <div className={`container ${styles.content} reveal`}>
        <span className="section-kicker">Новая коллекция</span>
        <h2 className={styles.title}>Ваш вечерний <em>ритуал</em></h2>
        <p className={styles.text}>
          Три продукта, которые превращают уход за лицом в момент тишины и спокойствия. Созданы
          работать вместе и давать результат, который видно.
        </p>
        <Button to="/catalog?category=sets">
          Открыть наборы <ArrowRightIcon size={16} />
        </Button>
      </div>
    </section>
  );
}
