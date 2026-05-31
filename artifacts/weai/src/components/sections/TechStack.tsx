import { motion } from "framer-motion";
import {
  SiReact, SiNodedotjs, SiPython, SiOpenai, SiMake, SiZapier, SiTwilio,
  SiGooglecloud, SiMongodb, SiPostgresql, SiRedis, SiDocker, SiAnthropic
} from "react-icons/si";
import { Cloud, Workflow } from "lucide-react";

interface Tech {
  icon: React.ReactNode;
  name: string;
  color: string;
}

const techs: Tech[] = [
  { icon: <SiReact />, name: "React", color: "#61DAFB" },
  { icon: <SiNodedotjs />, name: "Node.js", color: "#339933" },
  { icon: <SiPython />, name: "Python", color: "#3776AB" },
  { icon: <SiOpenai />, name: "OpenAI", color: "#00A67E" },
  { icon: <SiAnthropic />, name: "Anthropic", color: "#D97706" },
  { icon: <Workflow className="w-8 h-8" />, name: "n8n", color: "#EA4B71" },
  { icon: <SiMake />, name: "Make.com", color: "#6D00CC" },
  { icon: <SiZapier />, name: "Zapier", color: "#FF4A00" },
  { icon: <SiTwilio />, name: "Twilio", color: "#F22F46" },
  { icon: <Cloud className="w-8 h-8" />, name: "AWS", color: "#FF9900" },
  { icon: <SiGooglecloud />, name: "Google Cloud", color: "#4285F4" },
  { icon: <Cloud className="w-8 h-8" />, name: "Azure", color: "#0078D4" },
  { icon: <SiMongodb />, name: "MongoDB", color: "#47A248" },
  { icon: <SiPostgresql />, name: "PostgreSQL", color: "#336791" },
  { icon: <SiRedis />, name: "Redis", color: "#DC382D" },
  { icon: <SiDocker />, name: "Docker", color: "#2496ED" },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-24 relative z-10 bg-black/40 border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-primary tracking-widest uppercase mb-4">Powered By</span>
          <h2 className="text-4xl md:text-5xl font-bold font-serif glow-text text-white mb-4">Technology Stack</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We work with the world's most powerful AI and cloud infrastructure platforms to deliver enterprise-grade automation.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {techs.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ scale: 1.12, y: -6 }}
              className="group glass rounded-2xl p-4 flex flex-col items-center gap-3 cursor-default
                         border border-white/10 transition-all duration-300
                         hover:border-[#00F0FF] hover:shadow-[0_16px_32px_rgba(0,240,255,0.2)]
                         hover:bg-gradient-to-br hover:from-[rgba(0,240,255,0.05)] hover:to-[rgba(168,85,247,0.05)]"
              data-testid={`card-tech-${tech.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
            >
              <div
                className="text-3xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
                style={{
                  color: tech.color,
                  filter: `drop-shadow(0 0 8px ${tech.color}40)`,
                }}
              >
                {tech.icon}
              </div>
              <span className="text-xs text-muted-foreground group-hover:text-white transition-colors text-center leading-tight">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
