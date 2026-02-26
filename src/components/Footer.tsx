"use client";

import { Heart, Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const breeds = [
  "Golden Retriever",
  "Labrador",
  "German Shepherd",
  "Shih Tzu",
  "Pug",
  "Beagle",
  "Rottweiler",
  "Siberian Husky",
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <span className="text-navy font-heading font-bold text-lg">P</span>
              </div>
              <div>
                <p className="font-heading font-bold text-sm leading-tight">
                  Dog Puppies
                </p>
                <p className="text-white/60 text-xs leading-tight">
                  For Sale Hyderabad
                </p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Premium ethical puppy breeding in Hyderabad. Trusted by 100+
              families with a 4.8★ Google rating.
            </p>
            <p className="text-gold text-sm font-heading font-semibold">
              Harishankar Yadav
            </p>
            <p className="text-white/50 text-xs">
              Founder & Puppy Care Specialist
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-gold text-sm mb-4 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Breeds */}
          <div>
            <h3 className="font-heading font-semibold text-gold text-sm mb-4 uppercase tracking-wider">
              Available Breeds
            </h3>
            <ul className="space-y-2.5">
              {breeds.map((breed) => (
                <li key={breed}>
                  <span className="text-white/60 text-sm">{breed}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-gold text-sm mb-4 uppercase tracking-wider">
              Contact Us
            </h3>
            <div className="space-y-3">
              <a
                href="tel:7997805304"
                className="flex items-center gap-2 text-white/60 text-sm hover:text-gold transition-colors"
              >
                <Phone size={14} />
                +91 7997805304
              </a>
              <a
                href="mailto:info@dogpuppiesforsaleinhyderabad.shop"
                className="flex items-start gap-2 text-white/60 text-sm hover:text-gold transition-colors"
              >
                <Mail size={14} className="mt-0.5 flex-shrink-0" />
                <span className="break-all">
                  info@dogpuppiesforsaleinhyderabad.shop
                </span>
              </a>
              <div className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                Hyderabad, Telangana, India
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} Dog Puppies for Sale Hyderabad. All
            rights reserved.
          </p>
          <p className="text-white/40 text-xs flex items-center gap-1">
            Made with <Heart size={12} className="text-red-400" /> in Hyderabad
          </p>
        </div>
      </div>
    </footer>
  );
}
