import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Phone, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-md py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary text-primary-foreground p-2 rounded-lg group-hover:scale-110 transition-transform">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-xl leading-none uppercase tracking-wide">Cornerstone</span>
            <span className="text-xs font-semibold text-muted-foreground tracking-widest uppercase">Electrical Co.</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors uppercase tracking-wide"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-4">
            <a href="tel:07068574490" className="text-sm font-bold text-primary flex items-center gap-2">
              <Phone className="w-4 h-4" />
              0706 857 4490
            </a>
            <Button asChild className="bg-secondary hover:bg-secondary/90 text-white font-bold shadow-lg shadow-secondary/25">
              <a href="#contact">Get Quote</a>
            </Button>
          </div>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-10">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    className="text-lg font-bold uppercase"
                  >
                    {link.name}
                  </a>
                ))}
                <Button asChild className="w-full bg-secondary text-white font-bold mt-4">
                  <a href="tel:07068574490">Call Now</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
