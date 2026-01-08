import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import AnimatedText, { CurrencyFlowSection, MultilingualSection } from '@/components/AnimatedText';
import PhotoGrid from '@/components/PhotoGrid';
import BillboardSection from '@/components/BillboardSection';
import CurrencyDisplay from '@/components/CurrencyDisplay';
import WiseCard from '@/components/WiseCard';
import ConversionBadge from '@/components/ConversionBadge';
import DisruptionSection from '@/components/DisruptionSection';
import PatternSection from '@/components/PatternSection';
import NavigationGrid from '@/components/NavigationGrid';
import FooterCTA from '@/components/FooterCTA';

export default function Home() {
  return (
    <>
      {/* Noise Texture Overlay */}
      <div className="noise-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* Animated Text - REAL TO RIO */}
        <AnimatedText 
          topText="REAL TO RIO" 
          bottomText="REAL FAST" 
          accent="green"
        />
        
        {/* Photo Grid Section */}
        <PhotoGrid />
        
        {/* Billboard Section - Japanese */}
        <BillboardSection />
        
        {/* Currency Display Section */}
        <CurrencyDisplay />
        
        {/* Multilingual Section */}
        <MultilingualSection />
        
        {/* Wise Card Section */}
        <WiseCard />
        
        {/* Conversion Badge - Pounds to Pesos */}
        <ConversionBadge />
        
        {/* Disruption Statement */}
        <DisruptionSection />
        
        {/* Pattern Section */}
        <PatternSection />
        
        {/* Currency Flow Diagram */}
        <CurrencyFlowSection />
        
        {/* Navigation Grid */}
        <NavigationGrid />
        
        {/* Footer CTA */}
        <FooterCTA />
      </main>
    </>
  );
}
