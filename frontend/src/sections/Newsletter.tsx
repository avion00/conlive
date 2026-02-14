import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Newsletter = () => {
  return (
    <section className="py-16 bg-primary">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Left - Text */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-foreground">
              Sign Up For Our Newsletter
            </h2>
            <p className="text-dark-foreground/80 mt-2">
              Stay updated with the latest conference news and exclusive offers
            </p>
          </div>

          {/* Right - Form */}
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="bg-dark-foreground/10 border-dark-foreground/20 text-dark-foreground placeholder:text-dark-foreground/60 min-w-[300px] h-14"
            />
            <Button className="bg-dark hover:bg-dark-secondary text-dark-foreground font-semibold h-14 px-8 group">
              Subscribe
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
