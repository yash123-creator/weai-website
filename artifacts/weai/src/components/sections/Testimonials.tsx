import { motion } from "framer-motion";
import TestimonialSlider from "../TestimonialSlider";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-primary tracking-widest uppercase mb-4">Client Voices</span>
          <h2 className="text-4xl md:text-5xl font-bold font-serif glow-text text-white mb-4">
            Trusted by Leaders Worldwide
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From Silicon Valley startups to global enterprises — hear what our clients say about working with WEAI.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-3xl p-8 md:p-16 relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
          <TestimonialSlider />
        </motion.div>
      </div>
    </section>
  );
}
