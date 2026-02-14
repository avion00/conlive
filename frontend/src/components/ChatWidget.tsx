import { motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 left-8 w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-xl hover:bg-event-red-light transition-colors z-50"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-dark-foreground" />
        ) : (
          <MessageCircle className="w-6 h-6 text-dark-foreground" />
        )}
      </motion.button>

      {/* Chat Panel */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-24 left-8 w-80 bg-card rounded-2xl shadow-2xl overflow-hidden z-50 border border-border"
        >
          {/* Header */}
          <div className="bg-primary p-4">
            <h3 className="text-dark-foreground font-bold">Chat With Us</h3>
            <p className="text-dark-foreground/80 text-sm">We typically reply within minutes</p>
          </div>

          {/* Body */}
          <div className="p-4 h-64 bg-secondary/30">
            <div className="bg-card p-3 rounded-xl rounded-bl-none shadow-sm max-w-[80%]">
              <p className="text-sm text-foreground">
                Hi! 👋 Welcome to Conlive. How can we help you today?
              </p>
              <span className="text-xs text-muted-foreground mt-1 block">Just now</span>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <input
              type="text"
              placeholder="Type your message..."
              className="w-full bg-secondary rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </motion.div>
      )}
    </>
  );
};
