import { LabIcon, LeafIcon, SparkleIcon } from '../ui/Icons';
import { useReveal } from '../../hooks/useReveal';
import styles from './Ingredients.module.css';

const ingredients = [
  {
    icon: SparkleIcon,
    title: 'Ниацинамид',
    text: 'Витамин B3 выравнивает тон, сужает поры и укрепляет защитный барьер кожи. Работает мягко, но результат заметен.',
  },
  {
    icon: LeafIcon,
    title: 'Центелла азиатская',
    text: 'Растение с многовековой историей применения. Успокаивает раздражения и ускоряет восстановление кожи.',
  },
  {
    icon: LabIcon,
    title: 'Пептидные комплексы',
    text: 'Короткие цепочки аминокислот стимулируют выработку коллагена, делая кожу более плотной и упругой.',
  },
];

export function Ingredients() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className={styles.section} id="ingredients" ref={ref}>
      <div className="container">
        <div className={`${styles.head} reveal`}>
          <div className={styles.headText}>
            <span className="section-kicker">Состав с смыслом</span>
            <h2 className={styles.title}>Ингредиенты, <em>которым доверяем</em></h2>
          </div>
          <p className="section-lead">
            Мы прозрачны в составе. Каждый активный компонент выбран благодаря клиническим
            исследованиям и реальному эффекту.
          </p>
        </div>
        <div className={`${styles.grid} reveal`}>
          {ingredients.map(({ icon: Icon, title, text }, index) => (
            <article className={styles.card} key={title}>
              <span className={styles.number}>0{index + 1}</span>
              <span className={styles.icon}><Icon size={26} /></span>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardText}>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
