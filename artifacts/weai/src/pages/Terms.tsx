import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

const sections = [
  {
    title: "1. Introduction",
    content: `These Terms and Conditions ("Terms") govern your use of services provided by WEAI ("Company", "we", "our", or "us") at weai.co.in. By engaging our services or accessing our website, you agree to be bound by these Terms in full. If you disagree with any part of these Terms, you must not use our services.

These Terms apply to all clients, visitors, and individuals who access or use our services. WEAI reserves the right to update these Terms at any time, and continued use of our services constitutes acceptance of the updated Terms.`,
  },
  {
    title: "2. Services",
    content: `WEAI provides AI automation, digital transformation, and technology services including but not limited to: AI Automation, AI Calling Agents, CRM Systems, CRL Solutions, UI/UX Design, Website Development, Application Development, AI Chatbots, AI Business Systems, Social Media Automation, Automated Customer Chats, Business Verification Services, Custom Branding Solutions, and Digital Growth Solutions.

All services are delivered as described in individual project agreements or statements of work. WEAI reserves the right to modify, suspend, or discontinue any service at any time with reasonable notice to affected clients.`,
  },
  {
    title: "3. Payment Terms",
    content: `All payments must be made as specified in the project agreement. WEAI requires a deposit (typically 50%) before project commencement. Remaining balances are due upon project delivery or as per milestone schedules outlined in the project agreement.

Invoices are due within 7 business days of issuance unless otherwise agreed in writing. Late payments may incur a 2% monthly interest charge. WEAI reserves the right to suspend or terminate services for accounts with outstanding balances exceeding 30 days.`,
  },
  {
    title: "4. Intellectual Property",
    content: `Upon receipt of full payment, all custom deliverables created specifically for the client (website code, designs, automation workflows, etc.) are assigned to the client. WEAI retains ownership of all pre-existing intellectual property, frameworks, tools, methodologies, and proprietary systems used in the delivery of services.

WEAI retains the right to display completed projects in its portfolio unless the client requests confidentiality in writing. Third-party software, APIs, and AI models used in project delivery remain subject to their respective licenses and terms.`,
  },
  {
    title: "5. Limitation of Liability",
    content: `WEAI provides services on an "as-is" and "as-available" basis. While reasonable efforts are made to ensure quality, performance, and reliability, WEAI makes no guarantees regarding uninterrupted operation, error-free performance, business outcomes, revenue generation, platform approvals, account verification, third-party platform decisions, or future compatibility.

To the maximum extent permitted by applicable law, WEAI, its directors, employees, contractors, affiliates, and partners shall not be liable for any direct, indirect, incidental, consequential, special, punitive, or exemplary damages arising from or related to the use of, inability to use, implementation of, or reliance upon any service provided.

Clients acknowledge that all services involving AI systems, automation tools, software integrations, APIs, social media platforms, third-party providers, websites, applications, CRM systems, communication systems, and digital infrastructure may be subject to external factors beyond WEAI's control.

The client assumes full responsibility for business decisions, implementation, compliance, data usage, content usage, regulatory obligations, and operational outcomes resulting from the use of services provided by WEAI.

Any modifications, misuse, third-party alterations, platform updates, API changes, account restrictions, suspensions, policy changes, security incidents, or compatibility issues occurring after project delivery shall be the sole responsibility of the client unless otherwise agreed in a separate written maintenance agreement.

The total liability of WEAI, if any, shall never exceed the amount paid by the client for the specific service giving rise to the claim.`,
    highlight: true,
  },
  {
    title: "6. Confidentiality",
    content: `Both parties agree to maintain the confidentiality of proprietary information shared during the course of engagement. WEAI will not disclose your business data, strategies, or proprietary processes to third parties without your explicit written consent. Clients must also maintain confidentiality regarding WEAI's proprietary methodologies and systems.`,
  },
  {
    title: "7. Termination",
    content: `Either party may terminate the agreement with written notice if the other party materially breaches these Terms and fails to remedy the breach within 14 days of notification. Upon termination, the client is responsible for payment of all work completed up to the termination date. WEAI will deliver all completed work and relevant project files upon receipt of final payment.`,
  },
  {
    title: "8. Governing Law",
    content: `These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these Terms or services provided by WEAI shall be subject to the exclusive jurisdiction of courts located in India. Both parties agree to attempt resolution through good-faith negotiation before pursuing legal action.`,
  },
  {
    title: "9. Contact",
    content: `For any questions regarding these Terms and Conditions, please contact us at:

Email: contact@weai.co.in
Phone: +91 98765 43210
Website: weai.co.in

Last updated: January 2025`,
  },
];

export default function Terms() {
  return (
    <div className="bg-background min-h-screen text-foreground">
      {/* Hero */}
      <div className="pt-32 pb-16 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[80px]" />
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Terms and Conditions</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold font-serif glow-text text-white mb-4"
          >
            Terms and Conditions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Last updated: January 2025 &bull; Effective immediately upon engagement
          </motion.p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 max-w-4xl py-16">
        <div className="space-y-8">
          {sections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`glass rounded-2xl p-8 ${section.highlight ? "border-primary/40 shadow-[0_0_30px_rgba(0,102,255,0.15)]" : "border-white/10"}`}
            >
              <h2 className={`text-xl font-bold font-serif mb-4 ${section.highlight ? "text-primary glow-text" : "text-white"}`}>
                {section.title}
              </h2>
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
