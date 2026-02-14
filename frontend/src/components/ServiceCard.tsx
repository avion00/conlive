import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export const ServiceCard = ({ service, index }: ServiceCardProps) => {
  const Icon = service.icon;
  const isDark = service.variant === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`relative group overflow-hidden rounded-xl ${
        isDark 
          ? "bg-dark text-dark-foreground" 
          : "bg-card border border-border"
      }`}
    >
      {/* Background number */}
      <span 
        className={`absolute bottom-4 right-6 text-[80px] font-bold leading-none ${
          isDark ? "text-white/5" : "text-muted/30"
        }`}
      >
        {service.number}
      </span>

      {/* Red corner accent for dark cards */}
      {isDark && (
        <div className="absolute top-0 right-0 w-0 h-0 border-t-[60px] border-r-[60px] border-t-primary border-r-transparent" />
      )}

      {/* Blue dot accent for light cards */}
      {!isDark && (
        <div className="absolute top-6 right-6 w-3 h-3 rounded-full bg-blue-500" />
      )}

      <div className="relative p-8 space-y-4 min-h-[200px]">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
          isDark ? "bg-primary/20" : "bg-primary/10"
        }`}>
          <Icon className={`w-7 h-7 ${isDark ? "text-primary" : "text-primary"}`} />
        </div>

        {/* Title */}
        <h3 className={`text-xl font-bold ${isDark ? "text-dark-foreground" : "text-foreground"}`}>
          {service.title}
        </h3>

        {/* Description */}
        <p className={`text-sm leading-relaxed ${isDark ? "text-dark-foreground/70" : "text-muted-foreground"}`}>
          {service.shortDescription}
        </p>

        {/* Read More Link */}
        <Link 
          to={`/services/${service.slug}`}
          className={`inline-flex items-center gap-2 text-sm font-semibold group/link ${
            isDark ? "text-primary" : "text-foreground"
          } hover:text-primary transition-colors`}
        >
          READ MORE
          <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Hover overlay */}
      <div className={`absolute inset-0 ${
        isDark ? "bg-white/5" : "bg-primary/5"
      } opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />
    </motion.div>
  );
};
