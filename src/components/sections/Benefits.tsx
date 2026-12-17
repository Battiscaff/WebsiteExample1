import { LeafIcon, LabIcon, SparkleIcon} from '../ui/Icons';
import styles from './Benefits.module.css';

const benefits = [
  {
    icon: LeafIcon,
    title: 'Чистая формула',
    text: 'Без парабенов, силиконов и агрессивных ПАВ. Только то, что действительно работает.',
  },
  {
    icon: LabIcon,
    title: 'Дерматологический контроль',
    text: 'Каждый продукт проходит клинические тесты под наблюдением дерматологов.',
  },
  {
    icon: SparkleIcon,
    title: 'Активные концентрации',
    text: 'Доказательные ингредиенты в эффективных дозировках — видимый результат.',
  },
];

export function Benefits() {
  return (
    <section className={styles.benefits}>
      <div className="container">
        <div className={`${styles.grid} reveal`}>
          {benefits.map(({ icon: Icon, title, text }) => (
            <div className={styles.item} key={title}>
              <span className={styles.icon}><Icon size={28} /></span>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.text}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
