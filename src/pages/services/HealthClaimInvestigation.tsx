import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const HealthClaimInvestigation = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: 'ease-out-cubic' });
  }, []);

  const [activeTab, setActiveTab] = useState("death");

  const tabs = {
    death: {
      title: "Death Claim Investigation",
      intro: "Thorough verification of death claims to ensure they meet policy criteria and are free from misrepresentation.",
      image: "/images/HealthClaimInvestigation/02.jpeg",
      bullets: [
        "Verification of death certificates and cause of death",
        "Hospital and mortuary visits for evidence collection",
        "Cross-checking insurance documents with official records",
        "Interviewing family members, doctors, and witnesses",
        "Collecting post-mortem and police reports"
      ]
    },
    life: {
      title: "Live Health Claim Investigation",
      intro: "In-depth validation of active health claims to detect fraudulent treatments and inflated bills.",
      image: "/images/HealthClaimInvestigation/01.jpeg",
      bullets: [
        "Hospital admission & discharge audit",
        "Medical record authentication",
        "Field verification of treatment legitimacy",
        "Claimant interviews and visual documentation",
        "Expert analysis and fraud detection reporting"
      ]
    }
  };

  const { title, intro, image, bullets } = tabs[activeTab];

  return (
    <div className="bg-slate-900 text-gray-800 font-sans">
      <Navigation />

       <section className="py-20 pt-24 relative bg-[url('/images/08.png')] bg-cover bg-center bg-no-repeat">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <h1 className="text-5xl text-white font-bold mb-4">
              Health Claim <span className="text-orange-500">Investigation</span> Services
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Select from our specialized claim categories to explore detailed procedures and investigation coverage.
            </p>
          </div>
        </div>
      </section>

      {/* Tab Selector */}
      <section className="py-8 bg-slate-800">
        <div className="container mx-auto flex justify-center gap-6">
          <button
            className={`px-6 py-2 font-semibold rounded-full border ${activeTab === "death" ? "bg-orange-700 text-white" : "bg-white text-orange-700 border-orange-700"}`}
            onClick={() => setActiveTab("death")}
          >
            Death Claim Investigation
          </button>
          <button
            className={`px-6 py-2 font-semibold rounded-full border ${activeTab === "life" ? "bg-orange-700 text-white" : "bg-white text-orange-700 border-orange-700"}`}
            onClick={() => setActiveTab("life")}
          >
            Live Health Claim Investigation
          </button>
        </div>
      </section>

      {/* Dynamic Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
          <img
            src={image}
            alt={title}
            className="rounded-lg shadow-lg w-full object-cover h-[350px]"
            data-aos="zoom-in"
          />

          <div data-aos="fade-left">
            <h2 className="text-3xl font-semibold text-white mb-4">{title}</h2>
            <p className="mb-6 text-white leading-relaxed">{intro}</p>
            <ul className="space-y-4 text-gray-700">
              {bullets.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-white">
                  <CheckCircle className="text-orange-600 h-5 w-5 mt-1" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-slate-800 py-16 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Need Expert <span className="text-orange-500">Investigation Support?</span></h2>
          <p className="text-lg mb-6 text-white max-w-2xl mx-auto">
            Get in touch with Firstman Investigator to ensure your claims are investigated professionally, ethically, and thoroughly.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-orange-700 hover:bg-blue-800 text-white">
              Contact Our Team
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HealthClaimInvestigation;