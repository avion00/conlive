import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroSpeaker from "@/assets/hero-speaker.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen bg-dark overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/30 to-transparent" />
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Red accent diagonal */}
      <div className="absolute top-0 right-0 w-2/5 h-full">
        <svg className="absolute top-0 right-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon fill="hsl(0, 78%, 50%)" fillOpacity="0.15" points="30,0 100,0 100,100 0,100" />
        </svg>
      </div>

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen pt-32 pb-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-dark-secondary/80 backdrop-blur-sm rounded-full px-4 py-2 border border-dark-secondary"
            >
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-dark-foreground/80 text-sm">Welcome to Conlive 2026</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
            >
              <span className="text-dark-foreground">Meet Our Business</span>
              <br />
              <span className="text-primary">Conference</span>
              <br />
              <span className="text-dark-foreground">Solution 2026.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-dark-foreground/70 text-lg max-w-lg"
            >
              Join thousands of industry leaders, innovators, and professionals at the 
              most anticipated business conference of the year. Discover new opportunities 
              and forge lasting connections.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Button className="bg-primary hover:bg-event-red-light text-dark-foreground font-bold px-8 py-6 text-lg group">
                Buy Tickets Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                className="border-dark-foreground/30 bg-light-foreground/30 text-dark-foreground/30 hover:bg-light-foreground/10 px-8 py-6 text-lg"
              >
                Learn More
              </Button>
            </motion.div>

            {/* Meta Badges */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6 pt-8"
            >
              <div className="flex items-center gap-3 bg-dark-secondary/50 rounded-lg px-4 py-3">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-dark-foreground/60 text-xs">Date</p>
                  <p className="text-dark-foreground font-semibold text-sm">25-27 January 2026</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-dark-secondary/50 rounded-lg px-4 py-3">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-dark-foreground/60 text-xs">Location</p>
                  <p className="text-dark-foreground font-semibold text-sm">New York, USA</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-dark-secondary/50 rounded-lg px-4 py-3">
                <Users className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-dark-foreground/60 text-xs">Attendees</p>
                  <p className="text-dark-foreground font-semibold text-sm">5000+ People</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Speaker Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-8 -right-8 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -left-8 w-56 h-56 bg-primary/10 rounded-full blur-2xl" />
              
              {/* Main Image */}
              <div className="relative z-10">
                <img
                  src={heroSpeaker}
                  alt="Conference Speaker"
                  className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl"
                />
                
                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-6 -left-6 bg-dark-foreground rounded-xl px-6 py-4 shadow-xl"
                >
                  <p className="text-dark text-2xl font-bold">27</p>
                  <p className="text-dark/70 text-sm">Jan 2026</p>
                </motion.div>

                {/* Mic decoration */}
                <motion.div
                  initial={{ opacity: 0, rotate: -20 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  transition={{ delay: 1 }}
                  className="absolute -top-4 -right-4 w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-lg"
                >
                  <span className="text-3xl">🎤</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
