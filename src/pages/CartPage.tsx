import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { BagIcon, CheckIcon, MinusIcon, PlusIcon } from '../components/ui/Icons';
import { formatPrice } from '../utils/format';
import styles from './CartPage.module.css';

export function CartPage() {
  const { items, subtotal, totalItems, setQuantity, removeItem, clearCart } = useCart();
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [ordered, setOrdered] = useState(false);

  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal >= 5000 || subtotal === 0 ? 0 : 390;
  const total = subtotal - discount + shipping;

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === 'NOIRE10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Промокод не найден. Попробуйте NOIRE10');
    }
  };

  const checkout = () => {
    setOrdered(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (ordered) {
    return (
      <div className={`container ${styles.success}`}>
        <span className={styles.successIcon}><CheckIcon size={42} /></span>
        <h1 className={styles.emptyTitle}>Заказ оформлен</h1>
        <p className={styles.emptyText}>
          Спасибо! Мы отправили подтверждение на вашу почту. Вскоре с вами свяжется наш консультант
          для уточнения деталей доставки.
        </p>
        <Button to="/catalog">Продолжить покупки</Button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Корзина</h1>
          <span className={styles.count}>
            {totalItems > 0 ? `${totalItems} ${pluralize(totalItems, 'товар', 'товара', 'товаров')}` : 'Пусто'}
          </span>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}><BagIcon size={36} /></span>
            <h2 className={styles.emptyTitle}>Здесь пока пусто</h2>
            <p className={styles.emptyText}>
              Самое время познакомиться с коллекцией NOIRÉ. Мы уверены, вы найдёте свой новый любимый продукт.
            </p>
            <Button to="/catalog">Перейти в каталог</Button>
          </div>
        ) : (
          <div className={styles.grid}>
            <div className={styles.items}>
              {items.map(({ product, quantity }) => (
                <article className={styles.item} key={product.id}>
                  <Link to={`/product/${product.id}`} className={styles.imageWrap}>
                    <img src={product.image} alt={product.name} />
                  </Link>
                  <div className={styles.info}>
                    <span className={styles.category}>NOIRÉ</span>
                    <Link to={`/product/${product.id}`} className={styles.name}>{product.name}</Link>
                    <span className={styles.volume}>{product.volume}</span>
                    <div className={styles.controls}>
                      <div className={styles.qty}>
                        <button onClick={() => setQuantity(product.id, quantity - 1)} aria-label={`Уменьшить количество ${product.name}`}>
                          <MinusIcon size={14} />
                        </button>
                        <span className={styles.qtyValue}>{quantity}</span>
                        <button onClick={() => setQuantity(product.id, quantity + 1)} aria-label={`Увеличить количество ${product.name}`}>
                          <PlusIcon size={14} />
                        </button>
                      </div>
                      <button className={styles.remove} onClick={() => removeItem(product.id)}>Удалить</button>
                    </div>
                  </div>
                  <div className={styles.itemRight}>
                    <span className={styles.itemPrice}>{formatPrice(product.price * quantity)}</span>
                  </div>
                </article>
              ))}
            </div>

            <aside className={styles.summary}>
              <h2 className={styles.summaryTitle}>Ваш заказ</h2>
              <div className={styles.row}>
                <span>Товары ({totalItems})</span>
                <span className={styles.rowValue}>{formatPrice(subtotal)}</span>
              </div>
              {promoApplied && (
                <div className={styles.row}>
                  <span>Скидка NOIRE10</span>
                  <span className={styles.free}>−{formatPrice(discount)}</span>
                </div>
              )}
              <div className={styles.row}>
                <span>Доставка</span>
                <span className={styles.free}>{shipping === 0 ? 'Бесплатно' : formatPrice(shipping)}</span>
              </div>
              <div className={styles.divider} />
              <div className={styles.totalRow}>
                <span className={styles.totalLabel}>Итого</span>
                <span className={styles.total}>{formatPrice(total)}</span>
              </div>

              <div className={styles.promo}>
                <label className="sr-only" htmlFor="promo">Промокод</label>
                <input
                  id="promo"
                  className={styles.promoInput}
                  placeholder="Промокод"
                  value={promo}
                  onChange={(e) => {
                    setPromo(e.target.value);
                    setPromoError('');
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && applyPromo()}
                />
                <button className={styles.promoBtn} onClick={applyPromo}>Применить</button>
              </div>
              {(promoError || promoApplied) && (
                <p className={`${styles.promoMessage} ${promoError ? styles.promoMessageError : ''}`}>
                  {promoError || 'Промокод применён: скидка 10%'}
                </p>
              )}

              <Button onClick={checkout} block>Оформить заказ</Button>
              <p className={styles.note}>
                Нажимая кнопку, вы соглашаетесь с условиями продажи и политикой конфиденциальности.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

function pluralize(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}
