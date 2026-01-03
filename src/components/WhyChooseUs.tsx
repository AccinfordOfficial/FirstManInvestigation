
import { useEffect } from "react";
import { CheckCircle, Clock, Shield, DollarSign } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

export const WhyChooseUs = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const features = [
    {
      icon: <CheckCircle className="h-12 w-12 text-orange-500" />,
      title: "Fast & easy process",
      description: "Streamlined investigation process with quick turn around times"
    },
    {
      icon: <Clock className="h-12 w-12 text-orange-500" />,
      title: "Fast & easy process", 
      description: "Efficient methodology ensuring swift case resolution"
    },
    {
      icon: <Shield className="h-12 w-12 text-orange-500" />,
      title: "Control over policy",
      description: "Complete transparency and client control over investigation approach"
    },
    {
      icon: <DollarSign className="h-12 w-12 text-orange-500" />,
      title: "Save your money",
      description: "Cost-effective solutions without compromising on quality"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Geometric Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-500/20 to-orange-600/20 transform rotate-45 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-orange-400/10 to-orange-500/10 transform rotate-12 translate-x-1/4 translate-y-1/4"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8" data-aos="fade-right">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-orange-500 text-sm font-semibold uppercase tracking-wider">
                <span>››› WHY CHOOSE ‹‹‹</span>
              </div>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              Best Reasons for People Choosing{" "}
              <span className="text-orange-500">INVESTIGATION</span>
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              Our comprehensive investigation services provide reliable solutions with proven methodologies. We deliver results that matter with complete confidentiality and professional excellence.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              {features.map((feature, index) => (
                <div key={index} className="space-y-4" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50 hover:border-orange-500/30 transition-colors duration-300">
                    <div className="flex flex-col items-center text-center space-y-3">
                      {feature.icon}
                      <h3 className="text-white font-semibold text-lg">{feature.title}</h3>
                      <p className="text-gray-400 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative" data-aos="fade-left" data-aos-delay="300">
            <div className="relative">
              {/* Decorative Border */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-orange-600/30 rounded-3xl transform rotate-3"></div>
              <div className="absolute inset-0 bg-gradient-to-tl from-orange-400/20 to-orange-500/20 rounded-3xl transform -rotate-3"></div>
              
              {/* Main Image */}
              <div className="relative bg-white p-2 rounded-3xl shadow-2xl">
                <img 
                  src="/images/HealthClaimInvestigation/choose.png" 
                  alt="Professional investigation team working together" 
                  className="w-full h-[500px] object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
