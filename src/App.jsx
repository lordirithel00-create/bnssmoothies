import { useState } from 'react';
import Preloader from './components/Preloader';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProductVariants from './components/ProductVariants';
import PackagingShowcase from './components/PackagingShowcase';
import AudienceSection from './components/AudienceSection';
import CTASection from './components/CTASection';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      {/* Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Scroll progress indicator */}
      {!loading && <ScrollProgress />}

      {/* Main content */}
      {!loading && (
        <>
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <ProductVariants />
            <PackagingShowcase />
            <AudienceSection />
            <CTASection />
            <OrderForm />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
