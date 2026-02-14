import { motion } from "framer-motion";
import { Award, Users, Clock, Headphones, Target, Shield } from "lucide-react";

const valueProps = [
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized globally for excellence",
  },
  {
    icon: Users,
    title: "Expert Speakers",
    description: "Industry-leading professionals",
  },
  {
    icon: Clock,
    title: "Flexible Schedule",
    description: "Sessions that fit your time",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Always here to help you",
  },
  {
    icon: Target,
    title: "Goal Oriented",
    description: "Results-driven approach",
  },
  {
    icon: Shield,
    title: "Trusted Platform",
    description: "Secure and reliable service",
  },
];

export const ValueProps = () => {
  return (
    <section className="py-16 bg-background">
      <div className="section-container">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {valueProps.map((prop, index) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                <prop.icon className="w-7 h-7 text-primary group-hover:text-dark-foreground transition-colors" />
              </div>
              <h3 className="font-bold text-foreground mb-1">{prop.title}</h3>
              <p className="text-muted-foreground text-sm">{prop.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
