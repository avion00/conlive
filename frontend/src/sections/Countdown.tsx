import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const targetDate = new Date("2026-01-25T00:00:00");

const CountdownBox = ({ value, label }: { value: number; label: string }) => (
  <div className="text-center">
    <div className="w-20 h-20 md:w-24 md:h-24 bg-dark-foreground/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-2 border border-dark-foreground/20">
      <span className="text-3xl md:text-4xl font-bold text-dark-foreground">{String(value).padStart(2, '0')}</span>
    </div>
    <span className="text-dark-foreground/70 text-sm uppercase tracking-wider">{label}</span>
  </div>
);

export const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Gradient Background */}
      <div 
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, hsl(30, 80%, 55%) 0%, hsl(0, 78%, 50%) 50%, hsl(280, 60%, 50%) 100%)",
        }}
      />

      {/* Decorative circles */}
      <div className="absolute top-10 right-10 w-40 h-40 bg-dark-foreground/10 rounded-full blur-xl" />
      <div className="absolute bottom-10 left-10 w-60 h-60 bg-dark-foreground/5 rounded-full blur-2xl" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Countdown */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <span className="text-dark-foreground/80 text-sm uppercase tracking-wider font-medium">
                Event Starts In
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-dark-foreground mt-2">
                Get Conferences 2026 With Event Conference
              </h2>
            </div>

            {/* Countdown Boxes */}
            <div className="flex gap-4 md:gap-6">
              <CountdownBox value={timeLeft.days} label="Days" />
              <CountdownBox value={timeLeft.hours} label="Hours" />
              <CountdownBox value={timeLeft.minutes} label="Mins" />
              <CountdownBox value={timeLeft.seconds} label="Secs" />
            </div>

            {/* Event Info */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-dark-foreground/90">
                <Calendar className="w-5 h-5" />
                <span>25 January 2026</span>
              </div>
              <div className="flex items-center gap-2 text-dark-foreground/90">
                <MapPin className="w-5 h-5" />
                <span>New York, USA</span>
              </div>
            </div>

            <Button className="bg-dark text-dark-foreground hover:bg-dark-secondary font-semibold px-8 py-6 text-lg group">
              Register Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Right - Stats or Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-dark-foreground/10 backdrop-blur-sm rounded-3xl p-8 border border-dark-foreground/20">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "5000+", label: "Attendees" },
                  { value: "50+", label: "Speakers" },
                  { value: "30+", label: "Workshops" },
                  { value: "3", label: "Days" },
                ].map((stat, index) => (
                  <div key={index} className="text-center p-6 bg-dark-foreground/5 rounded-2xl">
                    <p className="text-4xl font-bold text-dark-foreground">{stat.value}</p>
                    <p className="text-dark-foreground/70 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
