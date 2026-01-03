
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileCheck, CheckCircle } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const InsuranceClaimValidation = () => {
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
              Insurance Claim <span className="text-orange-500">Validation</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Thorough investigation of insurance claims to prevent fraud and ensure authenticity
            </p>
          </div>
        </div>
      </section>


      <section className="py-20 bg-slate-900">
  <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
    
    {/* Text Content */}
    <div data-aos="fade-right" className="text-white">
      <h3 className="text-3xl font-bold mb-4 text-white-500">Why Choose Firstman Investigation for <span className="text-orange-500">Claim Validation?</span></h3>

      <p className="text-lg text-gray-300 mb-6">
        At <span className="text-orange-500 font-semibold">Firstman Investigation</span>, we understand the complexity and sensitivity of insurance claims.
        Fraudulent activities can severely impact the financial stability of insurance companies and policyholders alike. That’s why we approach every claim
        with a meticulous process—combining field-level investigation, documentation scrutiny, and modern digital tools to uncover the truth behind every case.
      </p>


      <ul className="space-y-4 text-gray-300 text-lg">
        <li className="flex items-start gap-3">
          <CheckCircle className="text-orange-500 mt-1" />
          <span>On-ground verification of accident sites, assets, and documents</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle className="text-orange-500 mt-1" />
          <span>Cross-checking statements with official records and witness interviews</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle className="text-orange-500 mt-1" />
          <span>Digital tracking & forensic analysis of claim evidence</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle className="text-orange-500 mt-1" />
          <span>Detailed reports with actionable insights for insurers</span>
        </li>
      </ul>
    </div>

    {/* Image */}
    <div data-aos="fade-left">
      <img
        src="/images/claimvalidation.jpg"
        alt="Insurance Investigation"
        className="rounded-2xl shadow-lg w-full object-cover"
      />
    </div>
  </div>
</section>


      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <FileCheck className="h-16 w-16 text-orange-500 mx-auto mb-8" />
            <h2 className="text-4xl font-bold mb-6">Professional Insurance Investigation</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Comprehensive claim validation services to protect insurance companies from fraudulent claims.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
                Request Investigation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default InsuranceClaimValidation;
