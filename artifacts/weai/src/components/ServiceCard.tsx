import { motion } from "framer-motion";
import { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index: number;
}

export default function ServiceCard({ icon, title, description, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="neon-border glass p-6 rounded-2xl group flex flex-col h-full hover:-translate-y-2 transition-transform duration-300"
    >
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 group-hover:bg-[#0A0E1A]/20 group-hover:text-[#0A0E1A] group-hover:shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-serif text-white mb-2 transition-colors duration-300 group-hover:text-[#0A0E1A]">{title}</h3>
      <p className="text-muted-foreground text-sm flex-grow mb-4 transition-colors duration-300 group-hover:text-[#1F2937]">{description}</p>
      <Link href="/#contact" className="flex items-center text-primary text-sm font-medium mt-auto w-fit transition-colors duration-300 group-hover:text-[#0A0E1A]">
        Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 group-hover:text-[#0A0E1A]" />
      </Link>
    </motion.div>
  );
}
