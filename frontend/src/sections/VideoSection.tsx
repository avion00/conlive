import { useState } from "react";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import videoSection from "@/assets/video-section.jpg";

export const VideoSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="relative py-0">
      <div className="relative h-[500px] md:h-[600px] overflow-hidden">
        {/* Background Image */}
        <img
          src={videoSection}
          alt="Conference Event"
          className="w-full h-full object-cover"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-dark/60" />

        {/* Watermark Text */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
          <h2 className="text-[150px] md:text-[200px] font-extrabold text-dark-foreground/5 whitespace-nowrap tracking-tighter">
            WATCH VIDEO
          </h2>
        </div>

        {/* Play Button */}
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <motion.button
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", duration: 0.6 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 md:w-32 md:h-32 bg-primary rounded-full flex items-center justify-center group cursor-pointer shadow-2xl"
            >
              <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-30" />
              <Play className="w-10 h-10 md:w-14 md:h-14 text-dark-foreground fill-dark-foreground ml-2" />
            </motion.button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl p-0 bg-dark border-dark-secondary overflow-hidden">
            <div className="aspect-video bg-dark">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Conference Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};
