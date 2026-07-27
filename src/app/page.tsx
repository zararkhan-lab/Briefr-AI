import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import TrustedLogos from '@/components/landing/TrustedLogos';
import HowItWorks from '@/components/landing/HowItWorks';
import FeatureGrid from '@/components/landing/FeatureGrid';
import ClientManagement from '@/components/landing/ClientManagement';
import Metrics from '@/components/landing/Metrics';
import Testimonials from '@/components/landing/Testimonials';
import Pricing from '@/components/landing/Pricing';
import CTA from '@/components/landing/CTA';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF8] antialiased">
      {/* Premium Sticky Navigation */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Ingestion Display Section */}
        <Hero />

        {/* Brand Logo Clouds */}
        <TrustedLogos />

        {/* Step-by-Step Interactive Accordion Accordion */}
        <HowItWorks />

        {/* System Feature Matrix */}
        <FeatureGrid />

        {/* Client Profile Tracker Panels */}
        <ClientManagement />

        {/* Growth & Speed KPI Metric Plots */}
        <Metrics />

        {/* Client Quotes Slider */}
        <Testimonials />

        {/* Subscription pricing structures */}
        <Pricing />

        {/* Bottom Editorial conversion cards banner */}
        <CTA />
      </main>

      {/* Corporate branding footer */}
      <Footer />
    </div>
  );
}

