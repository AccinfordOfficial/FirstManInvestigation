
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Building, CheckCircle, Search, FileCheck } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const CorporateInvestigation = () => {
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
      <section className="py-20 pt-24 relative bg-[url('/images/corporate_bg.jpg')] bg-cover bg-center bg-no-repeat">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <h1 className="text-5xl font-bold mb-4">
              Corporate <span className="text-orange-400">Investigation</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Due diligence, fraud investigation, and corporate compliance verification services
            </p>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <img 
                src="/images/corporate_style.jpeg" 
                alt="Corporate investigation" 
                className="w-full h-96 object-cover rounded-xl"
              />
            </div>
            
            <div className="text-white space-y-6" data-aos="fade-left">
              <h2 className="text-4xl font-bold">
                Professional Corporate <span className="text-orange-400">Due Diligence</span>
              </h2>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Protect your business interests with our comprehensive corporate investigation 
                services, including fraud detection, compliance verification, and business intelligence.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Financial fraud investigation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Business partner verification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Vendor and supplier due diligence</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Intellectual property theft investigation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Corporate espionage detection</span>
                </div>
              </div>

              <Link to="/contact">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white mt-8">
                  Request Investigation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl font-bold text-white mb-4">Our Investigation Approach</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-8 rounded-xl text-center" data-aos="fade-up" data-aos-delay="100">
              <div className="bg-cyan-500/10 p-4 rounded-lg inline-block mb-4">
                <Building className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Business Intelligence</h3>
              <p className="text-gray-300">
                Comprehensive business intelligence gathering and analysis
              </p>
            </div>

            <div className="bg-slate-800 p-8 rounded-xl text-center" data-aos="fade-up" data-aos-delay="200">
              <div className="bg-cyan-500/10 p-4 rounded-lg inline-block mb-4">
                <Search className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Deep Investigation</h3>
              <p className="text-gray-300">
                Thorough investigation using advanced techniques and tools
              </p>
            </div>

            <div className="bg-slate-800 p-8 rounded-xl text-center" data-aos="fade-up" data-aos-delay="300">
              <div className="bg-cyan-500/10 p-4 rounded-lg inline-block mb-4">
                <FileCheck className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Detailed Reporting</h3>
              <p className="text-gray-300">
                Comprehensive reports with actionable insights and evidence
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CorporateInvestigation;
