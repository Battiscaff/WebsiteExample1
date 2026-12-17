import { Link } from 'react-router-dom';
import { getFeaturedProducts } from '../../data/products';
import { ProductCard } from '../ui/ProductCard';
import { ArrowRightIcon } from '../ui/Icons';
import { useReveal } from '../../hooks/useReveal';
import styles from './FeaturedProducts.module.css';

export function FeaturedProducts() {
  const ref = useReveal<HTMLElement>();
  const items = getFeaturedProducts();

  return (
    <section className={styles.section} ref={ref}>
      <div className="container">
        <div className={`${styles.head} reveal`}>
          <div className={styles.headText}>
            <span className="section-kicker">Выбор NOIRÉ</span>
            <h2 className="section-title">Культовые <em>формулы</em></h2>
            <p className="section-lead" style={{ marginTop: 22 }}>
              Продукты, которые полюбились тысячам женщин. Начните знакомство с бренда с них.
            </p>
          </div>
          <Link to="/catalog" className={styles.viewAll}>
            Смотреть все <ArrowRightIcon size={16} />
          </Link>
        </div>
        <div className={`${styles.grid} reveal`}>
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
