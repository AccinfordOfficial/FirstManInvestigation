
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Users, Building, FileCheck, Search, Phone, Zap, Eye, UserCheck } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Shield,
    title: "Background Verification",
    description: "Comprehensive background checks for individuals and employees with detailed reports and verification.",
    image: "../images/Background.jpeg",
    link: "/services/background-verification"
  },
  {
    icon: Building,
    title: "Corporate Investigation",
    description: "Due diligence, fraud investigation, and corporate compliance verification services for businesses.",
    image: "../images/Corporate.jpeg",
    link: "/services/corporate-investigation"
  },
  {
    icon: Users,
    title: "Employee Verification",
    description: "Pre-employment screening, reference checks, and employment history verification services.",
    image: "../images/employee.jpeg",
    link: "/services/employee-verification"
  },
  {
    icon: FileCheck,
    title: "Insurance Claim Validation",
    description: "Thorough investigation of insurance claims to prevent fraud and ensure claim authenticity.",
    image: "../images/claim.jpeg",
    link: "/services/insurance-claim-validation"
  },
  {
    icon: Search,
    title: "Asset Investigation",
    description: "Locate and verify assets, property ownership, and comprehensive financial investigations.",
    image: "../images/Investigation.jpeg",
    link: "/services/asset-investigation"
  },
  {
    icon: Eye,
    title: "Surveillance Services",
    description: "Professional surveillance and monitoring services with detailed documentation and reports.",
    image: "../images/Survaillance.jpeg",
    link: "/services/surveillance-services"
  },
  {
    icon: Zap,
    title: "Cyber Crime Investigation",
    description: "Digital forensics and cybercrime investigation services for modern digital threats.",
    image: "../images/Cybercrime.jpeg",
    link: "/services/cyber-crime"
  },
  {
    icon: UserCheck,
    title: "Personal Investigation",
    description: "Discreet personal investigation services for individuals and families with complete confidentiality.",
    image: "../images/Personal.jpeg",
    link: "/services/personal-investigation"
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 text-orange-500 text-sm font-semibold uppercase tracking-wider mb-4">
            <div className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-cyan-400"></div>
            <span>Our Services</span>
            <div className="w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-orange-500"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            We're covering all the{" "}
            <span className="text-orange-500">investigation fields</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We provide comprehensive investigation and verification services with the highest 
            standards of professionalism and confidentiality across all major sectors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Link key={index} to={service.link} className="group">
              <Card className="bg-slate-900 border-slate-700 hover:border-orange-500/50 transition-all duration-300 group-hover:scale-105 overflow-hidden h-full">
                <div className="relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                  <div className="absolute bottom-4 right-4 bg-orange-600/90 p-3 rounded-lg">
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                <CardHeader className="pb-3">
                  <div className="w-8 h-0.5 bg-orange-500 mb-3"></div>
                  <CardTitle className="text-white text-lg group-hover:text-orange-500 transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <CardDescription className="text-gray-300 text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
