import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="inline-block mb-4">
              <img
                src="/logo.png"
                alt="WeAI Logo"
                className="logo w-auto object-contain transition-transform duration-300 hover:scale-105"
                style={{ height: "48px" }}
              />
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              The elite international AI automation agency. We build AI-powered systems that help global businesses scale faster, operate smarter, and grow without limits.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/#services" className="hover:text-primary transition-colors">AI Automation</a></li>
              <li><a href="/#services" className="hover:text-primary transition-colors">AI Calling Agents</a></li>
              <li><a href="/#services" className="hover:text-primary transition-colors">CRM Systems</a></li>
              <li><a href="/#services" className="hover:text-primary transition-colors">AI Chatbots</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="/#case-studies" className="hover:text-primary transition-colors">Case Studies</a></li>
              <li><a href="/#faq" className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="/#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/terms" className="hover:text-primary transition-colors">Terms and Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/refund" className="hover:text-primary transition-colors">Refund Policy</Link></li>
              <li><Link href="/disclaimer" className="hover:text-primary transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} WEAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
