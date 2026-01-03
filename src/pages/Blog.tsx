
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const Blog = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const blogPosts = [
    {
      title: "Latest Trends in Corporate Investigation",
      excerpt: "Exploring the evolving landscape of corporate investigation in the digital age.",
      date: "December 15, 2024",
      image: "/images/Corporate.jpeg"
    },
    {
      title: "Digital Forensics: Best Practices for Evidence Collection",
      excerpt: "A comprehensive guide to digital forensics and maintaining chain of custody.",
      date: "December 10, 2024",
      image: "/images/blogs/01.jpeg"
    },
    {
      title: "Insurance Fraud Detection: Modern Techniques",
      excerpt: "How advanced investigation techniques are revolutionizing fraud detection.",
      date: "December 5, 2024",
      image: "/images/Cybercrime.jpeg"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />
      
      <section className="py-20 pt-24 relative bg-[url('/images/blogs_bg.png')] bg-cover bg-center bg-no-repeat">
        <div className="container mx-auto px-4">
          <div className="text-center text-white" data-aos="fade-up">
            <h1 className="text-5xl font-bold mb-4">
              INVESTIGATION <span className="text-orange-400">Insights</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Latest insights, trends, and expert knowledge from the investigation industry
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div key={index} className="bg-slate-900 rounded-xl overflow-hidden" data-aos="fade-up" data-aos-delay={index * 100}>
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="text-orange-400 text-sm mb-2">{post.date}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{post.title}</h3>
                  <p className="text-gray-300 mb-4">{post.excerpt}</p>
                  <Button variant="outline" className="border-orange-400 text-black-400 bg-orange-500 hover:bg-orange-400 hover:text-slate-900">
                    Read More
                  </Button>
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

export default Blog;
