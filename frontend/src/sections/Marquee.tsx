import { motion } from "framer-motion";

const marqueeItems = [
  "★ CONFERENCE",
  "★ BUSINESS SUMMIT",
  "★ NETWORKING",
  "★ INNOVATION",
  "★ LEADERSHIP",
  "★ TECHNOLOGY",
  "★ GROWTH",
  "★ SUCCESS",
];

export const Marquee = () => {
  return (
    <section className="py-6 bg-dark overflow-hidden">
      <div className="relative">
        <div className="flex marquee whitespace-nowrap">
          {/* Duplicate items for seamless loop */}
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
            <span
              key={index}
              className="text-dark-foreground/40 text-xl md:text-2xl font-bold uppercase tracking-widest mx-8"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
