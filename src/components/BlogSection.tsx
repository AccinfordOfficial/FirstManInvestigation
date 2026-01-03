
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

export const BlogSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const blogPosts = [
    {
      title: "Corporate Fraud Investigation: What You Need to Know",
      excerpt: "Learn about the latest trends in corporate fraud and how professional investigators can help protect your business.",
      image: "/images/blogs/01.jpeg",
      author: "Rajesh Kumar",
      date: "Dec 15, 2024",
      category: "Corporate"
    },
    {
      title: "Employee Background Verification Best Practices",
      excerpt: "Comprehensive guide to conducting thorough employee background checks while maintaining legal compliance.",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=250&fit=crop",
      author: "Priya Sharma",
      date: "Dec 12, 2024",
      category: "Verification"
    },
    {
      title: "Digital Forensics in Modern Investigation",
      excerpt: "How digital forensics is revolutionizing the investigation process and helping solve complex cases.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop",
      author: "Amit Singh",
      date: "Dec 10, 2024",
      category: "Technology"
    }
  ];

  return (
    <section className="py-20 bg-slate-800" data-aos="fade-up">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 text-orange-500 text-sm font-semibold uppercase tracking-wider mb-4">
            <div className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-cyan-400"></div>
            <span>Latest News & Insights</span>
            <div className="w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-orange-500"></div>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Blog & <span className="text-orange-500">Articles</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Stay updated with the latest insights, trends, and news in the investigation industry
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card key={index} className="bg-slate-900 border-slate-700 hover:border-orange-500/50 transition-all duration-300 group overflow-hidden" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {post.category}
                </div>
              </div>
              
              <CardHeader className="space-y-4">
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                </div>
                <CardTitle className="text-white text-xl group-hover:text-orange-500 transition-colors">
                  {post.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <CardDescription className="text-gray-300 text-base">
                  {post.excerpt}
                </CardDescription>
                <Link to="/blog" className="inline-flex items-center text-orange-500 hover:text-orange-400 font-medium group">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/blog">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3">
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
