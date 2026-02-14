import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const ServiceNewsletter = () => {
  return (
    <section className="py-12 bg-primary relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,white_1px,transparent_1px)] bg-[size:30px_30px]" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Left - Icon + Text */}
          <div className="flex items-center gap-6">
            {/* Newsletter Icon */}
            <div className="w-20 h-20 bg-dark/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Mail className="w-10 h-10 text-dark-foreground" />
            </div>
            
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-dark-foreground">
                Sign Up For Our
              </h2>
              <h2 className="text-2xl md:text-3xl font-bold text-dark-foreground">
                Newsletter
              </h2>
            </div>
          </div>

          {/* Right - Form */}
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-white/90 border-0 text-dark placeholder:text-dark/50 min-w-[300px] h-12 pr-4 pl-4 rounded-md"
              />
            </div>
            <Button className="bg-dark hover:bg-dark-secondary text-dark-foreground font-semibold h-12 px-6 group rounded-md">
              SEND REQUEST
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
