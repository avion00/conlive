import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import heroSpeaker from "@/assets/singer.png";
import { ZigzagDivider } from "@/components/ZigzagDivider";

interface EventHeroProps {
  title: string;
  breadcrumb: { label: string; href: string }[];
  speakerImage?: string;
}

export const EventHero = ({ title, breadcrumb, speakerImage }: EventHeroProps) => {
  return (
    <section className="relative min-h-[80vh] bg-dark overflow-hidden pt-20">
      {/* Background crowd image */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80"
          alt="Conference crowd"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Red angular overlay */}
      <div className="absolute bottom-0 right-0 w-1/2 h-full">
        <svg viewBox="0 0 500 400" className="absolute bottom-0 right-0 h-full w-auto">
          <polygon 
            points="150,400 500,400 500,0 250,0" 
            fill="hsl(var(--primary))" 
            opacity="0.9"
          />
        </svg>
      </div>

      {/* Globe decoration */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="absolute left-8 top-32 z-20"
      >
        <div className="relative w-28 h-28">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 opacity-80" />
          <div className="absolute inset-2 rounded-full border-2 border-white/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Globe className="w-12 h-12 text-white/80" />
          </div>
          {/* Grid lines */}
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white/20" />
            <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/20" />
          </div>
        </div>
      </motion.div>

      {/* Microphone decoration */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="absolute left-20 bottom-0 z-20"
      >
        <svg viewBox="0 0 100 150" className="w-20 h-32">
          <ellipse cx="50" cy="30" rx="25" ry="30" fill="#2a2a2a" />
          <rect x="45" y="60" width="10" height="60" fill="#3a3a3a" />
          <ellipse cx="50" cy="120" rx="20" ry="8" fill="#2a2a2a" />
          <ellipse cx="50" cy="30" rx="20" ry="25" fill="none" stroke="#4a4a4a" strokeWidth="1" />
        </svg>
      </motion.div>

      {/* Content */}
      <div className="relative z-30 section-container flex items-center min-h-[80vh] py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          {/* Page Title */}
          <h1 className="text-5xl md:text-6xl font-bold text-dark-foreground mb-4">
            {title}
          </h1>

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm">
            {breadcrumb.map((item, index) => (
              <span key={item.label} className="flex items-center gap-2">
                <a 
                  href={item.href}
                  className={`${
                    index === breadcrumb.length - 1 
                      ? "text-primary" 
                      : "text-dark-foreground/80 hover:text-dark-foreground"
                  } transition-colors`}
                >
                  {item.label}
                </a>
                {index < breadcrumb.length - 1 && (
                  <span className="text-dark-foreground/50">/</span>
                )}
              </span>
            ))}
          </nav>
        </motion.div>
      </div>

      {/* Speaker image */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="absolute right-[10%] bottom-0 z-20 hidden lg:block"
      >
        <img 
          src={speakerImage || heroSpeaker}
          alt="Speaker"
          className="h-[380px] w-auto object-contain object-bottom"
        />
      </motion.div>

      {/* Zigzag divider at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-40">
        <ZigzagDivider />
      </div>
    </section>
  );
};
