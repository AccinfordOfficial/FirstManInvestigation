
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export const About = () => {
  const features = [
    "Licensed and certified investigators",
    "Confidential and discreet operations",
    "Comprehensive reporting and documentation",
    "24/7 emergency investigation support",
    "Advanced technology and tools",
    "Legal compliance and ethical standards"
  ];

  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="/images/HealthClaimInvestigation/services.jpeg" 
              alt="Investigation team at work" 
              className="w-full h-100 object-cover rounded-xl"
            />
          </div>
          
          <div className="text-white space-y-6">
            <h2 className="text-4xl font-bold">
              We Provide the Best{" "}
              <span className="text-orange-500">INVESTIGATION</span> Services
            </h2>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              With over 15 years of experience in professional investigation services, 
              FirstmanInvestigator.in has built a reputation for delivering accurate, 
              timely, and confidential investigative solutions.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white mt-8">
              Learn More About Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
