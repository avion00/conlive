import { motion } from "framer-motion";
import { Play, Maximize2 } from "lucide-react";
import { GalleryItem } from "@/data/gallery";

interface GalleryCardProps {
  item: GalleryItem;
  index: number;
  onClick: () => void;
  size?: "normal" | "large";
}

export const GalleryCard = ({ item, index, onClick, size = "normal" }: GalleryCardProps) => {
  const imageSrc = item.type === "video" ? item.thumbnail : item.src;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl cursor-pointer ${
        size === "large" ? "row-span-2 col-span-2" : ""
      }`}
    >
      <div className={`relative ${size === "large" ? "h-full min-h-[400px]" : "aspect-square"}`}>
        <img
          src={imageSrc}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Video Icon */}
        {item.type === "video" && (
          <div className="absolute top-4 left-4 w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Play className="w-5 h-5 text-dark fill-dark ml-0.5" />
          </div>
        )}

        {/* Hover Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.div
            initial={{ y: 20 }}
            whileHover={{ y: 0 }}
            className="flex items-center justify-between"
          >
            <div>
              <h3 className="text-dark-foreground font-semibold text-lg">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm">{item.event}</p>
            </div>
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Maximize2 className="w-5 h-5 text-dark" />
            </div>
          </motion.div>
        </div>

        {/* Featured Badge */}
        {item.featured && (
          <div className="absolute top-4 right-4 bg-primary text-dark text-xs font-bold px-3 py-1 rounded-full">
            FEATURED
          </div>
        )}
      </div>
    </motion.div>
  );
};
