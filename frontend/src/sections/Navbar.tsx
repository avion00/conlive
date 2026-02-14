import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, 
  Phone, 
  ChevronDown, 
  Home, 
  Info, 
  Calendar, 
  Users, 
  Image, 
  FileText, 
  Mail,
  X,
  Ticket,
  ArrowRight,
  Sparkles,
  MapPin,
  Clock
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

const navLinks = [
  { label: "Home", href: "/", icon: Home, description: "Back to homepage" },
  { label: "About", href: "/about", icon: Info, description: "Learn about us" },
  { label: "Event", href: "/events", icon: Calendar, description: "Upcoming events" },
  { label: "Speaker", href: "/speakers", icon: Users, description: "Meet our speakers" },
  { label: "Gallery", href: "/gallery", icon: Image, description: "Event gallery" },
  { label: "Blog", href: "/blog", icon: FileText, description: "Latest articles" },
  { label: "Contact", href: "/contact", icon: Mail, description: "Get in touch" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActiveLink = (href: string) => {
    if (href.startsWith("#")) return false;
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-dark/95 backdrop-blur-md shadow-lg" 
          : "bg-transparent"
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="/conlive-logo.png" 
              alt="Conlive Logo" 
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href);
              
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive ? "text-primary" : "text-dark-foreground/80 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:+1234567890" 
              className="flex items-center gap-2 text-dark-foreground text-sm"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>+1 (234) 567-890</span>
            </a>
            <Link to="/events">
              <Button className="bg-primary hover:bg-event-red-light text-dark-foreground font-semibold px-6">
                Get Tickets
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden text-dark-foreground"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </Button>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isOpen && (
              <>
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
                  onClick={() => setIsOpen(false)}
                />
                
                {/* Menu Panel */}
                <motion.div
                  initial={{ y: "-100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 350 }}
                  className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] shadow-2xl shadow-black/50 flex flex-col max-h-[100dvh]"
                >
                  {/* Header - Fixed */}
                  <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 shrink-0">
                    <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                      <img 
                        src="/conlive-logo.png" 
                        alt="Conlive Logo" 
                        className="h-11 w-auto"
                      />
                    </Link>
                    <button 
                      className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <X className="w-5 h-5 text-white/80" />
                    </button>
                  </div>

                  {/* Scrollable Content */}
                  <div 
                    className="flex-1 overflow-y-auto overscroll-contain"
                    style={{
                      scrollbarWidth: 'thin',
                      scrollbarColor: 'rgba(255,255,255,0.1) transparent'
                    }}
                  >
                    <style>{`
                      .mobile-menu-scroll::-webkit-scrollbar {
                        width: 4px;
                      }
                      .mobile-menu-scroll::-webkit-scrollbar-track {
                        background: transparent;
                      }
                      .mobile-menu-scroll::-webkit-scrollbar-thumb {
                        background: rgba(255,255,255,0.1);
                        border-radius: 4px;
                      }
                      .mobile-menu-scroll::-webkit-scrollbar-thumb:hover {
                        background: rgba(255,255,255,0.2);
                      }
                    `}</style>
                    <div className="mobile-menu-scroll">
                      {/* Event Banner */}
                      <div className="mx-4 mt-4 p-4 bg-gradient-to-r from-primary/10 to-transparent rounded-2xl border border-primary/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />
                        <div className="relative">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                              <Sparkles className="w-3 h-3 text-primary" />
                            </div>
                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Upcoming Event</span>
                          </div>
                          <p className="text-white font-semibold text-[15px] mb-2">Business Conference 2026</p>
                          <div className="flex items-center gap-4 text-[11px] text-white/50">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="w-3 h-3 text-primary/70" />
                              Jan 25-27, 2026
                            </span>
                            <span className="flex items-center gap-1.5">
                              <MapPin className="w-3 h-3 text-primary/70" />
                              New York, USA
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Navigation */}
                      <div className="px-4 pt-5 pb-4">
                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-3 px-1">Menu</p>
                        <nav className="space-y-0.5">
                          {navLinks.map((link, index) => {
                            const Icon = link.icon;
                            const isActive = isActiveLink(link.href);
                            
                            return (
                              <motion.div
                                key={link.label}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.04, duration: 0.2 }}
                              >
                                <Link
                                  to={link.href}
                                  onClick={() => setIsOpen(false)}
                                  className={`group flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${
                                    isActive 
                                      ? "bg-primary/15" 
                                      : "hover:bg-white/[0.03] active:bg-white/[0.05]"
                                  }`}
                                >
                                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
                                    isActive 
                                      ? "bg-primary text-white shadow-lg shadow-primary/25" 
                                      : "bg-white/[0.05] text-white/50 group-hover:bg-white/[0.08] group-hover:text-white/70"
                                  }`}>
                                    <Icon className="w-[18px] h-[18px]" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <span className={`font-semibold text-[14px] block transition-colors ${
                                      isActive ? "text-white" : "text-white/90 group-hover:text-white"
                                    }`}>
                                      {link.label}
                                    </span>
                                    <span className="text-[11px] text-white/35 block">{link.description}</span>
                                  </div>
                                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                                    isActive 
                                      ? "bg-primary/20" 
                                      : "opacity-0 group-hover:opacity-100"
                                  }`}>
                                    <ArrowRight className={`w-3.5 h-3.5 transition-transform ${
                                      isActive ? "text-primary" : "text-white/40 group-hover:translate-x-0.5"
                                    }`} />
                                  </div>
                                </Link>
                              </motion.div>
                            );
                          })}
                        </nav>
                      </div>
                    </div>
                  </div>

                  {/* Footer - Fixed */}
                  <div className="shrink-0 border-t border-white/10 bg-[#0a0a0a] px-4 py-4 space-y-3">
                    {/* Contact */}
                    <a href="tel:+1234567890" className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/[0.03] transition-colors">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] text-white/40 font-medium uppercase tracking-wide">Need help?</p>
                        <p className="text-[14px] font-semibold text-white">+1 (234) 567-890</p>
                      </div>
                    </a>
                    
                    {/* CTA Button */}
                    <Link to="/events" onClick={() => setIsOpen(false)} className="block">
                      <Button className="w-full bg-gradient-to-r from-primary via-primary to-red-600 hover:from-red-600 hover:via-primary hover:to-primary text-white font-bold py-6 rounded-xl shadow-xl shadow-primary/20 transition-all duration-300 group">
                        <Ticket className="w-5 h-5 mr-2" />
                        <span>Get Tickets Now</span>
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
};
