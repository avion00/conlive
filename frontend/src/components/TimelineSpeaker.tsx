import { motion } from "framer-motion";
import type { EventSpeaker } from "@/data/events";

interface TimelineSpeakerProps {
  speaker: EventSpeaker;
  position: "left" | "right";
  index: number;
}

export const TimelineSpeaker = ({ speaker, position, index }: TimelineSpeakerProps) => {
  const isLeft = position === "left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 + 0.2 }}
      className={`flex items-center gap-3 ${isLeft ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Speaker Info */}
      <div className={`${isLeft ? "text-right" : "text-left"}`}>
        <h4 className="font-semibold text-foreground text-sm">{speaker.name}</h4>
        <p className="text-muted-foreground text-xs">{speaker.role}</p>
      </div>

      {/* Avatar */}
      <div className="relative">
        <img
          src={speaker.avatar}
          alt={speaker.name}
          className="w-12 h-12 rounded-full object-cover border-2 border-background shadow-md"
        />
        {/* Red dot indicator */}
        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-primary rounded-full border-2 border-background" />
      </div>
    </motion.div>
  );
};
