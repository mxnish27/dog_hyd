"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ShieldCheck,
  Syringe,
  Eye,
  Sprout,
  HeadphonesIcon,
  Award,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Vet Certified",
    desc: "Every puppy comes with certification from licensed veterinarians.",
  },
  {
    icon: Syringe,
    title: "Healthy & Vaccinated",
    desc: "Fully vaccinated with complete health records provided.",
  },
  {
    icon: Eye,
    title: "Transparent Process",
    desc: "Visit, see, and verify everything before you decide.",
  },
  {
    icon: Sprout,
    title: "Ethical Breeding",
    desc: "We prioritize the health and well-being of every dog.",
  },
  {
    icon: HeadphonesIcon,
    title: "Post-Sale Support",
    desc: "Lifetime guidance on diet, training, and care.",
  },
  {
    icon: Award,
    title: "4.8★ Google Rated",
    desc: "Trusted and reviewed by 100+ families in Hyderabad.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm tracking-widest uppercase">
            Why Families Trust Us
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
            Why Choose Us
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            We combine ethical practices with genuine care to deliver the best
            experience for you and your new companion.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl border border-gray-100 bg-soft-gray hover:bg-beige hover:border-gold/20 transition-all duration-300 hover:shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 group-hover:scale-105 transition-all duration-300">
                <item.icon size={24} className="text-gold" />
              </div>
              <h3 className="font-heading font-semibold text-navy text-lg mb-2">
                {item.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
