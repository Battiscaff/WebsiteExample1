import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.logo}>NOIR<span className={styles.logoAccent}>É</span></Link>
            <p className={styles.brandText}>
              Косметика, в которой science meets soul. Создана для тех, кто видит уход как ежедневный ритуал красоты.
            </p>
            <div className={styles.socials}>
              <a className={styles.social} href="#" aria-label="Instagram">IG</a>
              <a className={styles.social} href="#" aria-label="Pinterest">PT</a>
              <a className={styles.social} href="#" aria-label="Telegram">TG</a>
            </div>
          </div>

          <div>
            <h4 className={styles.colTitle}>Магазин</h4>
            <div className={styles.links}>
              <Link className={styles.link} to="/catalog">Все продукты</Link>
              <Link className={styles.link} to="/catalog?category=face">Для лица</Link>
              <Link className={styles.link} to="/catalog?category=body">Для тела</Link>
              <Link className={styles.link} to="/catalog?category=sets">Наборы</Link>
            </div>
          </div>

          <div>
            <h4 className={styles.colTitle}>О бренде</h4>
            <div className={styles.links}>
              <Link className={styles.link} to="/#about">Философия</Link>
              <Link className={styles.link} to="/#ingredients">Ингредиенты</Link>
              <Link className={styles.link} to="/#reviews">Отзывы</Link>
              <Link className={styles.link} to="/#newsletter">Контакты</Link>
            </div>
          </div>

          <div>
            <h4 className={styles.colTitle}>Поддержка</h4>
            <div className={styles.contact}>
              <a href="mailto:hello@noire.beauty">hello@noire.beauty</a>
              <a href="tel:+78001234567">+7 800 123-45-67</a>
              <span>Ежедневно, 9:00–21:00</span>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© 2026 NOIRÉ. Все права защищены.</span>
          <div className={styles.bottomLinks}>
            <a href="#">Политика конфиденциальности</a>
            <a href="#">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
