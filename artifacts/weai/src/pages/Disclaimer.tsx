import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

const sections = [
  {
    title: "1. General Disclaimer",
    content: `The information, services, and products provided by WEAI ("Company", "we", "our", or "us") on weai.co.in are provided for general informational and commercial purposes only. While we strive to maintain accuracy and quality in all our offerings, WEAI makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of any information, service, or related materials.

Any reliance you place on such information is strictly at your own risk. WEAI shall not be held liable for any loss or damage arising from your use of our website or services.`,
  },
  {
    title: "2. AI Performance Disclaimer",
    content: `Artificial intelligence and machine learning systems, including those developed and deployed by WEAI, operate based on statistical models, training data, and probabilistic algorithms. As such:

— AI outputs may contain errors, inaccuracies, or unexpected results
— AI systems may not account for edge cases, uncommon scenarios, or novel situations
— AI model performance may vary based on input quality, data volume, and environmental factors
— No AI system, including WEAI's proprietary solutions, can guarantee 100% accuracy or reliability
— AI calling agents and chatbots may occasionally misunderstand or misinterpret user inputs

WEAI's AI systems are designed and tested to perform at the highest commercially viable standards, but the inherent limitations of AI technology must be acknowledged and accounted for in client implementations.`,
  },
  {
    title: "3. Results Not Guaranteed",
    content: `WEAI does not guarantee specific business outcomes, revenue increases, cost reductions, lead generation numbers, conversion rates, or any other business metrics as a result of using our services.

Case studies, testimonials, and performance metrics referenced on our website represent past results achieved by specific clients under specific circumstances. These results are not typical and should not be interpreted as a guarantee of similar outcomes for your business.

Business results depend on many factors outside WEAI's control including market conditions, competitive landscape, product quality, team execution, regulatory environment, and broader economic factors. Client responsibility for business strategy and execution remains paramount.`,
  },
  {
    title: "4. Third-Party Platform Disclaimer",
    content: `Many WEAI services integrate with third-party platforms including social media networks, CRM systems, communication tools, cloud providers, and AI model providers. WEAI:

— Has no control over third-party platform policies, availability, or changes
— Cannot guarantee that third-party integrations will remain functional following platform updates
— Is not responsible for account restrictions, suspensions, or bans imposed by third-party platforms
— Cannot guarantee third-party API availability, rate limits, or data handling practices
— Is not affiliated with or endorsed by third-party platforms unless explicitly stated

Changes to third-party platforms, APIs, or policies occurring after project delivery are outside WEAI's scope of responsibility unless covered by a separate maintenance agreement.`,
  },
  {
    title: "5. Professional Advice Disclaimer",
    content: `Content on weai.co.in and communications from WEAI team members do not constitute legal, financial, accounting, medical, or any other form of professional advice. Nothing provided by WEAI should be relied upon as a substitute for professional consultation with qualified advisors in the relevant field.

WEAI does not provide legal compliance advice. Clients are solely responsible for ensuring their use of AI systems, data collection practices, and automated communications comply with applicable laws including GDPR, CCPA, DPDP Act, CAN-SPAM, TCPA, and other relevant regulations in their jurisdiction.`,
  },
  {
    title: "6. Website Content Disclaimer",
    content: `WEAI makes every effort to ensure the website is up-to-date and accurate. However, we do not warrant that the website will be available at all times, free from errors, or that information is current. We reserve the right to modify, update, or remove any content at any time without notice.

Links to external websites are provided for convenience only. WEAI does not endorse, control, or accept responsibility for the content of external sites. Visiting external sites is at your own risk.`,
  },
  {
    title: "7. Contact",
    content: `For questions regarding this Disclaimer:

Email: contact@weai.co.in
Phone: +91 98765 43210
Website: weai.co.in

Last updated: January 2025`,
  },
];

export default function Disclaimer() {
  return (
    <div className="bg-background min-h-screen text-foreground">
      <div className="pt-32 pb-16 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-orange-500/10 rounded-full blur-[80px]" />
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Disclaimer</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-primary mb-4"
          >
            Disclaimer
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Last updated: January 2025 &bull; Please read carefully before using our services
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <div className="space-y-8">
          {sections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass rounded-2xl p-8 border-white/10"
            >
              <h2 className="text-xl font-bold font-serif text-white mb-4">{section.title}</h2>
              {section.content.split("\n\n").map((para, pIdx) => (
                <p key={pIdx} className="text-muted-foreground leading-relaxed mb-4 last:mb-0 whitespace-pre-line">
                  {para}
                </p>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
