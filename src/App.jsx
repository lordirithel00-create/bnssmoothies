import { useState } from 'react';
import Preloader from './components/Preloader';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProblemSolution from './components/ProblemSolution';
import ProductVariants from './components/ProductVariants';
import BrandIdentity from './components/BrandIdentity';
import PackagingShowcase from './components/PackagingShowcase';
import PromoMedia from './components/PromoMedia';
import DesignThinking from './components/DesignThinking';
import AudienceSection from './components/AudienceSection';
import CTASection from './components/CTASection';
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
            <ProblemSolution />
            <ProductVariants />
            <BrandIdentity />
            <PackagingShowcase />
            <PromoMedia />
            <DesignThinking />
            <AudienceSection />
            <CTASection />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
