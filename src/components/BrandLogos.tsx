
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export const BrandLogos = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const brands = [
    "TCS", "Infosys", "Wipro", "HCL", "Tech Mahindra", 
    "HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", 
    "Reliance", "Tata Group", "Aditya Birla", "Mahindra"
  ];

  return (
    <section className="py-16 bg-slate-800 overflow-hidden" data-aos="fade-up">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Trusted by <span className="text-orange-500">Leading Organizations</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            We have successfully served top corporations across India with our professional investigation services
          </p>
        </div>

        {/* Scrolling Logos */}
        <div className="relative">
          <div className="flex space-x-8 animate-scroll">
            {[...brands, ...brands].map((brand, index) => (
              <div
                key={index}
                className="flex-shrink-0 bg-slate-700 hover:bg-slate-600 transition-colors duration-300 px-8 py-4 rounded-lg border border-slate-600 hover:border-orange-500/30"
              >
                <div className="text-white font-semibold text-lg whitespace-nowrap">
                  {brand}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
