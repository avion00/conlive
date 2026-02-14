import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, MessageCircle, Calendar, ArrowRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/sections/Navbar";
import { EventHero } from "@/sections/EventHero";
import speakerImage from "@/assets/speaker-marylou.jpg";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { getBlogBySlug, categories, tags, getRecentPosts } from "@/data/blog";

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogBySlug(slug) : undefined;
  const recentPosts = getRecentPosts(slug, 3);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <EventHero 
        title="Blog Details"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "BLOG DETAILS PAGE", href: `/blog/${slug}` }
        ]}
        speakerImage={speakerImage}
      />
      
      {/* Blog Detail Content */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {/* Featured Image */}
                <div className="rounded-xl overflow-hidden mb-6">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <Badge className="bg-primary text-dark-foreground">{post.category}</Badge>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <img src={post.authorAvatar} alt={post.author} className="w-6 h-6 rounded-full" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MessageCircle className="w-4 h-4" />
                    Comment ({post.comments})
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                </div>

                {/* Title */}
                <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  {post.title}
                </h1>

                {/* Content */}
                {post.content.map((paragraph, index) => (
                  <p key={index} className="text-muted-foreground leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}

                {/* Tags and Categories */}
                <div className="flex flex-wrap items-center gap-4 py-6 border-t border-border mt-8">
                  <span className="text-foreground font-medium">Tags:</span>
                  {post.tags.slice(0, 2).map((tag, index) => (
                    <Badge key={index} variant="outline">{tag}</Badge>
                  ))}
                  <span className="text-foreground font-medium ml-4">Categories:</span>
                  {post.tags.slice(2).map((tag, index) => (
                    <Badge 
                      key={index} 
                      variant={index === 0 ? "default" : "outline"}
                      className={index === 0 ? "bg-primary text-dark-foreground" : ""}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </motion.article>

              {/* Comments Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-bold text-foreground mb-6">
                  Comments ({post.comments_list.length})
                </h3>
                
                <div className="space-y-6">
                  {post.comments_list.map((comment) => (
                    <div key={comment.id} className="flex gap-4 pb-6 border-b border-border">
                      <img
                        src={comment.avatar}
                        alt={comment.author}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-foreground">{comment.author}</h4>
                          <a href="#" className="text-primary text-sm hover:underline">Reply</a>
                        </div>
                        <p className="text-muted-foreground text-sm mb-2">{comment.content}</p>
                        <span className="text-xs text-muted-foreground">{comment.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Leave a Comment Form */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-bold text-foreground mb-6">Leave a Comment</h3>
                
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input placeholder="Your Name" />
                    <Input placeholder="Your Email" type="email" />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input placeholder="Your Phone" />
                    <Input placeholder="Select Category" />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input placeholder="Office address" />
                    <Input placeholder="Select Date" type="date" />
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-dark-foreground font-semibold group">
                    SEND REQUEST
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </motion.div>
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
                  <Input placeholder="Search..." className="pr-10" />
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
                      <a href="#" className={`flex items-center gap-2 text-sm hover:text-primary transition-colors ${category.active ? "text-primary" : "text-muted-foreground"}`}>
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
                    <Badge key={index} variant={index === 1 ? "default" : "outline"} className={index === 1 ? "bg-primary text-dark-foreground" : ""}>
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
                  {recentPosts.map((recentPost) => (
                    <Link key={recentPost.id} to={`/blog/${recentPost.slug}`} className="flex gap-3 group">
                      <img src={recentPost.image} alt={recentPost.title} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                          <Calendar className="w-3 h-3" />
                          {recentPost.date}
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

export default BlogDetail;
