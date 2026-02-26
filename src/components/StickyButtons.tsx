"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";

export default function StickyButtons() {
  const [visible, setVisible] = useState(false);
  const [whatsappTooltip, setWhatsappTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (visible) {
      const tooltipTimer = setTimeout(() => setWhatsappTooltip(true), 4000);
      return () => clearTimeout(tooltipTimer);
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* WhatsApp Button - Bottom Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
          >
            {/* Tooltip */}
            <AnimatePresence>
              {whatsappTooltip && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  className="bg-white rounded-xl shadow-lg border border-gray-100 p-3 flex items-center gap-2 max-w-[220px]"
                >
                  <p className="text-navy text-xs font-medium leading-snug">
                    Need help finding the perfect puppy? Chat with us!
                  </p>
                  <button
                    onClick={() => setWhatsappTooltip(false)}
                    className="flex-shrink-0 text-text-muted hover:text-navy"
                    aria-label="Close tooltip"
                  >
                    <X size={14} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <a
              href="https://wa.me/917997805304?text=Hi%2C%20I%27m%20interested%20in%20puppies%20for%20sale%20in%20Hyderabad"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:bg-green-600 hover:shadow-green-500/40 transition-all duration-300 hover:scale-105"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle
                size={26}
                className="text-white"
                fill="white"
              />
            </a>
          </motion.div>

          {/* Call Button - Bottom Left (Mobile Only) */}
          <motion.a
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ delay: 0.2 }}
            href="tel:7997805304"
            className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-navy rounded-full flex items-center justify-center shadow-lg shadow-navy/30 hover:bg-navy-light hover:scale-105 transition-all duration-300 lg:hidden"
            aria-label="Call us"
          >
            <Phone size={22} className="text-gold" />
          </motion.a>
        </>
      )}
    </AnimatePresence>
  );
}
