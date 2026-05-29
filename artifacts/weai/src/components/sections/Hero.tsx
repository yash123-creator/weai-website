import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import ParticleCanvas from "../ParticleCanvas";
import AnimatedCounter from "../AnimatedCounter";

export default function Hero() {
  const sentence = "The Future of Business is Automated".split("");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <ParticleCanvas />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background z-10" />
        {/* Glow Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="container mx-auto px-4 relative z-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/30 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-sm font-medium text-primary">Elite AI Automation Agency</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-serif tracking-tight mb-6 max-w-5xl">
          {sentence.map((char, index) => (
            <motion.span
              key={char + "-" + index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.03 }}
              className={char === " " ? "mr-4" : ""}
            >
              {char}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient bg-300% glow-text"
          >
            Scale Without Limits.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10"
        >
          WEAI builds AI-powered automation systems that help global businesses scale faster, operate smarter, and grow without limits.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 mb-20"
        >
          <Button size="lg" className="h-14 px-8 text-lg font-semibold glow-box hover:scale-105 transition-transform" asChild>
            <a href="#contact">Start Automating</a>
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold border-primary/50 text-white hover:bg-primary/10 hover:scale-105 transition-transform" asChild>
            <a href="#services">Explore Services</a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 w-full max-w-4xl border-t border-white/10 pt-10"
        >
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold font-serif text-white glow-text">
              <AnimatedCounter value={500} suffix="+" />
            </span>
            <span className="text-sm text-muted-foreground mt-2">Clients</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold font-serif text-white glow-text">
              <AnimatedCounter value={98} suffix="%" />
            </span>
            <span className="text-sm text-muted-foreground mt-2">Success Rate</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold font-serif text-white glow-text">
              <AnimatedCounter value={50} suffix="+" />
            </span>
            <span className="text-sm text-muted-foreground mt-2">Countries</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold font-serif text-white glow-text">
              24/7
            </span>
            <span className="text-sm text-muted-foreground mt-2">AI Support</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
