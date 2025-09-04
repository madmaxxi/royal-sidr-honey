import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TrustBadges from './components/TrustBadges';
import FeaturedProducts from './components/FeaturedProducts';
import OriginStory from './components/OriginStory';
import HealthBenefits from './components/HealthBenefits';
import TestimonialsSlider from './components/TestimonialsSlider';
import GuaranteeSection from './components/GuaranteeSection';
import FAQSection from './components/FAQSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TrustBadges />
        <FeaturedProducts />
        <OriginStory />
        <HealthBenefits />
        <TestimonialsSlider />
        <GuaranteeSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
