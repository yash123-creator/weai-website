import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

const sections = [
  {
    title: "1. Introduction",
    content: `WEAI ("we", "our", or "us") is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website weai.co.in or engage our services.

Please read this policy carefully. If you disagree with its terms, please discontinue use of our site and services.`,
  },
  {
    title: "2. Information We Collect",
    content: `We may collect the following categories of information:

Personal Identification Information: Name, email address, phone number, company name, and job title provided through contact forms, consultations, or service agreements.

Business Information: Details about your business operations, workflows, technology stack, and goals shared during project engagements.

Usage Data: IP address, browser type, pages visited, time spent on our website, and referring URLs — collected automatically via analytics tools.

Communication Records: Emails, chat logs, and call recordings (where legally permitted and disclosed) for quality and training purposes.

Payment Information: Billing details processed securely through third-party payment processors. We do not store full payment card details.`,
  },
  {
    title: "3. How We Use Your Information",
    content: `We use the information we collect to:

— Provide, operate, and maintain our services
— Process transactions and send related information
— Respond to inquiries and provide customer support
— Send project updates, invoices, and operational communications
— Improve our website, products, and services
— Send marketing communications (with your consent; you may opt out at any time)
— Comply with legal obligations and enforce our terms
— Protect against fraudulent or unauthorized activity`,
  },
  {
    title: "4. Data Storage and Security",
    content: `Your information is stored on secure servers operated by SOC 2 certified cloud providers including AWS, Google Cloud, and Microsoft Azure. We implement industry-standard security measures including:

— End-to-end encryption for data in transit (TLS 1.3)
— AES-256 encryption for data at rest
— Role-based access controls limiting data access to authorized personnel
— Regular security audits and vulnerability assessments
— Multi-factor authentication on all internal systems

While we implement strong security measures, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security but commit to promptly notifying you of any confirmed data breach affecting your information.`,
  },
  {
    title: "5. Third-Party Sharing",
    content: `We do not sell, trade, or rent your personal information to third parties. We may share your information with:

Service Providers: Trusted third-party vendors who assist us in operating our website and delivering services (e.g., cloud hosting, analytics, payment processing) — bound by confidentiality agreements.

Legal Requirements: When required by law, court order, or government authority.

Business Transfers: In connection with a merger, acquisition, or sale of assets, with appropriate notice to affected users.

We ensure all third parties maintain adequate privacy protections consistent with this policy.`,
  },
  {
    title: "6. Cookies and Tracking",
    content: `Our website uses cookies and similar tracking technologies to enhance your experience. These include:

Essential Cookies: Required for website functionality. Cannot be disabled.
Analytics Cookies: Help us understand how visitors interact with our site (e.g., Google Analytics).
Marketing Cookies: Used to deliver relevant advertisements (only with your consent).

You can control cookies through your browser settings. Disabling certain cookies may affect website functionality. We honor "Do Not Track" browser signals where technically feasible.`,
  },
  {
    title: "7. Your Rights",
    content: `Depending on your location, you may have the following rights regarding your personal data:

— Right to Access: Request a copy of the personal data we hold about you
— Right to Rectification: Request correction of inaccurate or incomplete data
— Right to Erasure: Request deletion of your personal data ("right to be forgotten")
— Right to Restrict Processing: Request that we limit how we use your data
— Right to Data Portability: Receive your data in a structured, machine-readable format
— Right to Object: Object to processing of your data for marketing purposes

To exercise any of these rights, contact us at contact@weai.co.in. We will respond within 30 days.`,
  },
  {
    title: "8. International Transfers",
    content: `WEAI operates globally and may transfer your personal information to countries outside your jurisdiction. We ensure appropriate safeguards are in place for international transfers, including standard contractual clauses approved by relevant data protection authorities.`,
  },
  {
    title: "9. Changes to This Policy",
    content: `We may update this Privacy Policy periodically. We will notify you of significant changes by posting the new policy on this page with an updated date and, where appropriate, via email notification. We encourage you to review this policy regularly.`,
  },
  {
    title: "10. Contact Us",
    content: `For privacy-related inquiries, requests, or complaints:

Email: contact@weai.co.in
Phone: +91 98765 43210
Website: weai.co.in

Last updated: January 2025`,
  },
];

export default function Privacy() {
  return (
    <div className="bg-background min-h-screen text-foreground">
      <div className="pt-32 pb-16 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/10 rounded-full blur-[80px]" />
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Privacy Policy</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary mb-4"
          >
            Privacy Policy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Last updated: January 2025 &bull; Your privacy is our commitment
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
