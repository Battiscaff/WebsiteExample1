import { Outlet } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Toast } from '../ui/Toast';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout() {
  const { toastProduct } = useCart();

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Toast productName={toastProduct} />
    </>
  );
}
