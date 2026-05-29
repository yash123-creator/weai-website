import { motion } from "framer-motion";
import { Bot, PhoneCall, Database, Briefcase, Paintbrush, Monitor, Smartphone, MessageSquare, Building2, Share2, Users, ShieldCheck, PenTool, TrendingUp } from "lucide-react";
import ServiceCard from "../ServiceCard";

const services = [
  { icon: <Bot />, title: "AI Automation", description: "End-to-end operational automation using cutting-edge LLMs and workflow engines." },
  { icon: <PhoneCall />, title: "AI Calling Agents", description: "Voice AI that sounds human, capable of handling sales, support, and bookings 24/7." },
  { icon: <Database />, title: "CRM Systems", description: "Custom intelligent CRM setups tailored to your specific business pipeline." },
  { icon: <Briefcase />, title: "CRL Solutions", description: "Advanced customer relationship lifecycle management powered by predictive AI." },
  { icon: <Paintbrush />, title: "UI/UX Design", description: "Stunning, high-converting interfaces designed for the modern digital landscape." },
  { icon: <Monitor />, title: "Website Development", description: "Blazing fast, SEO-optimized web platforms built on React and Next.js." },
  { icon: <Smartphone />, title: "Application Development", description: "Native and cross-platform mobile applications with AI integration at their core." },
  { icon: <MessageSquare />, title: "AI Chatbots", description: "Context-aware conversational agents trained specifically on your company data." },
  { icon: <Building2 />, title: "AI Business Systems", description: "Holistic organizational restructuring utilizing intelligent software architecture." },
  { icon: <Share2 />, title: "Social Media Automation", description: "Content generation, scheduling, and engagement handled entirely by AI." },
  { icon: <Users />, title: "Automated Customer Chats", description: "Omnichannel messaging automation across WhatsApp, Instagram, and SMS." },
  { icon: <ShieldCheck />, title: "Business Verification Services", description: "Streamlined automated compliance, KYC, and operational verification." },
  { icon: <PenTool />, title: "Custom Branding Solutions", description: "AI-assisted brand identity creation, from logo design to brand voice modeling." },
  { icon: <TrendingUp />, title: "Digital Growth Solutions", description: "Data-driven marketing strategies optimized automatically for maximum ROI." },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-serif glow-text text-white mb-4">Our AI-Powered Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Comprehensive automation and digital solutions designed to replace manual effort with intelligent systems.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <ServiceCard
              key={service.title}
              index={idx}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
