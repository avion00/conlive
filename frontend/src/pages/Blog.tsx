import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, MessageCircle, Calendar, ArrowRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/sections/Navbar";
import { EventHero } from "@/sections/EventHero";
import speakerImage from "@/assets/blog.png";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { blogPosts, categories, tags, getRecentPosts } from "@/data/blog";

const Blog = () => {
  const recentPosts = getRecentPosts(undefined, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <EventHero 
        title="Blog Page"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "BLOG PAGE", href: "/blog" }
        ]}
        speakerImage={speakerImage}
      />
      
      {/* Blog Content */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content - Blog Posts */}
            <div className="lg:col-span-2 space-y-8">
              {blogPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-background border border-border rounded-xl overflow-hidden group"
                >
                  {/* Image */}
                  <Link to={`/blog/${post.slug}`} className="block relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute bottom-4 left-4 bg-primary text-dark-foreground">
                      {post.category}
                    </Badge>
                  </Link>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        By: {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        Comments ({post.comments})
                      </span>
                    </div>

                    {/* Title */}
                    <Link to={`/blog/${post.slug}`}>
                      <h2 className="text-xl font-bold text-foreground mb-3 hover:text-primary transition-colors">
                        {post.title}
                      </h2>
                    </Link>

                    {/* Excerpt */}
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Read More */}
                    <Link to={`/blog/${post.slug}`}>
                      <Button className="bg-primary hover:bg-primary/90 text-dark-foreground font-semibold group/btn">
                        LEARN MORE
                        <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </motion.article>
              ))}

              {/* Pagination */}
              <div className="flex items-center gap-2 pt-8">
                <Button variant="outline" size="icon" className="bg-primary text-dark-foreground border-primary">
                  01
                </Button>
                <Button variant="outline" size="icon">
                  02
                </Button>
                <Button variant="ghost" size="icon">
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Search */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-secondary/30 rounded-xl border border-border p-6"
              >
                <div className="relative">
                  <Input
                    placeholder="Search..."
                    className="pr-10"
                  />
                  <Button size="icon" className="absolute right-0 top-0 bg-primary text-dark-foreground rounded-l-none">
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>

              {/* Categories */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-secondary/30 rounded-xl border border-border p-6"
              >
                <h3 className="text-lg font-bold text-foreground mb-4">Categories</h3>
                <ul className="space-y-3">
                  {categories.map((category, index) => (
                    <li key={index} className="flex items-center justify-between">
                      <a
                        href="#"
                        className={`flex items-center gap-2 text-sm hover:text-primary transition-colors ${
                          category.active ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        <ArrowRight className="w-3 h-3" />
                        {category.name}
                      </a>
                      <span className={`text-xs ${category.active ? "text-primary" : "text-muted-foreground"}`}>
                        ({category.count.toString().padStart(2, '0')})
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Tags */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-secondary/30 rounded-xl border border-border p-6"
              >
                <h3 className="text-lg font-bold text-foreground mb-4">Tag</h3>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant={index === 1 ? "default" : "outline"}
                      className={index === 1 ? "bg-primary text-dark-foreground" : ""}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </motion.div>

              {/* Recent Posts */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-secondary/30 rounded-xl border border-border p-6"
              >
                <h3 className="text-lg font-bold text-foreground mb-4">Recent Post</h3>
                <div className="space-y-4">
                  {recentPosts.map((post) => (
                    <Link key={post.id} to={`/blog/${post.slug}`} className="flex gap-3 group">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </div>
                        <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                          We play chimney pot Chip bonne.
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default Blog;
