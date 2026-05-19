"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-section-padding-mobile md:py-section-padding-desktop bg-surface-container-low"
      id="clinica"
    >
      <div
        ref={containerRef}
        className="max-w-container-max mx-auto px-margin-mobile md:px-gutter grid md:grid-cols-2 gap-16 items-center"
      >
        <div className="relative">
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-champagne/10 rounded-full blur-3xl"></div>
          <img
            alt="Dra. Anya Sharma smiling in her dental office"
            className="rounded-xl luxury-shadow relative z-10 w-full aspect-square object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNP3LteR7d3ke6grCq2xSEfAgn1mvnkLCP6rAmGYQeAFgS_vUwB7xo9HFiLaaqOv5W5VAkQUjbWIi18CqVnStht4RnfbmW03OTiKzwQRny2DRUxXNX42qNL-Gema1lgXhTsG3JqRU9mdVh2693PpVAAqdeO17nHDwAMhmB62VGdO3T9Km5GtD8EJMjxJrVfTIX8bzu3H8yJaXQnovtxvdw-zYqjKpoaRKQVaf_yGKoWniGV1o4RtgXasaoc1oAVSmXjZtYKUQ2evU"
          />
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/5 rounded-full blur-2xl"></div>
        </div>
        
        <div className="text-center md:text-left">
          <span className="text-champagne font-label-lg uppercase tracking-widest mb-4 block">Nossa Missão</span>
          <h2 className="font-headline-lg text-headline-lg mb-8 text-navy-deep">
            Compromisso com a sua Saúde e Bem-estar
          </h2>
          <p className="font-body-lg text-on-surface-variant leading-relaxed mb-8">
            Na Odonto Sales Cabo Frio, acreditamos que um sorriso saudável é a base para uma vida plena. Combinamos a precisão clínica com um atendimento humanizado em um ambiente desenhado para o seu máximo conforto. Nossa equipe é liderada por especialistas focados em resultados estéticos excepcionais e duradouros.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="flex items-center gap-2 text-navy-deep font-bold">
              <span
                className="material-symbols-outlined text-champagne"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified
              </span>
              <span>Excelência Clínica</span>
            </div>
            <div className="flex items-center gap-2 text-navy-deep font-bold">
              <span
                className="material-symbols-outlined text-champagne"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified
              </span>
              <span>Tecnologia Premium</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
