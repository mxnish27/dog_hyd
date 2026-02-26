"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    breed: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = "Name is required";
    if (!formState.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(formState.phone.trim()))
      newErrors.phone = "Enter a valid 10-digit phone number";
    if (!formState.breed.trim())
      newErrors.breed = "Please mention the breed you're interested in";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    const text = `Hi, I'm ${formState.name}. I'm interested in ${formState.breed}. ${formState.message}. My number: ${formState.phone}`;
    const whatsappUrl = `https://wa.me/917997805304?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormState({ name: "", phone: "", breed: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm tracking-widest uppercase">
            Get In Touch
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
            Contact Us
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Ready to welcome a new member to your family? Reach out and we&apos;ll
            help you find your perfect companion.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Contact Cards */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-soft-gray">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-gold" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-navy text-sm">
                    Call Us
                  </p>
                  <a
                    href="tel:7997805304"
                    className="text-text-secondary text-sm hover:text-gold transition-colors"
                  >
                    +91 7997805304
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-soft-gray">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-gold" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-navy text-sm">
                    Mail Us
                  </p>
                  <a
                    href="mailto:info@dogpuppiesforsaleinhyderabad.shop"
                    className="text-text-secondary text-sm hover:text-gold transition-colors break-all"
                  >
                    info@dogpuppiesforsaleinhyderabad.shop
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-soft-gray">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-gold" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-navy text-sm">
                    Location
                  </p>
                  <p className="text-text-secondary text-sm">
                    Hyderabad, Telangana, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-soft-gray">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-navy text-sm">
                    WhatsApp
                  </p>
                  <a
                    href="https://wa.me/917997805304?text=Hi%2C%20I%27m%20interested%20in%20puppies"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary text-sm hover:text-green-600 transition-colors"
                  >
                    Chat with us instantly
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="rounded-xl overflow-hidden border border-gray-100 h-[250px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.3172872724!2d78.26795839758858!3d17.412608647498498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Our Location - Hyderabad"
              />
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="bg-soft-gray rounded-2xl p-6 sm:p-8">
              <h3 className="font-heading font-bold text-navy text-xl mb-6">
                Send Us an Enquiry
              </h3>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200">
                  <p className="text-green-700 text-sm font-medium">
                    Thank you! Your enquiry has been sent via WhatsApp. We&apos;ll
                    get back to you shortly.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-navy mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-colors ${
                      errors.name ? "border-red-300" : "border-gray-200"
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-navy mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState({ ...formState, phone: e.target.value })
                    }
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-colors ${
                      errors.phone ? "border-red-300" : "border-gray-200"
                    }`}
                    placeholder="Enter your 10-digit number"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="breed"
                    className="block text-sm font-medium text-navy mb-1.5"
                  >
                    Interested Breed *
                  </label>
                  <select
                    id="breed"
                    value={formState.breed}
                    onChange={(e) =>
                      setFormState({ ...formState, breed: e.target.value })
                    }
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-colors ${
                      errors.breed ? "border-red-300" : "border-gray-200"
                    }`}
                  >
                    <option value="">Select a breed</option>
                    <option value="Golden Retriever">Golden Retriever</option>
                    <option value="Labrador">Labrador</option>
                    <option value="German Shepherd">German Shepherd</option>
                    <option value="Shih Tzu">Shih Tzu</option>
                    <option value="Pug">Pug</option>
                    <option value="Beagle">Beagle</option>
                    <option value="Rottweiler">Rottweiler</option>
                    <option value="Siberian Husky">Siberian Husky</option>
                    <option value="Pomeranian">Pomeranian</option>
                    <option value="Other">Other / Not Sure</option>
                  </select>
                  {errors.breed && (
                    <p className="text-red-500 text-xs mt-1">{errors.breed}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-navy mb-1.5"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-colors resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gold text-navy font-heading font-semibold text-base rounded-xl hover:bg-gold-light transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
                >
                  <Send size={18} />
                  Send Enquiry via WhatsApp
                </button>

                <p className="text-text-muted text-xs text-center">
                  Your enquiry will open in WhatsApp for a direct conversation
                  with us.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
