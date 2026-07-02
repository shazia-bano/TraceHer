import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyTraceHer from "@/components/WhyTraceHer";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import AITechnology from "@/components/AITechnology";
import AppPreview from "@/components/AppPreview";
import Stats from "@/components/Stats";
import SafetyResources from "@/components/SafetyResources";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyTraceHer />
      <Features />
      <HowItWorks />
      <AITechnology />
      <AppPreview />
      <Stats />
      <SafetyResources />
      <Team />
      <Contact />
      <Footer />
    </>
  );
}