
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Testimonials } from "@/components/Testimonials";
import AOS from "aos";
import "aos/dist/aos.css";

const Clients = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />
      
      <section className="py-20 pt-24 relative bg-[url('/images/clients_bg.jpeg')] bg-cover bg-center bg-no-repeat">
        <div className="container mx-auto px-4">
    <div className="text-center text-white" data-aos="fade-up">
      <h1 className="text-5xl font-bold mb-4">
        Our <span className="text-orange-400">Clients</span>
      </h1>
      <p className="text-xl text-gray-300 max-w-3xl mx-auto">
        Trusted by leading organizations across India
      </p>
    </div>
    </div>
      </section>

                <div className="mt-12 text-white space-y-8 max-w-4xl mx-auto text-center" data-aos="fade-up">
            <p className="text-lg text-gray-300">
              At <span className="text-cyan-400 font-semibold">Firstman Investigation</span>, we take pride in serving a diverse clientele, including corporate firms, legal professionals, insurance companies, government bodies, and private individuals. Our commitment to confidentiality, precision, and swift reporting has made us the preferred investigation partner across India.
            </p>

            <p className="text-lg text-gray-300">
              Our clients trust us with sensitive and critical assignments—ranging from employee background verification and fraud detection to asset tracing and surveillance. We bring professionalism, integrity, and discretion to every case we handle.
            </p>

            <p className="text-lg text-gray-300">
              With over <span className="font-bold text-white">15 years of experience</span>, a team of certified investigators, and cutting-edge tools, Firstman has delivered results for hundreds of clients with consistent success.
            </p>

            <p className="text-lg text-gray-300">
              Whether you're a startup or a Fortune 500 company, our tailored investigation services are designed to protect your reputation, secure your operations, and empower your decisions.
            </p>
          </div>


      <div data-aos="fade-up">
        <Testimonials />
      </div>

      <Footer />
    </div>
  );
};

export default Clients;
