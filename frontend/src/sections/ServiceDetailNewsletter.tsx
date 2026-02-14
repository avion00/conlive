import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const ServiceDetailNewsletter = () => {
  return (
    <section className="py-12 bg-primary">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Left - Icon and Text */}
          <div className="flex items-center gap-6">
            {/* Newsletter Icon Box */}
            <div className="w-20 h-20 bg-white/10 border-2 border-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <div className="relative">
                <div className="w-10 h-8 border-2 border-dark-foreground rounded-sm" />
                <Mail className="w-5 h-5 text-dark-foreground absolute -bottom-1 -right-1" />
              </div>
            </div>
            
            <div className="text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-dark-foreground">
                Sign Up For Our
              </h2>
              <h3 className="text-2xl md:text-3xl font-bold text-dark-foreground">
                Newsletter
              </h3>
            </div>
          </div>

          {/* Right - Form */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Input
              type="email"
              placeholder="Your email address"
              className="bg-white/10 border-white/20 text-dark-foreground placeholder:text-dark-foreground/60 min-w-[280px] h-12 rounded-full px-6"
            />
            <Button className="bg-dark hover:bg-dark-secondary text-dark-foreground font-semibold h-12 px-8 rounded-full group">
              SEND REQUEST
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
