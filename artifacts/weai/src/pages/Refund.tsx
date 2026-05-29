import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

const sections = [
  {
    title: "1. Overview",
    content: `This Refund Policy outlines WEAI's approach to refunds and cancellations for services rendered. By engaging WEAI's services, you acknowledge and agree to the terms set forth in this policy.

WEAI delivers highly customized, time-intensive AI and digital services. Due to the bespoke nature of our work, our refund policy reflects the investment of resources committed from the moment a project commences.`,
  },
  {
    title: "2. Non-Refundable Services",
    content: `The following services are non-refundable once work has commenced:

— Custom AI systems and automation workflows (once development begins)
— AI Calling Agents built and trained on client data
— Custom CRM implementations and integrations
— Website and application development (after design approval and development start)
— AI Chatbot training and deployment
— Custom branding and design work (after initial concepts are delivered)
— Social media automation systems (after configuration and testing)
— Business verification and compliance systems

Work is considered "commenced" from the date of project kickoff confirmation and initial payment receipt, or from the date the client approves any deliverable, whichever is earlier.`,
  },
  {
    title: "3. Refund Eligibility Window",
    content: `A full refund of the initial deposit may be considered only under the following strict conditions:

— The refund request is submitted within 7 calendar days of the project kickoff date
— No development work, design work, or custom configurations have been initiated by the WEAI team
— No strategy sessions, kick-off calls, or technical scoping sessions have been conducted beyond the initial consultation
— The request is submitted in writing to contact@weai.co.in with your project reference number

Refund requests submitted after the 7-day window or after any project work has commenced will not be honored.`,
  },
  {
    title: "4. Partial Refunds",
    content: `In exceptional circumstances where a project is terminated by WEAI before completion (not due to client breach), WEAI may offer a partial refund proportional to the work not yet completed. This will be calculated and communicated in writing.

Partial refunds are assessed on a case-by-case basis and are entirely at WEAI's discretion. We do not offer partial refunds for:

— Dissatisfaction with AI model outputs or automation performance that meets agreed specifications
— Change of business direction or strategy by the client after project commencement
— Third-party platform changes, API deprecations, or policy updates affecting service functionality
— Delays caused by the client's failure to provide required assets, access, or feedback`,
  },
  {
    title: "5. Disputes and Resolution",
    content: `If you believe you have grounds for a refund not covered by the standard policy, we encourage you to contact us first. We are committed to fair resolution and will review all disputes in good faith.

To raise a dispute:
1. Email contact@weai.co.in with subject line "Refund Dispute — [Your Project Name]"
2. Include your project reference number, dates of engagement, and detailed reason for the dispute
3. Our team will respond within 5 business days with a resolution proposal

Escalation to legal proceedings should only occur after good-faith negotiation has been exhausted. Any disputes are governed by Indian law.`,
  },
  {
    title: "6. Cancellation by Client",
    content: `If a client cancels a project in progress, the following applies:

— All work completed up to the cancellation date is billable and must be paid in full
— Any advance payments made will be applied against work completed
— If advance payments do not cover completed work, the client is liable for the difference
— WEAI will deliver all completed deliverables upon receipt of any outstanding balance

Written cancellation notice must be sent to contact@weai.co.in. Verbal cancellations are not accepted.`,
  },
  {
    title: "7. Contact for Refund Requests",
    content: `All refund requests must be submitted in writing:

Email: contact@weai.co.in
Subject Line: Refund Request — [Project Name / Reference Number]
Phone: +91 98765 43210

Response Time: Within 3 business days for refund eligibility assessment.

Last updated: January 2025`,
  },
];

export default function Refund() {
  return (
    <div className="bg-background min-h-screen text-foreground">
      <div className="pt-32 pb-16 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-500/10 to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-violet-500/10 rounded-full blur-[80px]" />
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Refund Policy</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-primary mb-4"
          >
            Refund Policy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Last updated: January 2025 &bull; Transparent and fair terms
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
