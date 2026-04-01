import { useState, useEffect } from "react";
import logo from "@/assets/logo.jpg";
import { useSound } from "@/contexts/SoundContext";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { playHover, playClick } = useSound();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    playClick();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out opacity-0 animate-fade-in ${
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-gold/10 shadow-[0_2px_20px_hsl(var(--gold)/0.05)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between h-16 md:h-20">
        <a
          href="#home"
          onClick={(e) => handleClick(e, "#home")}
          onMouseEnter={playHover}
          className="flex items-center gap-3 group"
        >
          <img
            src={logo}
            alt="TOBAMINE Empire"
            className="w-9 h-9 rounded-full object-cover border border-gold/20 transition-all duration-500 group-hover:border-gold/50 group-hover:shadow-[0_0_12px_hsl(var(--gold)/0.15)]"
          />
          <span className="font-display text-sm md:text-base tracking-[0.15em] text-gold/80 transition-all duration-300 group-hover:text-gold group-hover:gold-glow hidden sm:inline">
            TOBAMINE
          </span>
        </a>

        <div className="flex items-center gap-6 md:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              onMouseEnter={playHover}
              className="relative font-body text-xs md:text-sm tracking-[0.2em] uppercase text-foreground/60 transition-all duration-300 hover:text-gold hover:gold-glow after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-px after:bg-gold/60 after:scale-x-0 after:origin-right after:transition-transform after:duration-500 hover:after:scale-x-100 hover:after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
