import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ArrowRight, Building, Clock, Send, MessageSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Navbar } from "@/sections/Navbar";
import { EventHero } from "@/sections/EventHero";
import speakerImage from "@/assets/contact.png";
import { Footer } from "@/sections/Footer";
import { ChatWidget } from "@/components/ChatWidget";

const contactInfo = [
  {
    icon: Building,
    title: "Our Office",
    details: ["Grand Westminster", "London, United Kingdom"],
    color: "from-primary to-red-600",
  },
  {
    icon: Phone,
    title: "Phone Number",
    details: ["+1 (234) 567-890", "+1 (234) 751-328"],
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Mail,
    title: "Email Address",
    details: ["contact@conlive.com", "support@conlive.com"],
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Mon - Fri: 9:00 - 18:00", "Sat - Sun: Closed"],
    color: "from-purple-500 to-purple-600",
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <EventHero 
        title="Contact Us"
        breadcrumb={[
          { label: "HOME", href: "/" },
          { label: "CONTACT", href: "/contact" }
        ]}
        speakerImage={speakerImage}
      />
      
      {/* Main Contact Section */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50" />
        
        {/* Animated Gradient Bubbles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.3]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />

        <div className="section-container relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <MessageSquare className="w-4 h-4 text-primary" />
              <span className="text-gray-600 text-sm font-medium">Get In Touch</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Let's Start a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-400">Conversation</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Have questions about our events? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                
                {/* Content */}
                <h4 className="text-gray-900 font-semibold text-lg mb-2">{info.title}</h4>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-gray-500 text-sm">{detail}</p>
                ))}

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3 bg-white backdrop-blur-sm border border-gray-200 rounded-3xl p-8 md:p-10 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-red-600 flex items-center justify-center">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Send a Message</h3>
                  <p className="text-gray-500 text-sm">Fill out the form below</p>
                </div>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-gray-700 text-sm font-medium">First Name</label>
                    <Input 
                      placeholder="John" 
                      className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 h-12 rounded-xl focus:border-primary/50 focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-gray-700 text-sm font-medium">Last Name</label>
                    <Input 
                      placeholder="Doe" 
                      className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 h-12 rounded-xl focus:border-primary/50 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-gray-700 text-sm font-medium">Email Address</label>
                    <Input 
                      placeholder="john@example.com" 
                      type="email" 
                      className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 h-12 rounded-xl focus:border-primary/50 focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-gray-700 text-sm font-medium">Phone Number</label>
                    <Input 
                      placeholder="+1 (234) 567-890" 
                      className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 h-12 rounded-xl focus:border-primary/50 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-gray-700 text-sm font-medium">Subject</label>
                  <Input 
                    placeholder="How can we help you?" 
                    className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 h-12 rounded-xl focus:border-primary/50 focus:ring-primary/20"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-gray-700 text-sm font-medium">Message</label>
                  <Textarea 
                    placeholder="Write your message here..." 
                    rows={5} 
                    className="bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 rounded-xl resize-none focus:border-primary/50 focus:ring-primary/20"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Checkbox id="terms" className="border-gray-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                    <label htmlFor="terms" className="text-gray-500 text-sm">
                      I agree with the <span className="text-primary hover:underline cursor-pointer">Terms</span> and <span className="text-primary hover:underline cursor-pointer">Privacy Policy</span>
                    </label>
                  </div>
                  
                  <Button className="bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white font-semibold px-8 h-12 rounded-xl group">
                    Send Message
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </form>
            </motion.div>

            {/* Map Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Map */}
              <div className="relative bg-white backdrop-blur-sm border border-gray-200 rounded-3xl overflow-hidden h-[300px] lg:h-[400px] shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.542736745123!2d-0.1277583!3d51.5073509!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604ce3941eb1b%3A0x1a5342fdf089c627!2sWestminster%2C%20London%2C%20UK!5e0!3m2!1sen!2s!4v1635000000000!5m2!1sen!2s"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                
                {/* Map Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent pointer-events-none" />
                
                {/* Location Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rotate-45" />
                  </div>
                </div>
              </div>

              {/* Quick Contact Card */}
              <div className="bg-gradient-to-br from-primary/10 to-red-600/10 backdrop-blur-sm border border-primary/20 rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h4 className="text-gray-900 font-semibold">Quick Response</h4>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  Need immediate assistance? Our team typically responds within 2-4 hours during business hours.
                </p>
                <div className="flex items-center gap-4">
                  <a href="tel:+1234567890" className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm font-medium">Call Now</span>
                  </a>
                  <a href="mailto:contact@conlive.com" className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm font-medium">Email Us</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default Contact;
