import { motion } from "framer-motion";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

const blogPosts = [
  {
    id: 1,
    image: blog1,
    category: "Conference",
    date: "Jan 15, 2026",
    author: "Admin",
    title: "Why Networking At Conferences Matters For Business",
    excerpt: "Discover proven strategies to maximize networking and learning opportunities at business conferences.",
  },
  {
    id: 2,
    image: blog2,
    category: "Business",
    date: "Jan 12, 2026",
    author: "Admin",
    title: "Learn How to Post Event Blog Conference",
    excerpt: "Stay ahead of the curve with insights into the most impactful business trends shaping the year.",
  },
  {
    id: 3,
    image: blog3,
    category: "Networking",
    date: "Jan 10, 2026",
    author: "Admin",
    title: "Digital Trending News Or Business Event Today",
    excerpt: "Learn the art of meaningful networking that leads to long-term professional partnerships.",
  },
];

export const AboutBlogSection = () => {
  return (
    <section className="py-20 bg-secondary/30" id="blog">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            ★ Blog Update News
          </span>
          <h2 className="text-4xl font-bold text-foreground mt-4">
            Latest Our Blog Update Conference Articles & From News
          </h2>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-card border-0 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden group h-full hover:-translate-y-2">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-primary text-dark-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>

                <CardContent className="p-6 space-y-4">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-muted-foreground text-sm">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-primary" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4 text-primary" />
                      {post.author}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Read More */}
                  <Button 
                    variant="ghost" 
                    className="p-0 h-auto text-primary hover:text-event-red-light hover:bg-transparent group/btn"
                  >
                    Read More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
