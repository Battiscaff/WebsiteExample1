import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { BagIcon, CloseIcon, MenuIcon } from '../ui/Icons';
import styles from './Header.module.css';

const navItems = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог', end: false },
  { to: '/catalog?category=sets', label: 'Наборы', end: false },
];

export function Header() {
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} aria-label="NOIRÉ — на главную">
          NOIR<span className={styles.logoAccent}>É</span>
        </Link>
      <b className={styles.warningText}>!!! Это пример сайта без функционала заказов !!!</b>

        <nav className={styles.nav} aria-label="Основная навигация">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive && item.to !== '/catalog?category=sets' ? styles.active : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/cart" className={styles.cartLink} aria-label={`Корзина, товаров: ${totalItems}`}>
            <BagIcon size={20} />
            {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
          </Link>
          <button
            className={styles.burger}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
          >
            {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <nav className={`${styles.mobileNav} ${open ? styles.mobileNavOpen : ''}`} aria-label="Мобильная навигация">
        <div className="container">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive && item.to !== '/catalog?category=sets' ? styles.active : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
