
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { About as AboutSection } from "@/components/About";
import { Team } from "@/components/Team";
import { Stats } from "@/components/Stats";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />
      
      {/* Hero Section */}
      <section
          className="py-20 pt-24 relative bg-[url('/images/aboutus_banner.png')] bg-cover bg-center bg-no-repeat">
          {/* Optional gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 opacity-90 z-0"></div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center text-white" data-aos="fade-up">
              <h1 className="text-5xl font-bold mb-4">
                About <span className="text-orange-500">FIRSTMAN INVESTIGATION</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                India's most trusted investigation agency with over 15 years of experience
              </p>
            </div>
          </div>
        </section>


      <div data-aos="fade-up">
        <AboutSection />
      </div>
      
      <div data-aos="fade-up">
        <Stats />
      </div>
      
      <div data-aos="fade-up">
        <Team />
      </div>

      <Footer />
    </div>
  );
};

export default About;
