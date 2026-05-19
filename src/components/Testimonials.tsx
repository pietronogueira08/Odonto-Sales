"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    text: "Melhor experiência odontológica que já tive. O ambiente é incrível e a equipe transmite muita segurança. Fiz minhas facetas e o resultado superou minhas expectativas.",
    name: "Mariana Silva",
  },
  {
    text: "Excelência é a palavra certa. O Dr. Marcos e sua equipe são fantásticos. O consultório é impecável e a tecnologia que usam realmente faz a diferença no conforto.",
    name: "Ricardo Oliveira",
  },
  {
    text: "Tratamento Invisalign perfeito! Muito prático e o acompanhamento digital que eles oferecem é sensacional. Recomendo muito para quem busca qualidade.",
    name: "Beatriz Santos",
  },
];

export default function Testimonials() {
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
      className="py-section-padding-mobile md:py-section-padding-desktop bg-surface-container"
    >
      <div
        ref={containerRef}
        className="max-w-container-max mx-auto px-margin-mobile md:px-gutter"
      >
        <h2 className="font-headline-lg text-headline-lg text-center text-navy-deep mb-16">
          O que nossos pacientes dizem
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="p-10 bg-white rounded-xl luxury-shadow relative">
              <div className="text-champagne flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="italic text-on-surface-variant mb-8">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-variant"></div>
                <span className="font-bold text-navy-deep">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
