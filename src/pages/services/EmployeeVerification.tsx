
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, CheckCircle, Clock, Shield } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const EmployeeVerification = () => {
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
      
      <section className="py-20 pt-24 relative bg-[url('/images/clients_bg.jpeg')] bg-cover bg-center bg-no-repeat">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <h1 className="text-5xl font-bold mb-4">
              Employee <span className="text-orange-500">Verification</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Pre-employment screening, reference checks, and employment history verification
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <img 
                src="/images/employeInvestigation.jpg" 
                alt="Employee verification process" 
                className="w-full h-96 object-cover rounded-xl"
              />
            </div>
            
            <div className="text-white space-y-6" data-aos="fade-left">
              <h2 className="text-4xl font-bold">
                Comprehensive Employee <span className="text-orange-500">Screening</span>
              </h2>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Ensure you hire the right candidates with our thorough employee verification 
                services, reducing hiring risks and protecting your organization.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Pre-employment background checks</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Employment history verification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Reference and character checks</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Skills and qualification verification</span>
                </div>
              </div>

              <Link to="/contact">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white mt-8">
                  Start Verification
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EmployeeVerification;
