import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-16">
      <style>{`
        @keyframes logoPulse {
          0%, 100% { box-shadow: 0 4px 20px rgba(0,240,255,0.15); border-color: rgba(0,240,255,0.3); }
          50%        { box-shadow: 0 4px 25px rgba(0,240,255,0.3);  border-color: rgba(0,240,255,0.5); }
        }
        .footer-logo-frame {
          width: 70px; height: 70px;
          background: rgba(255,255,255,0.05);
          border: 2px solid rgba(0,240,255,0.3);
          border-radius: 50%;
          padding: 6px;
          display: flex; align-items: center; justify-content: center;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          animation: logoPulse 3s ease-in-out infinite;
        }
        .footer-logo-frame:hover {
          border-color: #00F0FF;
          box-shadow: 0 8px 30px rgba(0,240,255,0.4);
          transform: scale(1.05) rotate(5deg);
          background: rgba(0,240,255,0.1);
        }
        .footer-logo-frame .footer-logo-img {
          height: 55px; width: auto; object-fit: contain;
          transition: transform 0.3s ease;
        }
        .footer-logo-frame:hover .footer-logo-img { transform: scale(1.1); }
      `}</style>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="inline-block mb-5">
              <div className="footer-logo-frame">
                <img src="/logo.png" alt="WeAI Logo" className="footer-logo-img" />
              </div>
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
