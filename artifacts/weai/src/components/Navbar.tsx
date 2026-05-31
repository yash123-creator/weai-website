import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "/#services" },
    { name: "About", href: "/#about" },
    { name: "Why Us", href: "/#why-us" },
    { name: "Case Studies", href: "/#case-studies" },
    { name: "FAQ", href: "/#faq" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <style>{`
        @keyframes logoPulse {
          0%, 100% { box-shadow: 0 4px 20px rgba(0,240,255,0.15); border-color: rgba(0,240,255,0.3); }
          50%        { box-shadow: 0 4px 25px rgba(0,240,255,0.3);  border-color: rgba(0,240,255,0.5); }
        }
        .logo-frame {
          width: 60px; height: 60px;
          background: rgba(255,255,255,0.05);
          border: 2px solid rgba(0,240,255,0.3);
          border-radius: 50%;
          padding: 5px;
          display: flex; align-items: center; justify-content: center;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          animation: logoPulse 3s ease-in-out infinite;
        }
        .logo-frame:hover {
          border-color: #00F0FF;
          box-shadow: 0 8px 30px rgba(0,240,255,0.4);
          transform: scale(1.05) rotate(5deg);
          background: rgba(0,240,255,0.1);
        }
        .logo-frame .logo-img {
          height: 50px; width: auto; object-fit: contain;
          transition: transform 0.3s ease;
          z-index: 1;
        }
        .logo-frame:hover .logo-img { transform: scale(1.1); }

        @media (max-width: 768px) {
          .logo-frame { width: 50px; height: 50px; }
          .logo-frame .logo-img { height: 42px; }
        }
      `}</style>

      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "glass py-3 shadow-lg shadow-black/50" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/" className="inline-block">
            <div className="logo-frame">
              <img src="/logo.png" alt="WeAI" className="logo-img" />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button className="glow-box bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-6 transition-all hover:scale-105" asChild>
              <a href="/#contact">Book Consultation</a>
            </Button>
          </nav>

          {/* Mobile Nav Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
            data-testid="button-mobile-menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden glass absolute top-full left-0 w-full p-4 flex flex-col gap-4 border-t border-white/10 shadow-xl">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-white p-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Button className="w-full mt-4" asChild>
              <a href="/#contact" onClick={() => setIsOpen(false)}>Book Consultation</a>
            </Button>
          </div>
        )}
      </header>
    </>
  );
}
