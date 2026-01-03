
import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, ChevronDown, MessageCircle, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Auto-scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  const services = [
    { name: "Background Verification", path: "/services/background-verification" },
    { name: "Corporate Investigation", path: "/services/corporate-investigation" },
    { name: "Employee Verification", path: "/services/employee-verification" },
    { name: "Insurance Claim Validation", path: "/services/insurance-claim-validation" },
    { name: "Health Claim Investigation", path: "/services/HealthClaimInvestigation" },
    { name: "Surveillance Services", path: "/services/surveillance-services" },
    { name: "Cyber Crime & Digital Forensics", path: "/services/cyber-crime" },
    { name: "Risk & Compliance", path: "/services/risk-compliance" },
    { name: "Personal Investigation", path: "/services/personal-investigation" },
  ];

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-black text-white py-2 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-orange-500" />
              <span>+91 9876543210</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-orange-500" />
              <span>info@firstmaninvestigation.in</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <span>Make a claim</span>
            <span>FAQs</span>
            <span>About</span>
            {/* Social Media Icons */}
            <div className="flex items-center space-x-3 ml-4">
              <a href="#" className="text-orange-500 hover:text-orange-400 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="text-orange-500 hover:text-orange-400 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="text-orange-500 hover:text-orange-400 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="text-orange-500 hover:text-orange-400 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-black text-white sticky top-0 z-50 border-b border-slate-800 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-3">
              <div className="text-2xl font-bold">
               <img src="/images/logo.png"/>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link 
                to="/" 
                className={`hover:text-orange-500 transition-colors font-medium ${isActive('/') ? 'text-orange-500' : ''}`}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className={`hover:text-orange-500 transition-colors font-medium ${isActive('/about') ? 'text-orange-500' : ''}`}
              >
                About Us
              </Link>
              
              {/* Services Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 hover:text-orange-500 transition-colors font-medium">
                  <span>Services</span>
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-80 bg-slate-800 border-slate-700 shadow-xl">
                  {services.map((service) => (
                    <DropdownMenuItem key={service.path} asChild>
                      <Link 
                        to={service.path}
                        className="text-white hover:text-orange-500 hover:bg-slate-700 px-3 py-3 cursor-pointer block border-b border-slate-700 last:border-b-0"
                      >
                        {service.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Link 
                to="/clients" 
                className={`hover:text-orange-500 transition-colors font-medium ${isActive('/clients') ? 'text-orange-500' : ''}`}
              >
                Clients
              </Link>
              <Link 
                to="/blog" 
                className={`hover:text-orange-500 transition-colors font-medium ${isActive('/blog') ? 'text-orange-500' : ''}`}
              >
                Blog
              </Link>
              <Link 
                to="/gallery" 
                className={`hover:text-orange-500 transition-colors font-medium ${isActive('/gallery') ? 'text-orange-500' : ''}`}
              >
                Gallery
              </Link>
              <Link 
                to="/contact" 
                className={`hover:text-orange-500 transition-colors font-medium ${isActive('/contact') ? 'text-orange-500' : ''}`}
              >
                Contact
              </Link>
            </div>

            {/* Hamburger Menu */}
            <div className="lg:flex">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="hover:bg-orange-500/20">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent className="bg-slate-900 border-slate-800 w-96">
                  <SheetHeader>
                    <SheetTitle className="text-left">
                      <div className="text-xl font-bold">
                        <span className="text-white">Firstman</span>
                        <span className="text-orange-500">Investigation</span>
                        <span className="text-orange-500 text-sm">.in</span>
                      </div>
                    </SheetTitle>
                  </SheetHeader>
                  
                  {/* Navigation Links */}
                  <div className="flex flex-col space-y-4 mt-8 mb-8">
                    <Link to="/" className="text-white hover:text-orange-500 transition-colors py-2 border-b border-slate-700">
                      Home
                    </Link>
                    <Link to="/about" className="text-white hover:text-orange-500 transition-colors py-2 border-b border-slate-700">
                      About Us
                    </Link>
                    <div className="py-2 border-b border-slate-700">
                      <div className="text-white mb-2 font-semibold">Services</div>
                      <div className="ml-4 space-y-2">
                        {services.map((service) => (
                          <Link 
                            key={service.path}
                            to={service.path}
                            className="block text-gray-300 hover:text-orange-500 transition-colors py-1 text-sm"
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <Link to="/clients" className="text-white hover:text-orange-500 transition-colors py-2 border-b border-slate-700">
                      Clients
                    </Link>
                    <Link to="/blog" className="text-white hover:text-orange-500 transition-colors py-2 border-b border-slate-700">
                      Blog
                    </Link>
                    <Link to="/gallery" className="text-white hover:text-orange-500 transition-colors py-2 border-b border-slate-700">
                      Gallery
                    </Link>
                    <Link to="/contact" className="text-white hover:text-orange-500 transition-colors py-2 border-b border-slate-700">
                      Contact
                    </Link>
                  </div>
                  
                  {/* Contact Form */}
                  <div className="mt-6 p-4 bg-slate-800 rounded-lg">
                    <h3 className="text-orange-500 font-semibold mb-4 text-lg">Get a Quote</h3>
                    <div className="space-y-4">
                      <input 
                        type="text" 
                        placeholder="Your Name" 
                        className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-white text-sm focus:border-orange-500 focus:outline-none"
                      />
                      <input 
                        type="email" 
                        placeholder="Email ID" 
                        className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-white text-sm focus:border-orange-500 focus:outline-none"
                      />
                      <input 
                        type="tel" 
                        placeholder="Phone Number" 
                        className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-white text-sm focus:border-orange-500 focus:outline-none"
                      />
                      <select className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-white text-sm focus:border-orange-500 focus:outline-none">
                        <option value="">Select Service</option>
                        {services.map((service) => (
                          <option key={service.path} value={service.name}>{service.name}</option>
                        ))}
                      </select>
                      <textarea 
                        placeholder="Description" 
                        rows={3}
                        className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-white text-sm focus:border-orange-500 focus:outline-none"
                      ></textarea>
                      <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 hover:scale-105 transition-all duration-300">
                        Submit Request
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Floating WhatsApp Chat */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center space-x-2"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="hidden md:block font-medium">Chat with us</span>
        </a>
      </div>
    </>
  );
};
