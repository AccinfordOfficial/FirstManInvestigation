
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone, CheckCircle } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const SurveillanceServices = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: 'ease-out-cubic' });
  }, []);

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />
      
      <section className="py-20 pt-24 relative bg-[url('/images/clients_bg.jpeg')] bg-cover bg-center bg-no-repeat">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <h1 className="text-5xl font-bold mb-4">
              Surveillance <span className="text-orange-500">Services</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Professional surveillance and monitoring services with detailed documentation
            </p>
          </div>
        </div>
      </section>


      <section className="py-20 bg-slate-900">
  <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    {/* Left Side: Content */}
    <div className="text-white" data-aos="fade-right">
      <h2 className="text-4xl font-bold mb-4 text-white-500">Investigation <span className="text-orange-500">Surveillance</span> Services</h2>
      <p className="text-lg text-gray-300 mb-6">
        Our expert surveillance team provides discreet, real-time monitoring for both corporate and personal cases. Using high-end technology and strategic observation techniques, we document every detail with precision—ensuring legal admissibility and client confidentiality.
      </p>
      <ul className="space-y-3 text-gray-300">
        <li className="flex items-center">
          <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
          Real-time tracking & mobile surveillance
        </li>
        <li className="flex items-center">
          <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
          Covert video & photographic evidence
        </li>
        <li className="flex items-center">
          <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
          Professional reports with time-stamped documentation
        </li>
      </ul>
    </div>

    {/* Right Side: Image */}
    <div data-aos="fade-left">
      <img
        src="/images/Survaillance1.jpg"
        alt="Surveillance Investigation Team"
        className="rounded-lg shadow-xl w-full object-cover"
      />
    </div>
  </div>
</section>


      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <Phone className="h-16 w-16 text-orange-500 mx-auto mb-8" />
            <h2 className="text-4xl font-bold mb-6">Professional Surveillance</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Discreet surveillance services with advanced technology and experienced investigators.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
                Request Surveillance
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SurveillanceServices;
