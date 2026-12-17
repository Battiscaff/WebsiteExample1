import { Button } from '../ui/Button';
import { ArrowRightIcon } from '../ui/Icons';
import styles from './Hero.module.css';

const heroImage =
  'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1200&auto=format&fit=crop';

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroGlow} />
      <div className={styles.heroLine} />
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>Clean beauty · Derm tested</span>
          <h1 className={styles.title}>
            Наука о красоте.
          </h1>
          <p className={styles.subtitle}>
            NOIRÉ — косметика премиум-класса, где каждая формула создана на стыке дерматологии и эстетики.
            Уход, который вы чувствуете с первого прикосновения.
          </p>
          <div className={styles.actions}>
            <Button to="/catalog">
              Открыть каталог <ArrowRightIcon size={16} />
            </Button>
          </div>
          <div className={styles.stats}>
            <div>
              <span className={styles.statNum}>98%</span>
              <span className={styles.statLabel}>натуральных ингредиентов</span>
            </div>
            <div>
              <span className={styles.statNum}>12</span>
              <span className={styles.statLabel}>лет экспертизы</span>
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.frame}>
            <img src={heroImage} alt="Продукция NOIRÉ — косметика класса люкс" />
          </div>
          <div className={styles.floatBadge}>
            <span className={styles.floatBadgeTop}>Radiance</span>
            <span className={styles.floatBadgeBottom}>Коллекция №1</span>
          </div>
          <div className={styles.rotation} aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <defs>
                <path id="circlePath" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text fill="currentColor" fontSize="8.5" letterSpacing="2.4" fillOpacity="0.75">
                <textPath href="#circlePath">NOIRÉ • CLEAN BEAUTY • LUXURY SKINCARE • </textPath>
              </text>
            </svg>
            <span>N</span>
          </div>
        </div>
      </div>
    </section>
  );
}
