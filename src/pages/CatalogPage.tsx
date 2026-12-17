import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProductsByCategory } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';
import { Button } from '../components/ui/Button';
import { useReveal } from '../hooks/useReveal';
import styles from './CatalogPage.module.css';

const categories = [
  { value: 'all', label: 'Все продукты' },
  { value: 'face', label: 'Для лица' },
  { value: 'body', label: 'Для тела' },
  { value: 'lips', label: 'Для губ' },
  { value: 'sets', label: 'Наборы' },
];

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'name';

export function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? 'all';
  const [sort, setSort] = useState<Sort>('featured');
  const ref = useReveal<HTMLDivElement>([category, sort]);

  const products = useMemo(() => {
    const list = [...getProductsByCategory(category)];
    switch (sort) {
      case 'price-asc': return list.sort((a, b) => a.price - b.price);
      case 'price-desc': return list.sort((a, b) => b.price - a.price);
      case 'name': return list.sort((a, b) => a.name.localeCompare(b.name));
      default: return list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
  }, [category, sort]);

  const selectCategory = (value: string) => {
    if (value === 'all') setParams({});
    else setParams({ category: value });
  };

  return (
    <div className={styles.page} ref={ref}>
      <div className="container">
        <div className={`${styles.hero} reveal`}>
          <div className={styles.heroInner}>
            <span className="section-kicker">Коллекция NOIRÉ</span>
            <h1 className={styles.title}>Каталог <em>продуктов</em></h1>
            <p className={styles.lead}>
              Очищение, сыворотки, кремы и наборы — всё, что нужно для полноценного ухода.
              Выберите свой ритуал красоты.
            </p>
          </div>
        </div>

        <div className={`${styles.toolbar} reveal`}>
          <div className={styles.tabs} role="tablist" aria-label="Категории продуктов">
            {categories.map((c) => (
              <button
                key={c.value}
                role="tab"
                aria-selected={category === c.value}
                className={`${styles.tab} ${category === c.value ? styles.tabActive : ''}`}
                onClick={() => selectCategory(c.value)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className={styles.sortWrap}>
            <label className={styles.sortLabel} htmlFor="catalog-sort">Сортировка</label>
            <select
              id="catalog-sort"
              className={styles.sort}
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
            >
              <option value="featured">Популярные</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="name">По названию</option>
            </select>
          </div>
        </div>

        {products.length > 0 ? (
          <div className={`${styles.grid} reveal`} key={`${category}-${sort}`}>
            {products.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <h2 className={styles.emptyTitle}>Пока нет продуктов</h2>
            <p className="section-lead" style={{ margin: '0 auto 24px' }}>
              В этой категории пока ничего нет. Посмотрите всю коллекцию.
            </p>
            <Button to="/catalog" variant="outline">Все продукты</Button>
          </div>
        )}
      </div>
    </div>
  );
}
