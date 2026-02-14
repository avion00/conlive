import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Filter, Grid, LayoutGrid, Image, Video } from "lucide-react";
import { Navbar } from "@/sections/Navbar";
import { EventHero } from "@/sections/EventHero";
import speakerImage from "@/assets/contact.png";
import { Footer } from "@/sections/Footer";
import { GalleryCard } from "@/components/GalleryCard";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import {
  galleryItems,
  galleryEvents,
  getFilteredGallery,
  getFeaturedItems,
  getRecentItems,
  GalleryItem,
} from "@/data/gallery";

type ViewMode = "grid" | "masonry";
type MediaFilter = "all" | "image" | "video";

const Gallery = () => {
  const [selectedEvent, setSelectedEvent] = useState("all");
  const [viewMode, setViewMode] = useState<ViewMode>("masonry");
  const [mediaFilter, setMediaFilter] = useState<MediaFilter>("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems = useMemo(() => {
    let items = getFilteredGallery(selectedEvent);
    if (mediaFilter !== "all") {
      items = items.filter((item) => item.type === mediaFilter);
    }
    return items;
  }, [selectedEvent, mediaFilter]);

  const featuredItems = getFeaturedItems();
  const recentItems = getRecentItems(6);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <EventHero 
        title="Gallery Page"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "GALLERY", href: "/gallery" }
        ]}
        speakerImage={speakerImage}
      />

      {/* Featured Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-10"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Featured <span className="text-primary">Highlights</span>
              </h2>
              <p className="text-gray-500 mt-2">
                Our most memorable captures
              </p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredItems.slice(0, 3).map((item, index) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={index}
                onClick={() => {
                  const globalIndex = galleryItems.findIndex((i) => i.id === item.id);
                  setSelectedEvent("all");
                  setMediaFilter("all");
                  openLightbox(globalIndex);
                }}
                size={index === 0 ? "large" : "normal"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-white sticky top-20 z-30 border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Event Filter */}
            <div className="flex items-center gap-3 flex-wrap justify-center">
              <Filter className="w-5 h-5 text-primary" />
              {galleryEvents.map((event) => (
                <button
                  key={event.slug}
                  onClick={() => setSelectedEvent(event.slug)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedEvent === event.slug
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900"
                  }`}
                >
                  {event.name}
                </button>
              ))}
            </div>

            {/* View Controls */}
            <div className="flex items-center gap-4">
              {/* Media Type Filter */}
              <div className="flex items-center bg-gray-100 rounded-full p-1">
                <button
                  onClick={() => setMediaFilter("all")}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                    mediaFilter === "all"
                      ? "bg-primary text-white"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setMediaFilter("image")}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                    mediaFilter === "image"
                      ? "bg-primary text-white"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Image className="w-4 h-4" />
                  Photos
                </button>
                <button
                  onClick={() => setMediaFilter("video")}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                    mediaFilter === "video"
                      ? "bg-primary text-white"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Video className="w-4 h-4" />
                  Videos
                </button>
              </div>

              {/* View Mode */}
              <div className="flex items-center bg-gray-100 rounded-full p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-full transition-all ${
                    viewMode === "grid"
                      ? "bg-primary text-white"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("masonry")}
                  className={`p-2 rounded-full transition-all ${
                    viewMode === "masonry"
                      ? "bg-primary text-white"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Gallery */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <p className="text-gray-500">
              Showing <span className="text-primary font-semibold">{filteredItems.length}</span> items
            </p>
          </motion.div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Image className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                No items found
              </h3>
              <p className="text-gray-500">
                Try adjusting your filters to find what you're looking for.
              </p>
            </div>
          ) : (
            <div
              className={
                viewMode === "masonry"
                  ? "columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
                  : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
              }
            >
              {filteredItems.map((item, index) => (
                <div key={item.id} className={viewMode === "masonry" ? "break-inside-avoid" : ""}>
                  <GalleryCard
                    item={item}
                    index={index}
                    onClick={() => openLightbox(index)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recent Events Gallery */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">
              Latest Captures
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Recent Event <span className="text-primary">Gallery</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Fresh moments from our latest events and conferences
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {recentItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => {
                  const globalIndex = filteredItems.findIndex((i) => i.id === item.id);
                  if (globalIndex !== -1) openLightbox(globalIndex);
                }}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer group relative shadow-md"
              >
                <img
                  src={item.type === "video" ? item.thumbnail : item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <Image className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-3xl p-12 text-center relative overflow-hidden border border-primary/10"
          >
            <div className="absolute inset-0 bg-[url('/src/assets/event-audience.jpg')] bg-cover bg-center opacity-5" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Want to Be Part of Our Next Event?
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto mb-8">
                Join us at our upcoming conferences and create memorable moments together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/events"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-colors"
                >
                  View Upcoming Events
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gray-100 text-gray-900 font-semibold rounded-full hover:bg-gray-200 transition-colors"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* Lightbox */}
      <GalleryLightbox
        items={filteredItems}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </div>
  );
};

export default Gallery;
