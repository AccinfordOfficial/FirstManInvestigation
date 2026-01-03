
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, CheckCircle, Clock, Users } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const BackgroundVerification = () => {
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
      <section className="py-20 pt-24 relative bg-[url('/images/background_bg.jpg')] bg-cover bg-center bg-no-repeat">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <h1 className="text-5xl font-bold mb-4">
              Background <span className="text-orange-400">VERIFICATION</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive background checks for individuals and employees with detailed reports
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
                src="/images/Background.jpeg" 
                alt="Background verification process" 
                className="w-full h-96 object-cover rounded-xl"
              />
            </div>
            
            <div className="text-white space-y-6" data-aos="fade-left">
              <h2 className="text-4xl font-bold">
                Thorough Background <span className="text-orange-400">Verification</span>
              </h2>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Our comprehensive background verification services ensure you make informed decisions 
                about potential employees, business partners, or personal relationships.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Criminal record verification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Educational qualification verification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Employment history verification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Address and identity verification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">Reference checks and character verification</span>
                </div>
              </div>

              <Link to="/contact">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white mt-8">
                  Request Verification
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
            <h2 className="text-4xl font-bold text-white mb-4">Our <span className="text-orange-400">Verification</span> Process</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A systematic approach to ensure accurate and reliable background checks
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-8 rounded-xl text-center" data-aos="fade-up" data-aos-delay="100">
              <div className="bg-cyan-500/10 p-4 rounded-lg inline-block mb-4">
                <Shield className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Secure Process</h3>
              <p className="text-gray-300">
                All verification processes are conducted with utmost confidentiality and security
              </p>
            </div>

            <div className="bg-slate-800 p-8 rounded-xl text-center" data-aos="fade-up" data-aos-delay="200">
              <div className="bg-cyan-500/10 p-4 rounded-lg inline-block mb-4">
                <Clock className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Quick Turnaround</h3>
              <p className="text-gray-300">
                Fast and efficient verification with detailed reports delivered on time
              </p>
            </div>

            <div className="bg-slate-800 p-8 rounded-xl text-center" data-aos="fade-up" data-aos-delay="300">
              <div className="bg-cyan-500/10 p-4 rounded-lg inline-block mb-4">
                <Users className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Expert Team</h3>
              <p className="text-gray-300">
                Experienced investigators ensuring accuracy and reliability in every check
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BackgroundVerification;
