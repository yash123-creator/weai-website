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
      className="service-card group flex flex-col h-full"
    >
      <style>{`
        .service-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 32px 24px;
          transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }
        .service-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(0,240,255,0.05), rgba(168,85,247,0.05));
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 0;
        }
        .service-card:hover {
          border-color: #00F0FF;
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,240,255,0.2);
        }
        .service-card:hover::before { opacity: 1; }
        .service-card > * { position: relative; z-index: 1; }

        .sc-icon-wrap {
          transition: all 0.4s ease;
        }
        .service-card:hover .sc-icon-wrap {
          transform: scale(1.15) rotate(5deg);
          filter: drop-shadow(0 0 10px rgba(0,240,255,0.6));
        }

        .sc-title {
          display: inline-block;
          padding: 4px 0;
          transition: all 0.3s ease;
          color: white;
        }
        .service-card:hover .sc-title {
          background: linear-gradient(135deg, #FF6B35, #F7931E);
          color: white;
          padding: 8px 16px;
          border-radius: 8px;
          box-shadow: 0 4px 15px rgba(255,107,53,0.4);
          transform: scale(1.02);
        }

        .sc-desc {
          transition: color 0.3s ease;
          color: hsl(var(--muted-foreground));
        }
        .service-card:hover .sc-desc { color: rgba(255,255,255,0.9); }

        .sc-learn {
          color: #00F0FF;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.875rem;
          font-weight: 500;
        }
        .service-card:hover .sc-learn { color: #FF6B35; }
        .sc-arrow { transition: transform 0.3s ease; }
        .service-card:hover .sc-arrow { transform: translateX(8px); }
      `}</style>

      <div className="sc-icon-wrap w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
        {icon}
      </div>

      <h3 className="sc-title text-xl font-bold font-serif mb-2">{title}</h3>

      <p className="sc-desc text-sm flex-grow mb-4">{description}</p>

      <Link href="/#contact" className="sc-learn mt-auto w-fit">
        Learn More <ArrowRight className="sc-arrow w-4 h-4" />
      </Link>
    </motion.div>
  );
}
