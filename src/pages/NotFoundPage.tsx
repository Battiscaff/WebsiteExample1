import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="container" style={{ padding: '150px 0', textAlign: 'center' }}>
      <span className="section-kicker" style={{ justifyContent: 'center' }}>Ошибка 404</span>
      <h1 className="section-title" style={{ fontSize: 'clamp(60px, 12vw, 140px)', marginBottom: 20 }}>
        Страница <em>не найдена</em>
      </h1>
      <p className="section-lead" style={{ margin: '0 auto 32px' }}>
        Кажется, вы свернули не туда. Давайте вернёмся к красивым вещам.
      </p>
      <Button to="/">На главную</Button>
    </div>
  );
}
