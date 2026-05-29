import { motion } from "framer-motion";
import { TrendingUp, ArrowRight } from "lucide-react";

const cases = [
  {
    industry: "E-Commerce",
    client: "Global Retail Brand",
    region: "Southeast Asia",
    headline: "300% Revenue Growth Through AI Automation",
    challenge: "A major retail brand was drowning in manual order processing, fragmented customer data, and zero personalization at scale.",
    solution: "We deployed an end-to-end AI automation stack: intelligent CRM, automated email sequences, AI-powered product recommendations, and 24/7 AI customer support.",
    metrics: [
      { label: "Revenue Increase", value: "300%" },
      { label: "Cost Reduction", value: "60%" },
      { label: "Support Tickets Resolved by AI", value: "92%" },
    ],
    color: "from-primary to-blue-400",
    glow: "shadow-[0_0_40px_rgba(0,102,255,0.2)]",
  },
  {
    industry: "Healthcare",
    client: "Multi-Clinic Provider",
    region: "Europe",
    headline: "80% Cost Reduction with AI Calling Agents",
    challenge: "A 50-clinic healthcare network spent over €2M annually on manual patient follow-up calls, appointment reminders, and intake coordination.",
    solution: "WEAI built a fully automated AI calling agent system capable of conducting natural, empathetic conversations in 8 languages — integrated directly with their EMR system.",
    metrics: [
      { label: "Operational Cost Reduction", value: "80%" },
      { label: "Patient Satisfaction Score", value: "4.8/5" },
      { label: "Appointment No-Shows Reduced", value: "72%" },
    ],
    color: "from-accent to-cyan-400",
    glow: "shadow-[0_0_40px_rgba(0,245,255,0.2)]",
  },
  {
    industry: "SaaS",
    client: "B2B Software Company",
    region: "North America",
    headline: "5x Qualified Leads Through AI CRM Implementation",
    challenge: "A fast-growing SaaS company was manually scoring leads, losing deals to slow follow-ups, and had zero visibility into their pipeline health.",
    solution: "We implemented a predictive AI CRM with automated lead scoring, intelligent follow-up sequences, and a real-time pipeline intelligence dashboard.",
    metrics: [
      { label: "Qualified Lead Growth", value: "5x" },
      { label: "Sales Cycle Reduction", value: "45%" },
      { label: "Pipeline Visibility", value: "100%" },
    ],
    color: "from-violet-500 to-purple-400",
    glow: "shadow-[0_0_40px_rgba(139,92,246,0.2)]",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 relative z-10 bg-black/40 border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-primary tracking-widest uppercase mb-4">Results That Speak</span>
          <h2 className="text-4xl md:text-5xl font-bold font-serif glow-text text-white mb-4">Case Studies</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Real businesses. Real transformations. Real numbers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cases.map((c, idx) => (
            <motion.div
              key={c.headline}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`group glass rounded-2xl p-8 neon-border hover:-translate-y-2 transition-all duration-300 ${c.glow} hover:${c.glow}`}
              data-testid={`card-case-study-${idx}`}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className={`text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-gradient-to-r ${c.color} text-black`}>
                  {c.industry}
                </span>
                <span className="text-xs text-muted-foreground">{c.region}</span>
              </div>

              <h3 className="text-xl font-bold font-serif text-white mb-4 leading-snug">{c.headline}</h3>

              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{c.challenge}</p>
              <p className="text-muted-foreground text-sm mb-8 leading-relaxed">{c.solution}</p>

              <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
                {c.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div className={`text-xl font-bold font-serif bg-clip-text text-transparent bg-gradient-to-r ${c.color} glow-text`}>
                      {m.value}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 leading-tight">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <TrendingUp className="w-4 h-4 mr-2" />
                <span>View Details</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
