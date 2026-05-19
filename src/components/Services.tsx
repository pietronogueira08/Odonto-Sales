"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: "dentistry",
    title: "Implantes Dentários",
    desc: "Recupere a funcionalidade e a estética do seu sorriso com técnicas avançadas e materiais de primeira linha.",
  },
  {
    icon: "visibility_off",
    title: "Ortodontia Invisível",
    desc: "Alinhe seus dentes com total discrição usando a tecnologia Invisalign, sem fios ou metais.",
  },
  {
    icon: "flare",
    title: "Clareamento a Laser",
    desc: "Um sorriso radiante em poucas sessões, com segurança e resultados imediatos monitorados por profissionais.",
  },
  {
    icon: "auto_awesome",
    title: "Facetas de Porcelana",
    desc: "Transforme a forma e a cor dos seus dentes com lâminas ultrafinas que garantem naturalidade extrema.",
  },
  {
    icon: "face_6",
    title: "Harmonização Orofacial",
    desc: "Equilíbrio estético entre o sorriso e a face para realçar sua beleza natural com procedimentos minimamente invasivos.",
  },
  {
    icon: "child_care",
    title: "Odontopediatria",
    desc: "Cuidado especializado e lúdico para as crianças, garantindo saúde bucal desde os primeiros anos de vida.",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      );

      gsap.fromTo(
        ".service-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-section-padding-mobile md:py-section-padding-desktop bg-white"
      id="servicos"
    >
      <div
        ref={headerRef}
        className="max-w-container-max mx-auto px-margin-mobile md:px-gutter text-center mb-16"
      >
        <span className="text-champagne font-label-lg uppercase tracking-widest mb-4 block">
          Especialidades
        </span>
        <h2 className="font-headline-lg text-headline-lg text-navy-deep">
          Serviços Odontológicos de Alta Performance
        </h2>
      </div>

      <div
        ref={gridRef}
        className="max-w-container-max mx-auto px-margin-mobile md:px-gutter grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {services.map((service, index) => (
          <div
            key={index}
            className="service-card p-8 rounded-xl bg-white border border-[#C9A96E] luxury-shadow hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group"
          >
            <span className="material-symbols-outlined text-4xl text-champagne mb-6 block">
              {service.icon}
            </span>
            <h3 className="font-headline-md text-headline-md mb-4 text-navy-deep">
              {service.title}
            </h3>
            <p className="text-on-surface-variant mb-6">{service.desc}</p>
            <button className="text-champagne font-bold border-b border-champagne pb-1 group-hover:text-navy-deep group-hover:border-navy-deep transition-colors">
              Saiba Mais
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
