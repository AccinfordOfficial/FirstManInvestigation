
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";

const Gallery = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const galleryItems = [
    {
      title: "Corporate Investigation",
      image: "/images/gallery/1.jpeg"
    },
    {
      title: "Digital Forensics",
      image: "/images/gallery/2.jpeg"
    },
    {
      title: "Evidence Collection",
      image: "/images/gallery/3.jpeg"
    },
    {
      title: "Field Investigation",
      image: "/images/gallery/4.jpeg"
    },
    {
      title: "Background Verification",
      image: "/images/gallery/5.jpeg"
    },
    {
      title: "Surveillance Operations",
      image: "/images/gallery/6.jpeg"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />
      
      <section className="py-20 pt-24 relative bg-[url('/images/gallery_bg.png')] bg-cover bg-center bg-no-repeat">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <h1 className="text-5xl font-bold mb-4">
             Our Investigation <span className="text-orange-500">GALLERY</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore our professional investigation work through images and videos
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <div key={index} className="relative group overflow-hidden rounded-xl" data-aos="fade-up" data-aos-delay={index * 100}>
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <h3 className="text-white text-xl font-bold">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
