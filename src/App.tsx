import { CartProvider } from '@/hooks/useCart';
import Header from '@/sections/Header';
import Hero from '@/sections/Hero';
import Products from '@/sections/Products';
import CTA from '@/sections/CTA';
import Footer from '@/sections/Footer';
import CartDrawer from '@/components/CartDrawer';
import './App.css';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-cream">
        <Header />
        <main>
          <Hero />
          <Products />
          <CTA />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;
