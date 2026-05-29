import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative z-10 bg-black/50 border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-serif glow-text text-white mb-6">Redefining the Anatomy of Work</h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              WEAI is more than an agency. We are architects of the new digital economy. We believe that human potential is wasted on repetitive tasks, and our mission is to liberate businesses through intelligent automation.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Operating globally, we bring Silicon Valley-grade AI infrastructure to enterprises everywhere, turning bottlenecks into automated pipelines.
            </p>

            <div className="space-y-4">
              {['Silicon Valley Infrastructure', 'Bespoke AI Training', 'Seamless Integration', 'Continuous Optimization'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary w-6 h-6 drop-shadow-[0_0_8px_rgba(0,102,255,0.8)]" />
                  <span className="text-white font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] flex items-center justify-center"
          >
            {/* Abstract Glowing Orb Graphic */}
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-[60px]" />
              <div className="absolute inset-0 rounded-full border border-primary/30 animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-accent/30 animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute inset-8 rounded-full border border-primary/50 animate-[spin_20s_linear_infinite]" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-accent glow-box animate-pulse" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
