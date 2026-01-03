
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, CheckCircle } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const CyberCrime = () => {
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
              Cyber Crime & <span className="text-orange-500">Digital Forensics</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Advanced digital investigation and cybersecurity services
            </p>
          </div>
        </div>
      </section>


      <section className="py-20 bg-slate-800">
  <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-white" data-aos="fade-up">
    <div className="bg-slate-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
      <h3 className="text-2xl font-semibold mb-4 text-orange-500">Cybercrime Investigation</h3>
      <p className="text-gray-300">
        We track cyber threats, phishing attacks, online scams, and unauthorized access activities using modern digital tracing tools.
      </p>
    </div>
    <div className="bg-slate-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
      <h3 className="text-2xl font-semibold mb-4 text-orange-500">Digital Forensics</h3>
      <p className="text-gray-300">
        Our team recovers deleted data, email trails, encrypted files, and conducts forensic analysis to support legal evidence.
      </p>
    </div>
    <div className="bg-slate-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
      <h3 className="text-2xl font-semibold mb-4 text-orange-500">Surveillance & Monitoring</h3>
      <p className="text-gray-300">
        Round-the-clock monitoring of digital systems, social accounts, and mobile devices to detect unauthorized activities.
      </p>
    </div>
  </div>
</section>


<section className="py-20 bg-slate-900">
  <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    <div className="text-white" data-aos="fade-right">
      <h2 className="text-4xl font-bold mb-4 text-white-500">Cybercrime <span className="text-orange-400">Investigation</span></h2>
      <p className="text-lg text-gray-300 mb-6">
        With years of field experience in cybercrime, our investigation team utilizes certified forensic tools and real-time monitoring systems to trace, analyze, and mitigate complex digital threats. We ensure confidentiality, accuracy, and professional integrity in every case we handle.
      </p>
      <ul className="space-y-3 text-gray-300">
        <li className="flex items-center">
          <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
          Real-time Cyber Threat Analysis
        </li>
        <li className="flex items-center">
          <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
          Court-Admissible Forensics Reports
        </li>
        <li className="flex items-center">
          <CheckCircle className="text-orange-500 w-5 h-5 mr-2" />
          24x7 Incident Response Team
        </li>
      </ul>
    </div>
    <div data-aos="fade-left">
      <img
        src="/images/Cybercrime.jpeg"
        alt="Cyber Team at Work"
        className="rounded-lg shadow-xl w-full object-cover"
      />
    </div>
  </div>
</section>






      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <Shield className="h-16 w-16 text-orange-500 mx-auto mb-8" />
            <h2 className="text-4xl font-bold mb-6">Cybercrime & Digital Investigation Services</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Expert cybercrime investigation and digital forensics services.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
                Get Digital Support
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CyberCrime;
