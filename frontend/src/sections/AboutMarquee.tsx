import { Music2, Globe, Mic2, Trophy, Users, Sparkles } from "lucide-react";

const marqueeItems = [
  { text: "MARKETING", icon: TrendingUp },
  { text: "# CONFERENCE", icon: Mic2 },
  { text: "# BUSINESS", icon: Globe },
  { text: "# CONFERENCE", icon: Trophy },
  { text: "# LEADERSHIP", icon: Users },
];

import { TrendingUp } from "lucide-react";

export const AboutMarquee = () => {
  return (
    <section className="py-4 bg-primary overflow-hidden">
      <div className="relative">
        {/* First row - scrolling left */}
        <div className="flex marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
            <span
              key={`row1-${index}`}
              className="text-dark-foreground text-lg md:text-xl font-bold uppercase tracking-widest mx-8 flex items-center gap-2"
            >
              <item.icon className="w-5 h-5" />
              {item.text}
            </span>
          ))}
        </div>
      </div>
      
      {/* Second row - different background */}
      <div className="py-4 bg-dark mt-4 overflow-hidden">
        <div className="relative">
          <div className="flex whitespace-nowrap" style={{ animation: "marquee 40s linear infinite reverse" }}>
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
              <span
                key={`row2-${index}`}
                className="text-dark-foreground/60 text-lg md:text-xl font-bold uppercase tracking-widest mx-8 flex items-center gap-2"
              >
                <item.icon className="w-5 h-5" />
                {item.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
