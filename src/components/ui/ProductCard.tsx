import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/format';
import { ArrowRightIcon, BagIcon } from './Icons';
import styles from './ProductCard.module.css';

const categoryLabels: Record<Product['category'], string> = {
  face: 'Для лица',
  body: 'Для тела',
  lips: 'Для губ',
  eyes: 'Для глаз',
  sets: 'Наборы',
};

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Link to={`/product/${product.id}`} className={styles.imageLink} aria-label={product.name}>
          {product.badge && <span className={styles.badge}>{product.badge}</span>}
          {discount > 0 && <span className={styles.discount}>−{discount}%</span>}
          <img className={styles.image} src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <button className={styles.quickAdd} onClick={() => addItem(product)}>
          <BagIcon size={16} /> Добавить в корзину
        </button>
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{categoryLabels[product.category]}</span>
          <span className={styles.volume}>{product.volume}</span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className={styles.name}>{product.name}</h3>
        </Link>
        <p className={styles.tagline}>{product.tagline}</p>
        <div className={styles.bottom}>
          <div className={styles.price}>
            <span className={styles.current}>{formatPrice(product.price)}</span>
            {product.originalPrice && <span className={styles.old}>{formatPrice(product.originalPrice)}</span>}
          </div>
          <Link to={`/product/${product.id}`} className={styles.linkIcon} aria-label={`Подробнее: ${product.name}`}>
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
