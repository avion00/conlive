import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Instagram, Calendar } from "lucide-react";
import blogImage1 from "@/assets/blog-1.jpg";
import blogImage2 from "@/assets/blog-2.jpg";

const quickLinks = [
  { label: "What We Do", href: "#", active: true },
  { label: "About Company", href: "/about" },
  { label: "Team Member", href: "#" },
  { label: "Our Gallery", href: "#" },
  { label: "Watch Video", href: "#" },
  { label: "Latest news", href: "#" },
];

const recentBlogs = [
  {
    image: blogImage1,
    date: "20 Nov 2023",
    title: "This Specific Issue Network Security",
  },
  {
    image: blogImage2,
    date: "20 Nov 2023",
    title: "This Specific Issue Network Security",
  },
];

const schedule = [
  { day: "Sunday", time: "9.00AM - 8.00PM" },
  { day: "Monday", time: "9.00AM - 8.00PM" },
  { day: "Tuesday", time: "9.00AM – 8.00PM" },
  { day: "Wednesday", time: "9.00AM – 8.00PM" },
  { day: "Thursday", time: "9.00AM – 8.00PM" },
];

const socials = [
  { icon: Facebook, href: "#" },
  { icon: Twitter, href: "#", active: true },
  { icon: "g", href: "#" },
  { icon: Linkedin, href: "#" },
  { icon: Instagram, href: "#" },
];

export const ServiceDetailFooter = () => {
  return (
    <footer className="bg-dark text-dark-foreground">
      <div className="section-container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-dark-foreground font-bold text-lg">C</span>
              </div>
              <span className="font-bold text-xl tracking-tight">
                CON<span className="text-primary">LIVE</span>
              </span>
            </Link>

            <p className="text-dark-foreground/70 leading-relaxed text-sm">
              Will give you a complete account the system, and expound the teachings of the great explorer the truth, the master-visa because ...
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    social.active 
                      ? "bg-primary text-dark-foreground" 
                      : "bg-dark-foreground/20 text-dark-foreground/70 hover:bg-primary hover:text-dark-foreground"
                  }`}
                >
                  {typeof social.icon === "string" ? (
                    <span className="font-bold text-sm">{social.icon}</span>
                  ) : (
                    <social.icon className="w-4 h-4" />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Link</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    to={link.href}
                    className={`text-sm transition-colors ${
                      link.active 
                        ? "text-primary" 
                        : "text-dark-foreground/70 hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Blog */}
          <div>
            <h3 className="font-bold text-lg mb-6">Recent Blog</h3>
            <div className="space-y-4">
              {recentBlogs.map((blog, index) => (
                <div key={index} className="flex gap-3">
                  <img 
                    src={blog.image}
                    alt={blog.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-1 text-xs text-dark-foreground/60 mb-1">
                      <Calendar className="w-3 h-3" />
                      <span>{blog.date}</span>
                    </div>
                    <h4 className="text-sm font-medium leading-tight hover:text-primary cursor-pointer transition-colors">
                      {blog.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conference Schedule */}
          <div>
            <h3 className="font-bold text-lg mb-6">Conference Schedule</h3>
            <ul className="space-y-3">
              {schedule.map((item) => (
                <li key={item.day} className="flex justify-between text-sm">
                  <span className="text-dark-foreground/70">{item.day} --------</span>
                  <span className="text-dark-foreground">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-foreground/10">
        <div className="section-container py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-dark-foreground/60 text-sm">
              Copyright © 2025 Conlive. All Rights Reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-primary hover:underline">Privacy</a>
              <a href="#" className="text-dark-foreground/60 hover:text-primary">Policy</a>
              <a href="#" className="text-dark-foreground/60 hover:text-primary">Contact Us</a>
            </div>
          </div>
        </div>
      </div>

      {/* Large Background Text */}
      <div className="relative overflow-hidden h-32">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[120px] font-bold text-primary/20 tracking-wider select-none">
            CONL<span className="text-primary/40">I</span>VE
          </span>
        </div>
        {/* Microphone decoration */}
        <div className="absolute left-20 bottom-0">
          <svg viewBox="0 0 100 120" className="w-16 h-24">
            <ellipse cx="50" cy="25" rx="20" ry="25" fill="#333" />
            <rect x="46" y="50" width="8" height="50" fill="#444" />
            <ellipse cx="50" cy="100" rx="16" ry="6" fill="#333" />
          </svg>
        </div>
      </div>
    </footer>
  );
};
