import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Shield, Search, CheckCircle, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const slides = [
  {
    title: (
      <>
        Investigation{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
          for the better
        </span>{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
          truth.
        </span>
      </>
    ),
    subtitle:
      "India's most trusted investigation agency offering comprehensive verification and intelligence services with ISO certification and pan-India presence. We deliver faster, confidential, and results-driven investigative support.",
    bgImage:
      ' url("../images/01.png")',
  },
  {
    title: (
      <>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
          Trusted
        </span>{" "}
        Investigations,{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
          Proven Results.
        </span>
      </>
    ),
    subtitle:
      "Our expert team ensures every case is handled with utmost confidentiality and professionalism. Experience the difference with our ISO-certified services.",
    bgImage:
      'url("../images/02.png")',
  },
  {
    title: (
      <>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
          24/7
        </span>{" "}
        Support,{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
          Nationwide Reach.
        </span>
      </>
    ),
    subtitle:
      "No matter where you are in India, our team is ready to assist you around the clock. Fast, reliable, and confidential investigation services.",
    bgImage:
      'url("../images/03.png")',
  },
  {
    title: (
      <>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
          Uncovering  
        </span>{" "}
        the Truth with,{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
          Precision & Integrity.
        </span>
      </>
    ),
    subtitle:
      "No matter where you are in India, our team is ready to assist you around the clock. Fast, reliable, and confidential investigation services.",
    bgImage:
      'url("../images/04.png")',
  },

  
];

export const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  // Auto-slide every 7 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearTimeout(timer);
  }, [current]);

  const goToPrev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const goToNext = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Background Image for current slide */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700"
        style={{
          backgroundImage: slides[current].bgImage,
        }}
      ></div>

      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10 flex items-center min-h-screen">
        {/* Left-aligned Content */}
        <div className="w-full max-w-3xl text-white space-y-8 text-left" data-aos="fade-right">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-orange-500 text-sm font-semibold uppercase tracking-wider">
              <div className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-orange-600"></div>
              <span>Professional Investigation</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-orange-600 to-orange-500"></div>
            </div>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">{slides[current].title}</h1>

          <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">{slides[current].subtitle}</p>

          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 group hover:scale-105">
                Let's Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-2 border-black-500 text-black hover:bg-orange-500 hover:text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105">
                Our Services
              </Button>
            </Link>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-4 mt-8">
            <button
              aria-label="Previous Slide"
              onClick={goToPrev}
              className="p-2 rounded-full bg-white/10 hover:bg-orange-500/80 transition-colors"
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </button>
            <div className="flex gap-2">
              {slides.map((_, idx) => (
                <span
                  key={idx}
                  className={`block w-3 h-3 rounded-full transition-all duration-300 ${
                    idx === current
                      ? "bg-orange-500 scale-125"
                      : "bg-white/30"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setCurrent(idx)}
                  style={{ cursor: "pointer" }}
                />
              ))}
            </div>
            <button
              aria-label="Next Slide"
              onClick={goToNext}
              className="p-2 rounded-full bg-white/10 hover:bg-orange-500/80 transition-colors"
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </button>
          </div>
        </div>

        {/* Right side empty for alignment */}
        <div className="hidden lg:block flex-1"></div>
      </div>

      {/* Stats Grid (fixed at bottom left) */}
      <div className="absolute left-0 bottom-0 w-full px-4 pb-8 z-20">
        <div className="max-w-4xl mx-0">
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-700/50 bg-black/30 rounded-xl backdrop-blur-sm" data-aos="fade-up" data-aos-delay="200">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-orange-500/20 to-orange-600/20 p-4 rounded-xl inline-block mb-3 group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8 text-orange-500" />
              </div>
              <div className="text-3xl font-bold text-orange-500">500+</div>
              <div className="text-sm text-gray-400">Cases Solved</div>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-orange-500/20 to-orange-600/20 p-4 rounded-xl inline-block mb-3 group-hover:scale-110 transition-transform duration-300">
                <Search className="h-8 w-8 text-orange-500" />
              </div>
              <div className="text-3xl font-bold text-orange-500">24/7</div>
              <div className="text-sm text-gray-400">Support Available</div>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-orange-500/20 to-orange-600/20 p-4 rounded-xl inline-block mb-3 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle className="h-8 w-8 text-orange-500" />
              </div>
              <div className="text-3xl font-bold text-orange-500">99%</div>
              <div className="text-sm text-gray-400">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-gradient-to-r from-orange-600/10 to-orange-500/10 rounded-full animate-pulse delay-700"></div>
    </section>
  );
};