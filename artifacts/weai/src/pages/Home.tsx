import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import CaseStudies from "@/components/sections/CaseStudies";
import Testimonials from "@/components/sections/Testimonials";
import TechStack from "@/components/sections/TechStack";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import ConsultationCTA from "@/components/sections/ConsultationCTA";

export default function Home() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Hero />
      <Services />
      <About />
      <WhyChooseUs />
      <CaseStudies />
      <Testimonials />
      <TechStack />
      <FAQ />
      <ConsultationCTA />
      <Contact />
    </div>
  );
}
