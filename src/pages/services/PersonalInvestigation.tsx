
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, CheckCircle } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const PersonalInvestigation = () => {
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
              Personal <span className="text-orange-500">Investigation</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discreet personal investigation services for individuals and families
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900">
  <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    {/* Left Side: Text */}
    <div className="text-white" data-aos="fade-right">
      <h2 className="text-4xl font-bold mb-4 text-white-500">Confidential <span className="text-orange-500">Personal Services</span></h2>
      <p className="text-lg text-gray-300 mb-4">
        Our personal investigation services are built on discretion, empathy, and utmost privacy. We handle emotionally sensitive cases with professionalism, providing clarity, protection, and truth when you need it most.
      </p>
      <p className="text-lg text-gray-300 mb-6">
        Whether you suspect infidelity, need background checks, or require support in missing person cases, our experienced team uses ethical methods and modern technology to collect accurate, legally admissible information—while keeping your identity and concerns fully confidential.
      </p>
      <ul className="space-y-3 text-gray-300">
        <li className="flex items-center">
          <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
          Pre- & Post-Marital Investigations
        </li>
        <li className="flex items-center">
          <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
          Relationship Loyalty & Infidelity Checks
        </li>
        <li className="flex items-center">
          <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
          Missing Person Tracing
        </li>
        <li className="flex items-center">
          <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
          Family Disputes & Legal Support Evidence
        </li>
        <li className="flex items-center">
          <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
          Background Checks for NRI & Matrimonial Cases
        </li>
      </ul>
    </div>

    {/* Right Side: Image */}
    <div data-aos="fade-left">
      <img
        src="/images/confidential.jpg"
        alt="Confidential Personal Investigation"
        className="rounded-lg shadow-xl w-full object-cover"
      />
    </div>
  </div>
</section>


      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <Users className="h-16 w-16 text-orange-500 mx-auto mb-8" />
            <h2 className="text-4xl font-bold mb-6">Confidential Personal Services</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Discreet personal investigation services handled with complete confidentiality.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
                Confidential Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PersonalInvestigation;
