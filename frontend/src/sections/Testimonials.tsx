import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import testimonialImage from "@/assets/testimonial-image.jpg";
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
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Testimonial Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                Testimonials
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
                What People Say Conferences Clients Satisfaction Reviews
              </h2>
            </div>

            {/* Testimonial Card */}
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative bg-card p-8 rounded-2xl shadow-card"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/20" />
              
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                "{current.text}"
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={current.avatar}
                  alt={current.author}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-foreground">{current.author}</h4>
                  <p className="text-muted-foreground text-sm">{current.role}</p>
                </div>
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full border-border hover:bg-primary hover:text-dark-foreground hover:border-primary"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full border-border hover:bg-primary hover:text-dark-foreground hover:border-primary"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
              <span className="text-muted-foreground text-sm ml-2">
                {currentIndex + 1} / {testimonials.length}
              </span>
            </div>
          </motion.div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <img
                src={testimonialImage}
                alt="Happy Clients"
                className="w-full h-[500px] object-cover rounded-2xl shadow-xl"
              />
              
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/20 rounded-full blur-2xl" />
              
              {/* Floating stat */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-8 -left-8 bg-card p-6 rounded-2xl shadow-xl"
              >
                <p className="text-4xl font-bold text-primary">98%</p>
                <p className="text-muted-foreground text-sm">Client Satisfaction</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
