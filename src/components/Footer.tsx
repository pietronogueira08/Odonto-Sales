"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-primary py-section-padding-mobile md:py-section-padding-desktop border-t border-on-primary-fixed-variant"
    >
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <span className="font-display-lg text-headline-md text-on-primary dark:text-primary-fixed block mb-2">
              Odonto Sales <span className="text-champagne">Cabo Frio</span>
            </span>
            <p className="text-on-primary-fixed-variant max-w-sm">
              Excelência em sorrisos e cuidado premium com a sua saúde bucal no Rio de Janeiro.
            </p>
          </div>
          
          <div className="flex gap-12 text-center md:text-right">
            <div className="space-y-4">
              <p className="font-bold text-on-primary">Navegação</p>
              <nav className="flex flex-col gap-2">
                <a
                  className="text-on-primary-fixed-variant hover:text-secondary-fixed transition-colors"
                  href="#inicio"
                >
                  Início
                </a>
                <a
                  className="text-on-primary-fixed-variant hover:text-secondary-fixed transition-colors"
                  href="#clinica"
                >
                  Clínica
                </a>
                <a
                  className="text-on-primary-fixed-variant hover:text-secondary-fixed transition-colors"
                  href="#servicos"
                >
                  Serviços
                </a>
              </nav>
            </div>
            
            <div className="space-y-4">
              <p className="font-bold text-on-primary">Institucional</p>
              <nav className="flex flex-col gap-2">
                <a
                  className="text-on-primary-fixed-variant hover:text-secondary-fixed transition-colors"
                  href="#"
                >
                  Privacidade
                </a>
                <a
                  className="text-on-primary-fixed-variant hover:text-secondary-fixed transition-colors"
                  href="#"
                >
                  Termos de Uso
                </a>
                <a
                  className="text-on-primary-fixed-variant hover:text-secondary-fixed transition-colors"
                  href="#"
                >
                  Blog
                </a>
              </nav>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-on-primary-fixed-variant text-sm">
            © 2024 Odonto Sales Cabo Frio. Excelência em Sorrisos.
          </p>
          <div className="flex gap-6">
            <a
              className="text-on-primary-fixed-variant hover:text-secondary-fixed transition-transform hover:-translate-y-1"
              href="#"
            >
              <span className="material-symbols-outlined">face_nod</span>
            </a>
            <a
              className="text-on-primary-fixed-variant hover:text-secondary-fixed transition-transform hover:-translate-y-1"
              href="#"
            >
              <span className="material-symbols-outlined">photo_camera</span>
            </a>
            <a
              className="text-on-primary-fixed-variant hover:text-secondary-fixed transition-transform hover:-translate-y-1"
              href="#"
            >
              <span className="material-symbols-outlined">smart_display</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
