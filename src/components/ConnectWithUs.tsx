"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MessageCircle, Mail } from "lucide-react";

export default function ConnectWithUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-28 bg-navy relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div ref={ref} className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-gold font-heading font-semibold text-sm tracking-widest uppercase">
            Connect With Us
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6 leading-tight">
            Every puppy deserves the right home.
            <br />
            <span className="text-gold">And every family deserves the right companion.</span>
          </h2>

          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-4 leading-relaxed">
            Connect with us — we&apos;ll help you welcome not just a pet, but a new
            family member. We don&apos;t just sell puppies. We help you find the one
            meant for your family.
          </p>

          <p className="text-white/50 text-sm mb-10 italic">
            Reach out to us — and let&apos;s find your perfect companion together.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="tel:7997805304"
            className="group w-full sm:w-auto px-8 py-4 bg-gold text-navy font-heading font-semibold text-base rounded-xl hover:bg-gold-light transition-all duration-300 hover:shadow-lg hover:shadow-gold/20 flex items-center justify-center gap-2"
          >
            <Phone size={18} />
            Call Now
          </a>
          <a
            href="https://wa.me/917997805304?text=Hi%2C%20I%27m%20interested%20in%20puppies%20for%20sale%20in%20Hyderabad"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-green-600 text-white font-heading font-semibold text-base rounded-xl hover:bg-green-700 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white font-heading font-semibold text-base rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Mail size={18} />
            Enquire Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}
