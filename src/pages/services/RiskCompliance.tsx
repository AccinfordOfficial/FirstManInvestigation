import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileCheck, CheckCircle } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const RiskCompliance = () => {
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
              Risk & <span className="text-orange-500">Compliance</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive risk assessment and compliance verification services
            </p>
          </div>
        </div>
      </section>

      

      {/* 🔸 One Row Section: Left Text + Right Image */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-white" data-aos="fade-right">
            <h2 className="text-4xl font-bold mb-4 text-orange-500">Enterprise Risk Management</h2>
            <p className="text-lg text-gray-300 mb-6">
              We provide a strategic risk framework to help your organization anticipate, mitigate, and manage operational and regulatory risks. Our team ensures full compliance with industry standards, helping you stay protected and prepared.
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center">
                <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
                Regulatory Compliance Checks
              </li>
              <li className="flex items-center">
                <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
                Corporate Risk Auditing
              </li>
              <li className="flex items-center">
                <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
                Policy & Document Verification
              </li>
            </ul>
          </div>
          <div data-aos="fade-left">
            <img
              src="/images/riskcompliance.jpg"
              alt="Enterprise Risk Management"
              className="rounded-lg shadow-xl w-full object-cover"
            />
          </div>
        </div>
      </section>


      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <FileCheck className="h-16 w-16 text-orange-500 mx-auto mb-8" />
            <h2 className="text-4xl font-bold mb-6">Compliance Verification</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Professional risk assessment and regulatory compliance services.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
                Request Assessment
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 🔸 Additional Info Section */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-white" data-aos="fade-up">
          <div className="bg-slate-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4 text-orange-400">Due Diligence</h3>
            <p className="text-gray-300">
              We conduct deep investigative due diligence checks to identify legal, reputational, and financial risks before you make critical decisions.
            </p>
          </div>
          <div className="bg-slate-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4 text-orange-400">Regulatory Monitoring</h3>
            <p className="text-gray-300">
              Stay up to date with evolving laws and compliance requirements specific to your industry and location.
            </p>
          </div>
          <div className="bg-slate-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4 text-orange-400">Policy Audits</h3>
            <p className="text-gray-300">
              We help you audit your internal policies to ensure they align with legal regulations and operational excellence.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RiskCompliance;
