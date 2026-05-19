"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Início", href: "#inicio", active: true },
  { name: "Clínica", href: "#clinica", active: false },
  { name: "Serviços", href: "#servicos", active: false },
  { name: "Equipe", href: "#equipe", active: false },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [activeLink, setActiveLink] = useState("#inicio");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Initial entry animation for Navbar
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    // Watch scrolls to update active link
    const handleScroll = () => {
      const scrollPos = window.scrollY + 100;
      const sections = ["inicio", "clinica", "servicos", "equipe", "contato"];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveLink(`#${sectionId}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md shadow-sm"
    >
      <div className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-gutter py-4">
        <span className="font-display-lg text-headline-md text-primary tracking-tight">
          Odonto Sales <span className="text-champagne">Cabo Frio</span>
        </span>
        
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((item) => {
            const isActive = activeLink === item.href;
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setActiveLink(item.href)}
                className={`font-label-lg text-label-lg uppercase tracking-wider transition-colors ${
                  isActive
                    ? "text-secondary font-bold border-b-2 border-secondary pb-1"
                    : "text-on-surface-variant hover:text-secondary"
                }`}
              >
                {item.name}
              </a>
            );
          })}
          <a
            href="#contato"
            onClick={() => setActiveLink("#contato")}
            className="bg-champagne text-navy-deep px-6 py-3 rounded-full font-button text-button hover:opacity-90 transition-opacity"
          >
            Agendar Consulta
          </a>
        </div>

        <button
          className="md:hidden text-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="material-symbols-outlined text-3xl">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-surface-variant py-4 px-margin-mobile flex flex-col gap-4 animate-fade-in">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => {
                setActiveLink(item.href);
                setMobileMenuOpen(false);
              }}
              className="text-on-surface-variant hover:text-secondary transition-colors font-label-lg text-label-lg uppercase tracking-wider block py-2"
            >
              {item.name}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => {
              setActiveLink("#contato");
              setMobileMenuOpen(false);
            }}
            className="bg-champagne text-navy-deep px-6 py-3 rounded-full font-button text-button hover:opacity-90 transition-opacity text-center block"
          >
            Agendar Consulta
          </a>
        </div>
      )}
    </nav>
  );
}
