import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import featuredEvent from "@/assets/featured-event.jpg";

export const FeaturedEvent = () => {
  return (
    <section className="py-20 bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-8 items-center"
        >
          {/* Image Side */}
          <div className="relative group">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={featuredEvent}
                alt="Digital Executive Conference"
                className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            {/* Date Badge */}
            <div className="absolute top-6 left-6 bg-primary text-dark-foreground px-4 py-3 rounded-lg shadow-lg">
              <p className="text-2xl font-bold">27</p>
              <p className="text-sm">Jan</p>
            </div>
            {/* Speaker avatar */}
            <div className="absolute bottom-6 right-6 flex items-center gap-3 bg-dark/80 backdrop-blur-sm rounded-full pl-2 pr-4 py-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-dark-foreground font-bold">JD</span>
              </div>
              <div>
                <p className="text-dark-foreground text-sm font-medium">John Davidson</p>
                <p className="text-dark-foreground/60 text-xs">Keynote Speaker</p>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                Featured Event
              </span>
              <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                25-27 Jan 2026
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Digital Executive Conference The Advice About Business
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              Join us for an immersive experience where industry leaders share their insights 
              on digital transformation, business strategy, and leadership excellence. 
              This exclusive conference brings together the brightest minds in business.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button className="bg-primary hover:bg-event-red-light text-dark-foreground font-semibold px-6 group">
                View Details
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="border-border hover:bg-secondary hover:text-light-foreground">
                Register Now
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
