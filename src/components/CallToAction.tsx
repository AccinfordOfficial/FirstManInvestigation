
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

export const CallToAction = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <section
  className="py-20 relative overflow-hidden bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: "url('/images/blogs/banner.png')",
  }}
  data-aos="fade-up"
>
  {/* Optional Overlay Layer for Dark Filter */}
  <div className="absolute inset-0 bg-black opacity-60"></div>

  <div className="container mx-auto px-4 relative z-10">
    <div className="text-center max-w-4xl mx-auto">
      <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
        Ready to Get Started with Your Investigation?
      </h2>
      <p className="text-xl text-orange-100 mb-8 leading-relaxed">
        Contact our professional investigation team today for a confidential consultation.
        We're here to help you uncover the truth with precision and discretion.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Link to="/contact">
          <Button
            size="lg"
            className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 group hover:scale-105"
          >
            Get Free Consultation
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>

        <a href="tel:+919876543210">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-black hover:bg-white hover:text-orange-600 px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105"
          >
            <Phone className="mr-2 h-5 w-5" />
            Call Now: +91 98765 43210
          </Button>
        </a>
      </div>

      <div className="mt-8 text-orange-100">
        <p className="text-sm">
          ✓ Free Initial Consultation • ✓ 24/7 Support Available • ✓ Confidential & Secure
        </p>
      </div>
    </div>
  </div>
</section>

  );
};
