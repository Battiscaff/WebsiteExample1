import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById, products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ui/ProductCard';
import { Button } from '../components/ui/Button';
import { ArrowLeftIcon, CheckIcon, MinusIcon, PlusIcon, StarIcon } from '../components/ui/Icons';
import { formatPrice } from '../utils/format';
import styles from './ProductPage.module.css';

const categoryLabels: Record<string, string> = {
  face: 'Уход для лица',
  body: 'Уход для тела',
  lips: 'Уход для губ',
  eyes: 'Уход для глаз',
  sets: 'Наборы',
};

export function ProductPage() {
  const { id } = useParams();
  const product = id ? getProductById(id) : undefined;
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState<'description' | 'ingredients' | 'delivery' | null>('description');

  if (!product) {
    return (
      <div className={`container ${styles.notFound}`}>
        <h1 className={styles.notFoundTitle}>Продукт не найден</h1>
        <p className="section-lead" style={{ margin: '0 auto 28px' }}>
          Возможно, он переехал в другую коллекцию.
        </p>
        <Button to="/catalog" variant="outline"><ArrowLeftIcon size={16} /> В каталог</Button>
      </div>
    );
  }

  const related = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.featured))
    .slice(0, 4);

  return (
    <div className={styles.page}>
      <div className="container">
        <nav className={styles.crumbs} aria-label="Навигационная цепочка">
          <Link className={styles.crumbLink} to="/">Главная</Link>
          <span>/</span>
          <Link className={styles.crumbLink} to="/catalog">Каталог</Link>
          <span>/</span>
          <span className={styles.crumbCurrent}>{product.name}</span>
        </nav>

        <div className={styles.grid}>
          <div className={styles.gallery}>
            <div className={styles.imageFrame}>
              {product.badge && <span className={styles.badge}>{product.badge}</span>}
              <img src={product.image} alt={product.name} />
            </div>
            <div className={styles.thumbs}>
              <div className={`${styles.thumb} ${styles.thumbActive}`}>
                <img src={product.image} alt={`${product.name} — вид 1`} />
              </div>
              <div className={styles.thumb}>
                <img src={product.image} alt={`${product.name} — вид 2`} />
              </div>
              <div className={styles.thumb}>
                <img src={product.image} alt={`${product.name} — вид 3`} />
              </div>
            </div>
          </div>

          <div className={styles.info}>
            <span className={styles.category}>
              {categoryLabels[product.category] ?? 'Продукт'} · {product.volume}
            </span>
            <h1 className={styles.name}>{product.name}</h1>
            <p className={styles.tagline}>{product.tagline}</p>

            <div className={styles.rating}>
              <span className={styles.stars} aria-label="5 из 5 звёзд">
                {Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} size={14} />)}
              </span>
              <span>5.0 · 128 отзывов</span>
            </div>

            <p className={styles.description}>{product.description}</p>

            <div className={styles.notes}>
              {product.notes.map((note) => <span className={styles.note} key={note}>{note}</span>)}
            </div>

            <div className={styles.purchase}>
              <div className={styles.priceBlock}>
                <span className={styles.price}>{formatPrice(product.price)}</span>
                {product.originalPrice && <span className={styles.oldPrice}>{formatPrice(product.originalPrice)}</span>}
              </div>
              <div className={styles.qty} aria-label="Количество">
                <button onClick={() => setQty((v) => Math.max(1, v - 1))} aria-label="Уменьшить количество">
                  <MinusIcon size={16} />
                </button>
                <span className={styles.qtyValue}>{qty}</span>
                <button onClick={() => setQty((v) => Math.min(10, v + 1))} aria-label="Увеличить количество">
                  <PlusIcon size={16} />
                </button>
              </div>
              <Button onClick={() => addItem(product, qty)}>
                <CheckIcon size={16} /> Добавить в корзину
              </Button>
            </div>

            <div className={styles.accordions}>
              <div className={`${styles.accordion} ${open === 'description' ? styles.accOpen : ''}`}>
                <button className={styles.accButton} onClick={() => setOpen(open === 'description' ? null : 'description')}>
                  О продукте <span className={styles.accIcon} />
                </button>
                <div className={styles.accContent}>
                  <p className={styles.accText}>{product.description}</p>
                </div>
              </div>
              <div className={`${styles.accordion} ${open === 'ingredients' ? styles.accOpen : ''}`}>
                <button className={styles.accButton} onClick={() => setOpen(open === 'ingredients' ? null : 'ingredients')}>
                  Состав <span className={styles.accIcon} />
                </button>
                <div className={styles.accContent}>
                  <div className={styles.ingList}>
                    {product.ingredients.map((ing) => <span key={ing}>{ing}</span>)}
                  </div>
                </div>
              </div>
              <div className={`${styles.accordion} ${open === 'delivery' ? styles.accOpen : ''}`}>
                <button className={styles.accButton} onClick={() => setOpen(open === 'delivery' ? null : 'delivery')}>
                  Доставка и возврат <span className={styles.accIcon} />
                </button>
                <div className={styles.accContent}>
                  <p className={styles.accText}>
                    Бесплатная доставка по России от 5 000 ₽. Отправляем заказы в течение 1–2 рабочих дней.
                    Возврат в течение 14 дней, если упаковка вскрыта — только для неиспользованных продуктов.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.shipping}>
              <span>Бесплатная доставка от 5 000 ₽</span>
              <span>Образец в каждом заказе</span>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className={styles.related}>
            <h2 className={styles.relatedTitle}>Вам также <em>понравится</em></h2>
            <div className={styles.relatedGrid}>
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
