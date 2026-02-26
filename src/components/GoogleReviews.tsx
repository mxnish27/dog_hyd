"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Priya Reddy",
    rating: 5,
    text: "Amazing experience! Got a healthy Golden Retriever puppy. Harishankar was very helpful throughout the process. Highly recommended!",
    time: "2 weeks ago",
  },
  {
    name: "Ravi Kumar",
    rating: 5,
    text: "Best place to buy puppies in Hyderabad. Very transparent and genuine. My Labrador is the joy of our family now.",
    time: "1 month ago",
  },
  {
    name: "Sneha Sharma",
    rating: 5,
    text: "Trustworthy and professional. The puppy was vaccinated and came with all health certificates. Great post-sale support too!",
    time: "3 weeks ago",
  },
  {
    name: "Arjun Patel",
    rating: 5,
    text: "We got a beautiful Shih Tzu for our daughter. She absolutely loves it! The whole process was smooth and transparent.",
    time: "2 months ago",
  },
  {
    name: "Meera Joshi",
    rating: 5,
    text: "Very ethical breeder. You can see they genuinely care about the puppies. Our German Shepherd is healthy and active!",
    time: "1 month ago",
  },
  {
    name: "Vikram Singh",
    rating: 4,
    text: "Good quality puppies and honest dealings. They even called after a week to check on the puppy. Really appreciated!",
    time: "3 months ago",
  },
  {
    name: "Ananya Rao",
    rating: 5,
    text: "Found them through Google and so glad I did! The Beagle puppy we got is adorable and super healthy. Thank you!",
    time: "2 weeks ago",
  },
  {
    name: "Karthik Reddy",
    rating: 5,
    text: "Harishankar sir is very knowledgeable and passionate about dogs. He guided us on the perfect breed for our apartment.",
    time: "1 month ago",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: (typeof reviews)[0] }) {
  return (
    <div className="flex-shrink-0 w-[320px] bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center">
            <span className="text-gold font-heading font-bold text-sm">
              {review.name.charAt(0)}
            </span>
          </div>
          <div>
            <p className="font-heading font-semibold text-navy text-sm">
              {review.name}
            </p>
            <p className="text-text-muted text-xs">{review.time}</p>
          </div>
        </div>
        {/* Google icon */}
        <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0" aria-hidden="true">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
      </div>
      <StarRating rating={review.rating} />
      <p className="text-text-secondary text-sm mt-3 leading-relaxed">
        &ldquo;{review.text}&rdquo;
      </p>
    </div>
  );
}

export default function GoogleReviews() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-beige overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
            What Our Happy Families Say
          </h2>

          {/* Overall Rating */}
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm border border-gray-100">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={
                    i < 5 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                  }
                />
              ))}
            </div>
            <span className="font-heading font-bold text-navy text-lg">4.8/5</span>
            <span className="text-text-secondary text-sm">from Google Reviews</span>
          </div>
        </motion.div>
      </div>

      {/* Scrolling Carousel */}
      <div className="relative">
        <div className="overflow-hidden">
          <div className="animate-scroll-left flex gap-4 w-max">
            {/* First set */}
            {reviews.map((review, index) => (
              <ReviewCard key={`a-${index}`} review={review} />
            ))}
            {/* Duplicate for seamless loop */}
            {reviews.map((review, index) => (
              <ReviewCard key={`b-${index}`} review={review} />
            ))}
          </div>
        </div>

        {/* Fade edges */}
        <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-beige to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-beige to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
}
