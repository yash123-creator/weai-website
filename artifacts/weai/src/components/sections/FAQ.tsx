import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What industries does WEAI specialize in?",
    answer: "We work across a wide range of industries including e-commerce, healthcare, SaaS, real estate, financial services, hospitality, legal, and manufacturing. Our AI systems are custom-built for your specific industry requirements, workflows, and compliance needs.",
  },
  {
    question: "How long does it take to implement an AI automation system?",
    answer: "Project timelines vary based on complexity. Simple automations (chatbots, email sequences) typically take 1-2 weeks. Full-scale CRM integrations or AI calling agent systems range from 4-8 weeks. Enterprise-grade AI business systems can take 2-4 months. We provide a detailed project timeline during the initial consultation.",
  },
  {
    question: "Do I need technical expertise to use WEAI's systems?",
    answer: "Absolutely not. Our solutions are designed for business users, not engineers. We provide intuitive dashboards, training sessions, and documentation. Your team will be operational within days of delivery. We also offer ongoing support and management services if you prefer a fully hands-off experience.",
  },
  {
    question: "How does WEAI handle data security and privacy?",
    answer: "Data security is paramount at WEAI. We implement enterprise-grade encryption, strict data access controls, and comply with GDPR, HIPAA, and regional data protection regulations as applicable. We sign NDAs with all clients and never share your data with third parties. Our infrastructure runs on SOC 2 certified cloud providers.",
  },
  {
    question: "Can WEAI integrate with my existing tools and software?",
    answer: "Yes. Our systems are built to integrate with virtually any existing software — CRMs like Salesforce and HubSpot, ERPs, custom databases, communication tools like Slack and WhatsApp, e-commerce platforms, and hundreds of other applications via APIs and native integrations. We always start with a full tech stack audit.",
  },
  {
    question: "What AI models does WEAI use?",
    answer: "We use the latest frontier AI models including GPT-4o, Claude 3.5 Sonnet, Gemini Ultra, Llama 3, and domain-specific fine-tuned models trained on your proprietary data. We select the right model for each use case based on performance benchmarks, cost, latency, and privacy requirements.",
  },
  {
    question: "What happens after the project is delivered?",
    answer: "Every delivery includes a 30-day warranty period where we fix any bugs or performance issues at no charge. Post that, we offer flexible maintenance and optimization packages. Our premium clients get access to a dedicated account manager, continuous AI optimization cycles, and priority support.",
  },
  {
    question: "What is your pricing model?",
    answer: "We operate on a project-based pricing model — no hourly billing, no surprises. Pricing is scoped based on complexity, integration requirements, and deliverables. We offer starter, growth, and enterprise tiers. Book a free consultation to receive a customized quote within 24 hours.",
  },
  {
    question: "Can WEAI build AI systems that interact with customers directly?",
    answer: "Yes, and this is one of our core specializations. We build AI calling agents, chatbots, email agents, and WhatsApp/SMS automation systems that can handle entire customer conversations — from lead qualification and appointment booking to support resolution and payment collection — at scale.",
  },
  {
    question: "How is WEAI different from other AI agencies?",
    answer: "Most agencies resell pre-built templates. WEAI builds everything from scratch, trained on your data, optimized for your KPIs. We have a dedicated AI research team that works with frontier models and custom fine-tuning. We measure success by your results — revenue, cost savings, efficiency gains — not project completion.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-primary tracking-widest uppercase mb-4">Got Questions</span>
          <h2 className="text-4xl md:text-5xl font-bold font-serif glow-text text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Everything you need to know about partnering with WEAI.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="glass rounded-2xl px-6 border border-white/10 data-[state=open]:border-primary/40 data-[state=open]:shadow-[0_0_20px_rgba(0,102,255,0.15)] transition-all duration-300"
                data-testid={`faq-item-${idx}`}
              >
                <AccordionTrigger className="text-left text-white font-semibold hover:text-primary hover:no-underline py-6 text-base md:text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6 text-sm md:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
