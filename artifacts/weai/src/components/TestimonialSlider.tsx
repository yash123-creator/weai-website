import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Alexander Thorne",
    role: "CEO, NexaTech Solutions",
    country: "USA",
    text: "WEAI entirely transformed our operations. Their AI automation systems allowed us to scale 3x without hiring additional operational staff. Unbelievable ROI.",
    rating: 5,
  },
  {
    name: "Elena Rostova",
    role: "CTO, HealthSync",
    country: "Germany",
    text: "The AI calling agents they built reduced our patient follow-up costs by 80%. The natural language processing is indistinguishable from human agents.",
    rating: 5,
  },
  {
    name: "James Wei",
    role: "Founder, OmniCart",
    country: "Singapore",
    text: "From CRM integration to fully automated customer support, WEAI delivered a system that genuinely feels like a product from 2030. Exceptional team.",
    rating: 5,
  },
  {
    name: "Sarah Jenkins",
    role: "VP Operations, ScaleDynamics",
    country: "UK",
    text: "We were skeptical about AI automation, but WEAI's bespoke approach and white-glove service completely won us over. Our lead qualification is now 100% automated.",
    rating: 5,
  },
];

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="overflow-hidden relative min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
          >
            <div className="flex gap-1 mb-6 text-primary drop-shadow-[0_0_8px_rgba(0,102,255,0.8)]">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="fill-current w-6 h-6" />
              ))}
            </div>
            <p className="text-xl md:text-2xl font-medium text-white italic mb-8 max-w-3xl leading-relaxed">
              "{testimonials[currentIndex].text}"
            </p>
            <div>
              <h4 className="font-bold text-lg text-white font-serif glow-text">{testimonials[currentIndex].name}</h4>
              <p className="text-muted-foreground">{testimonials[currentIndex].role} &bull; {testimonials[currentIndex].country}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={prev}
          className="p-3 rounded-full glass hover:bg-primary/20 text-white transition-all hover:scale-110"
          data-testid="button-testimonial-prev"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={next}
          className="p-3 rounded-full glass hover:bg-primary/20 text-white transition-all hover:scale-110"
          data-testid="button-testimonial-next"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
