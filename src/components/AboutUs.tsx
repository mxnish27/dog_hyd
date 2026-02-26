"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Shield, Stethoscope, HandHeart, Eye } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Ethical Breeding",
    desc: "We follow strict ethical breeding practices ensuring the well-being of every puppy.",
  },
  {
    icon: Stethoscope,
    title: "Vaccination & Health Checks",
    desc: "Every puppy is properly vaccinated and undergoes thorough health examinations.",
  },
  {
    icon: Eye,
    title: "Transparent Process",
    desc: "Complete transparency from breeding to handover — you see everything.",
  },
  {
    icon: HandHeart,
    title: "Post-Sale Support",
    desc: "Our care doesn't end at handover. We're always here for guidance and support.",
  },
  {
    icon: Heart,
    title: "Genuine Love for Animals",
    desc: "We're not just breeders — we're passionate animal lovers who care deeply.",
  },
];

export default function AboutUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image & Founder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=2070&auto=format&fit=crop')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-gold font-heading font-semibold text-lg">
                  Harishankar Yadav
                </p>
                <p className="text-white/80 text-sm">
                  Founder & Puppy Care Specialist
                </p>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold/10 rounded-2xl -z-10 hidden lg:block" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-navy/5 rounded-2xl -z-10 hidden lg:block" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="text-gold font-heading font-semibold text-sm tracking-widest uppercase">
              About Us
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-3 mb-6 leading-tight">
              Raising Puppies with Love,
              <br />
              Delivering with Trust
            </h2>
            <p className="text-text-secondary leading-relaxed mb-8">
              At Dog Puppies for Sale Hyderabad, we believe every family deserves
              a healthy, happy companion. Led by{" "}
              <strong className="text-navy">Harishankar Yadav</strong>, we have
              been connecting Hyderabad families with their perfect puppies
              through ethical breeding, genuine care, and a fully transparent
              process. Our 4.8-star Google rating speaks for the trust we&apos;ve
              built with over 100 happy families.
            </p>

            <div className="space-y-4">
              {values.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-3 rounded-xl hover:bg-beige transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                    <item.icon size={20} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-navy text-sm">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary text-sm mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
