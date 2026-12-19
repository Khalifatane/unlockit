import Header from '@/sections/Header';
import Hero from '@/sections/Hero';
import Products from '@/sections/Products';
import CTA from '@/sections/CTA';
import Footer from '@/sections/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <Products />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
