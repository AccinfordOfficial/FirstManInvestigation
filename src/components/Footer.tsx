
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-16 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold">
               <img src="/images/logo.png"/>
            </div>
            <p className="text-gray-300 mb-6">
              Professional investigation and verification services with over 15 years of experience. 
              Trusted by corporations and individuals alike.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-slate-800 rounded-full hover:bg-orange-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </button>
              <button className="p-2 bg-slate-800 rounded-full hover:bg-orange-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </button>
              <button className="p-2 bg-slate-800 rounded-full hover:bg-orange-500 transition-colors">
                <Linkedin className="h-5 w-5" />
              </button>
              <button className="p-2 bg-slate-800 rounded-full hover:bg-orange-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Background Verification</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Corporate Investigation</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Employee Verification</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Insurance Validation</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Asset Investigation</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Surveillance Services</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#home" className="hover:text-orange-500 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-orange-500 transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-orange-500 transition-colors">About Us</a></li>
              <li><a href="#team" className="hover:text-orange-500 transition-colors">Our Team</a></li>
              <li><a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-400" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-400" />
                <span>info@firstmaninvestigation.in</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-orange-400" />
                <span>123 Business District, Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 <a href="/" className="text-orange-500">FirstmanInvestigation.in</a> All rights reserved. | Professional Investigation & Verification Services</p>
        </div>
      </div>
    </footer>
  );
};
