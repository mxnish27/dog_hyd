"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Are all puppies vaccinated before sale?",
    answer:
      "Yes, every puppy is fully vaccinated and dewormed before handover. We provide complete vaccination records and health certificates from licensed veterinarians.",
  },
  {
    question: "What breeds do you have available?",
    answer:
      "We have a variety of popular breeds including Golden Retriever, Labrador, German Shepherd, Shih Tzu, Pug, Beagle, Rottweiler, Siberian Husky, and more. Contact us for current availability.",
  },
  {
    question: "Can I visit and see the puppies before buying?",
    answer:
      "Absolutely! We encourage all families to visit, interact with the puppies, and see our facilities firsthand. Transparency is core to our process.",
  },
  {
    question: "Do you provide post-sale support?",
    answer:
      "Yes, we offer lifetime guidance on diet, training, grooming, and general care. We're always just a call or WhatsApp away for any queries.",
  },
  {
    question: "How do I know the puppy is healthy?",
    answer:
      "Each puppy undergoes thorough health checks by certified veterinarians. We provide vaccination records, deworming schedules, and health certificates at the time of handover.",
  },
  {
    question: "Do you deliver puppies across Hyderabad?",
    answer:
      "Yes, we facilitate safe delivery across all areas of Hyderabad and Secunderabad. We ensure the puppy's comfort and safety during transit.",
  },
  {
    question: "What is your pricing policy?",
    answer:
      "We believe in personalized pricing based on the breed, age, and specific requirements. Please contact us directly via call or WhatsApp for detailed pricing — we'd love to understand your needs first.",
  },
  {
    question: "Why should I trust your business?",
    answer:
      "With a 4.8-star Google rating from 100+ families, ethical breeding practices, full transparency, and dedicated post-sale support, our track record speaks for itself. We invite you to read our Google Reviews.",
  },
];

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden bg-white hover:border-gold/20 transition-colors">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 sm:p-6 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-heading font-semibold text-navy text-sm sm:text-base pr-4">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown size={20} className="text-gold" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
              <p className="text-text-secondary text-sm leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="py-20 lg:py-28 bg-soft-gray">
      <div ref={ref} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm tracking-widest uppercase">
            Common Questions
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-text-secondary">
            Everything you need to know before welcoming your new companion.
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3"
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
