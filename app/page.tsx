import { Hero, Problem } from "@/app/components/ClientOnlyComponents";
import Founder from "@/app/components/Founder";
import ROICalculator from "@/app/components/ROICalculator";
import WhyDifferent from "@/app/components/WhyDifferent";
import BeforeAfter from "@/app/components/BeforeAfter";
import SuccessStories from "@/app/components/SuccessStories";
import HowItWorks from "@/app/components/HowItWorks";
import Equipment from "@/app/components/Equipment";
import FAQ from "@/app/components/FAQ";
import ContactForm from "@/app/components/ContactForm";
import FloatingWhatsApp from "@/app/components/FloatingWhatsApp";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import SocialProofTicker from "@/app/components/SocialProofTicker";
import LocationSection from "@/app/components/LocationSection";
import TrustSection from "@/app/components/TrustSection";
import BrandTrustBar from "@/app/components/BrandTrustBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <SocialProofTicker />
      <Hero />
      <BrandTrustBar />
      <Problem />
      <Founder />
      <ROICalculator />
      <WhyDifferent />
      <BeforeAfter />
      <SuccessStories />
      <HowItWorks />
      <Equipment />
      <LocationSection />
      <FAQ />
      <TrustSection />
      <ContactForm />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
