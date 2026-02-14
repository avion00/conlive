import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote, Sparkles, Award, Users, TrendingUp } from "lucide-react";
import speaker1 from "@/assets/speaker-1.jpg";
import speaker2 from "@/assets/speaker-2.jpg";
import speaker3 from "@/assets/speaker-3.jpg";

const testimonials = [
  {
    id: 1,
    text: "This conference exceeded all my expectations. The speakers were world-class, the networking opportunities were invaluable, and I left with actionable insights that transformed my business approach.",
    author: "Mark Thompson",
    role: "CEO, TechStart Inc.",
    avatar: speaker1,
    rating: 5,
  },
  {
    id: 2,
    text: "An absolutely phenomenal experience! The organization was impeccable, and the content was incredibly relevant to today's business challenges. I've already registered for next year.",
    author: "Jennifer Lee",
    role: "Marketing Director, Global Corp",
    avatar: speaker2,
    rating: 5,
  },
  {
    id: 3,
    text: "The best investment I've made in my professional development. The connections I made at this conference have opened doors I never thought possible.",
    author: "Robert Garcia",
    role: "Entrepreneur & Investor",
    avatar: speaker3,
    rating: 5,
  },
  {
    id: 4,
    text: "Incredible value and networking opportunities. The caliber of speakers and attendees made this an unforgettable experience for our entire team.",
    author: "Sarah Chen",
    role: "VP of Operations, InnovateCo",
    avatar: speaker1,
    rating: 5,
  },
  {
    id: 5,
    text: "A game-changing event that redefined how I approach leadership. The insights gained here have been instrumental in our company's growth trajectory.",
    author: "David Kim",
    role: "Founder, NextGen Solutions",
    avatar: speaker2,
    rating: 5,
  },
  {
    id: 6,
    text: "Outstanding organization and world-class content. Every session was packed with actionable strategies that we've already started implementing.",
    author: "Emily Watson",
    role: "COO, Digital Dynamics",
    avatar: speaker3,
    rating: 5,
  },
];

const stats = [
  { icon: Users, value: "10,000+", label: "Happy Attendees" },
  { icon: Award, value: "98%", label: "Satisfaction Rate" },
  { icon: TrendingUp, value: "4.9/5", label: "Average Rating" },
];

export const AboutTestimonials = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const totalPages = Math.ceil(testimonials.length / 3);

  const scrollToPage = (page: number) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.scrollWidth / testimonials.length;
      scrollRef.current.scrollTo({
        left: page * cardWidth * 3,
        behavior: 'smooth'
      });
    }
    setCurrentPage(page);
  };

  const nextPage = () => {
    const next = (currentPage + 1) % totalPages;
    scrollToPage(next);
  };

  const prevPage = () => {
    const prev = (currentPage - 1 + totalPages) % totalPages;
    scrollToPage(prev);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextPage();
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, currentPage]);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a]" />
      
      {/* Animated Gradient Bubbles */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Client Testimonials
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Trusted by
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-red-400 to-orange-400">
              Industry Leaders
            </span>
          </h2>
          
          <p className="text-white/50 text-lg mt-6 max-w-xl mx-auto">
            Hear what our attendees have to say about their transformative experiences at our conferences.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto mb-16"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-white/40 text-xs md:text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Testimonials Carousel */}
        <div 
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Gradient Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
          
          {/* Scrollable Container */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex-shrink-0 w-[calc(100%-2rem)] md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1rem)] snap-start"
              >
                <div className="relative bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10 h-full group hover:border-primary/30 transition-all duration-300">
                  {/* Decorative blob */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Quote Icon */}
                  <div className="absolute top-4 right-4">
                    <Quote className="w-10 h-10 text-primary/10" />
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>

                  {/* Quote Text */}
                  <blockquote className="text-white/80 text-sm md:text-base leading-relaxed mb-6 line-clamp-4">
                    "{testimonial.text}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="relative">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.author}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-md flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm">{testimonial.author}</h4>
                      <p className="text-white/40 text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-10">
          {/* Prev Button */}
          <button
            onClick={prevPage}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-primary hover:border-primary hover:text-white transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          {/* Progress Dots */}
          <div className="flex items-center gap-3">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToPage(index)}
                className="relative group"
              >
                <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentPage 
                    ? "bg-primary w-8" 
                    : "bg-white/20 hover:bg-white/40"
                }`} />
              </button>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={nextPage}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-primary hover:border-primary hover:text-white transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Verified Reviews Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-3 mt-8"
        >
          <div className="flex -space-x-2">
            {testimonials.slice(0, 4).map((t, i) => (
              <img
                key={i}
                src={t.avatar}
                alt={t.author}
                className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] object-cover"
              />
            ))}
          </div>
          <p className="text-white/40 text-sm">
            <span className="text-white font-semibold">500+</span> verified reviews
          </p>
        </motion.div>
      </div>
    </section>
  );
};
