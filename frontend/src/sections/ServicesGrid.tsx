import { motion } from "framer-motion";
import { Rocket } from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/services";

export const ServicesGrid = () => {
  return (
    <section className="py-20 bg-background">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
            <Rocket className="w-4 h-4 text-primary" />
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Our Best Service
            </span>
            <Rocket className="w-4 h-4 text-primary" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            We Provide Best Service This
            <br />
            Conference Organizers
          </h2>
        </motion.div>

        {/* Services Grid - 2x2 layout */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
