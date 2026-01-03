
import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Mail } from "lucide-react";

const teamMembers = [
  {
    name: "Rajesh Sharma",
    role: "Senior Investigator",
    experience: "15+ Years",
    image: "/images/HealthClaimInvestigation/1.jpeg"
  },
  {
    name: "Priya Patel",
    role: "Fraud Specialist",
    experience: "12+ Years",
    image: "/images/HealthClaimInvestigation/2.jpeg"
  },
  {
    name: "David Kumar",
    role: "Corporate Investigator",
    experience: "10+ Years",
    image: "/images/HealthClaimInvestigation/3.jpeg"
  }
];

export const Team = () => {
  return (
    <section id="team" className="py-20 bg-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Meet our <span className="text-orange-500">EXPERIENCED TEAM</span></h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our team of certified investigators brings decades of combined experience 
            in various fields of investigation and verification.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="bg-slate-900 border-slate-700 text-center group hover:border-orange-400 transition-all duration-300">
              <CardContent className="p-8">
                <div className="mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-orange-400"
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-orange-400 font-semibold mb-2">{member.role}</p>
                <p className="text-gray-400 text-sm mb-6">{member.experience}</p>
                
                <div className="flex justify-center space-x-4">
                  <button className="p-2 bg-slate-800 rounded-full hover:bg-orange-500 transition-colors">
                    <Linkedin className="h-5 w-5 text-white" />
                  </button>
                  <button className="p-2 bg-slate-800 rounded-full hover:bg-orange-500 transition-colors">
                    <Mail className="h-5 w-5 text-white" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
