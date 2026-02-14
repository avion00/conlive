import { motion } from "framer-motion";
import { Check, ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutSpeaker from "@/assets/about-speaker.jpg";

const bulletPoints = [
  "We build stronger and lasting relationships",
  "Accelerate your professional growth",
  "Connecting industry leaders worldwide",
  "Innovative solutions for modern businesses",
];

export const AboutIntro = () => {
  return (
    <section className="py-20 bg-background">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image with Badge */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={aboutSpeaker}
                  alt="Conference Speaker"
                  className="w-full h-[500px] object-cover object-top"
                />
                
                {/* Discount Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="absolute top-6 left-6 bg-primary text-dark-foreground w-20 h-20 rounded-xl flex flex-col items-center justify-center shadow-lg"
                >
                  <span className="text-2xl font-bold">37+</span>
                  <span className="text-xs uppercase">Years</span>
                </motion.div>
              </div>

              {/* Play Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                className="absolute bottom-6 right-6 w-16 h-16 bg-dark-foreground rounded-full flex items-center justify-center shadow-xl hover:bg-primary transition-colors group"
              >
                <Play className="w-6 h-6 text-dark fill-dark group-hover:text-dark-foreground group-hover:fill-dark-foreground" />
              </motion.button>

              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              ★ What We Say & Conference
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Digital Evolution Conference This Advice About Business.
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              Our conferences bring together the brightest minds in business, 
              technology, and innovation. We create immersive experiences that 
              inspire transformation and drive meaningful connections across 
              industries worldwide.
            </p>

            {/* Bullet Points */}
            <ul className="space-y-4">
              {bulletPoints.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-dark-foreground" />
                  </div>
                  <span className="text-foreground font-medium">{point}</span>
                </motion.li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="pt-4">
              <Button className="bg-primary hover:bg-event-red-light text-dark-foreground font-semibold px-8 py-6 text-base group">
                Learn More
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
