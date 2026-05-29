import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CalendarCheck, ArrowRight } from "lucide-react";

export default function ConsultationCTA() {
  return (
    <section id="consultation" className="py-24 relative z-10 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-primary/30"
          style={{
            width: Math.random() * 8 + 4 + "px",
            height: Math.random() * 8 + 4 + "px",
            left: Math.random() * 100 + "%",
            top: Math.random() * 100 + "%",
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/30 mb-8">
              <CalendarCheck className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Free Strategy Session</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold font-serif text-white mb-6 leading-tight">
              Ready to Automate{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient bg-300%">
                Your Business?
              </span>
            </h2>

            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Book a free 30-minute strategy consultation with our AI experts. We'll map out your automation opportunities and show you exactly what's possible.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="h-16 px-10 text-lg font-bold glow-box hover:scale-105 transition-all duration-300 relative overflow-hidden group"
                asChild
                data-testid="button-book-consultation"
              >
                <a href="#contact">
                  <span className="relative z-10 flex items-center gap-2">
                    <CalendarCheck className="w-5 h-5" />
                    Book Free Consultation
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-16 px-10 text-lg font-semibold border-white/20 text-white hover:bg-white/10 hover:scale-105 transition-all duration-300"
                asChild
              >
                <a href="#services">
                  View Our Services
                </a>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><span className="text-accent">✓</span> No commitment required</span>
              <span className="flex items-center gap-2"><span className="text-accent">✓</span> Response in under 24 hours</span>
              <span className="flex items-center gap-2"><span className="text-accent">✓</span> Tailored to your business</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
