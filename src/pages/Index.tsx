import { useEffect } from "react";
import { Hero } from "@/components/Hero";
import { BrandLogos } from "@/components/BrandLogos";
import { Services } from "@/components/Services";
import { QuoteSection } from "@/components/QuoteSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Team } from "@/components/Team";
import { Testimonials } from "@/components/Testimonials";
import { BlogSection } from "@/components/BlogSection";
import { CallToAction } from "@/components/CallToAction";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import AOS from "aos";
import "aos/dist/aos.css";

const Index = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <Hero />
      <div data-aos="fade-up">
        <BrandLogos />
      </div>

      <div data-aos="fade-up">
        <QuoteSection />
      </div>
      <div data-aos="fade-up">
        <Services />
      </div>
      
      <div data-aos="fade-up">
        <WhyChooseUs />
      </div>
      <div data-aos="fade-up">
        <Stats />
      </div>
      <div data-aos="fade-up">
        <About />
      </div>
      <div data-aos="fade-up">
        <Team />
      </div>
      <div data-aos="fade-up">
        <Testimonials />
      </div>
      <div data-aos="fade-up">
        <BlogSection />
      </div>
      <div data-aos="fade-up">
        <CallToAction />
      </div>
      <div data-aos="fade-up">
        <Contact />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
