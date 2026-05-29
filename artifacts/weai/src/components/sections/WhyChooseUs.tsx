import { motion } from "framer-motion";
import { Globe, Cpu, Layers, Headphones, BarChart3, Settings2 } from "lucide-react";
import AnimatedCounter from "../AnimatedCounter";

const features = [
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Global Reach",
    stat: 50,
    statSuffix: "+ Countries",
    description: "We serve clients across 50+ countries with localized AI solutions that understand cultural and business nuances worldwide.",
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "Cutting-Edge AI",
    stat: 15,
    statSuffix: "+ AI Models",
    description: "Access to the world's most advanced AI — GPT-4, Claude, Gemini, and proprietary fine-tuned models built specifically for business automation.",
  },
  {
    icon: <Layers className="w-8 h-8" />,
    title: "End-to-End Solutions",
    stat: 100,
    statSuffix: "% Managed",
    description: "From ideation to deployment and maintenance — we own the full lifecycle of every automation system we deliver.",
  },
  {
    icon: <Headphones className="w-8 h-8" />,
    title: "24/7 AI Support",
    stat: 24,
    statSuffix: "/7 Uptime",
    description: "Our systems never sleep. Dedicated monitoring, automated alerts, and rapid human escalation ensure your operations run around the clock.",
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: "Proven Track Record",
    stat: 98,
    statSuffix: "% Success",
    description: "We have a 98% project success rate across 500+ engagements — measured by client-defined KPIs, not our own metrics.",
  },
  {
    icon: <Settings2 className="w-8 h-8" />,
    title: "Custom-Tailored Systems",
    stat: 0,
    statSuffix: "Templates Used",
    description: "No generic templates. Every system is purpose-built for your specific workflows, tech stack, and business goals.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 relative z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-primary tracking-widest uppercase mb-4">Why WEAI</span>
          <h2 className="text-4xl md:text-5xl font-bold font-serif glow-text text-white mb-4">
            The Standard Others Aspire To
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We don't just build automation — we engineer competitive advantages that compound over time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative glass rounded-2xl p-8 neon-border hover:-translate-y-2 transition-all duration-300 cursor-default"
            >
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-2 h-2 rounded-full bg-accent animate-ping" />
              </div>

              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary/20 group-hover:shadow-[0_0_30px_rgba(0,102,255,0.3)] transition-all duration-300">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold font-serif text-white mb-2">{feature.title}</h3>

              <div className="text-3xl font-bold text-primary glow-text mb-4">
                {feature.stat === 0 ? (
                  <span>Zero</span>
                ) : (
                  <AnimatedCounter value={feature.stat} suffix={feature.statSuffix} />
                )}
              </div>

              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
