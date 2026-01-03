
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { CheckCircle } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

export const QuoteSection = () => {
  const [balanceValue, setBalanceValue] = useState([70000]);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <section className="py-20 bg-gradient-to-r from-slate-900 via-black to-slate-900 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Professional Image */}
          <div className="relative" data-aos="fade-right">
            <div className="relative">
              <img 
                src="/images/HealthClaimInvestigation/bg_banner.png" 
                alt="Professional investigator" 
                className="w-full h-[600px] object-cover rounded-2xl"
              />
              
              {/* Name Badge */}
              <div className="absolute bottom-8 left-8 bg-black/80 backdrop-blur-sm text-white px-6 py-3 rounded-lg">
                <div className="text-2xl font-bold text-orange-500 mb-1">FIRSTMAN INVESTIGATION</div>
                <div className="text-sm text-gray-300">Team. -Hyderabad</div>
              </div>
            </div>
          </div>

          {/* Right Side - Quote Form */}
          <div className="space-y-8" data-aos="fade-left">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-orange-500 text-sm font-semibold uppercase tracking-wider">
                <div className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-cyan-400"></div>
                <span>About Us</span>
                <div className="w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-orange-500"></div>
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                India's Most Advanced <span className="text-orange-500">Investigative Agency</span>
              </h2>

              <p className="text-white">At Fistman Investigation Services, we specialize in delivering accurate, confidential, 
                and results-driven private
                 investigation solutions tailored to meet the unique needs of individuals, businesses,
                  and legal professionals. With years of hands-on experience and a commitment to integrity,
                   our agency is trusted across industries for uncovering the truth when it matters most.</p>

                   <p className="text-white ">We are not just investigators—we are problem solvers. Our skilled team combines sharp
                     intuition with modern surveillance technology and legal expertise to uncover facts, 
                     expose fraud, and bring clarity to complex situations. Whether it's a personal matter
                      or a corporate concern, our mission is simple: to provide reliable information that
                       empowers our clients to make informed decisions.</p>
            </div>

            <h4 className="text-orange-500">Our Services Include:</h4>
            <ul className="text-white leading-tight">
              <li className="flex items-start gap-2"><CheckCircle className="text-orange-600 h-5 w-5 mt-1" /> Health Claim Investigation</li>
              <li className="flex items-start gap-2"><CheckCircle className="text-orange-600 h-5 w-5 mt-1" /> Death Claim Investigation</li>
              <li className="flex items-start gap-2"><CheckCircle className="text-orange-600 h-5 w-5 mt-1" /> Travel Claim Investigation</li>
              <li className="flex items-start gap-2"><CheckCircle className="text-orange-600 h-5 w-5 mt-1" /> Hospital Empanelment Audit</li>
              <li className="flex items-start gap-2"><CheckCircle className="text-orange-600 h-5 w-5 mt-1" /> Pre Employment Verification</li>
              <li className="flex items-start gap-2"><CheckCircle className="text-orange-600 h-5 w-5 mt-1" /> Expense Reimbursement Fraud Investigation</li>
              <li className="flex items-start gap-2"><CheckCircle className="text-orange-600 h-5 w-5 mt-1" /> Life Insurance Claim Investigations</li>
            </ul>

            {/* Quote Form */}
            
          </div>
        </div>
      </div>
    </section>
  );
};
