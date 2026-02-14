import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Event } from "@/data/events";

interface TimelineEventCardProps {
  event: Event;
  index: number;
}

export const TimelineEventCard = ({ event, index }: TimelineEventCardProps) => {
  const isLeft = event.position === "left";

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`relative bg-background border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow max-w-md ${
        isLeft ? "mr-auto" : "ml-auto"
      }`}
    >
      {/* Meta Badges */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Badge variant="outline" className="flex items-center gap-1 text-xs font-normal">
          <Clock className="w-3 h-3 text-primary" />
          {event.time}
        </Badge>
        <Badge variant="secondary" className="flex items-center gap-1 text-xs font-normal bg-primary/10 text-primary">
          <MapPin className="w-3 h-3" />
          {event.location}
        </Badge>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-foreground mb-3 leading-tight">
        {event.title}
      </h3>

      {/* Description */}
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
        {event.shortDescription}
      </p>

      {/* CTA Button */}
      <Link to={`/events/${event.slug}`}>
        <Button 
          size="sm" 
          className="bg-primary hover:bg-primary/90 text-dark-foreground font-semibold group"
        >
          REGISTER NOW
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </Link>
    </motion.div>
  );
};
