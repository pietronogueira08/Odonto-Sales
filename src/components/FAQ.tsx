"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "Como agendar minha primeira consulta?",
    answer: "Você pode agendar diretamente pelo nosso WhatsApp, clicando no botão flutuante, ou preenchendo o formulário de contato ao final desta página. Nossa equipe entrará em contato em até 24 horas.",
  },
  {
    question: "Quais as formas de pagamento aceitas?",
    answer: "Aceitamos cartões de crédito (parcelamento em até 10x sem juros dependendo do tratamento), PIX com desconto e boletos mediante análise de crédito.",
  },
  {
    question: "O clareamento dental causa sensibilidade?",
    answer: "Utilizamos técnicas e géis dessensibilizantes modernos para minimizar qualquer desconforto. Cada paciente é avaliado individualmente para garantir o melhor protocolo de conforto.",
  },
  {
    question: "Quanto tempo dura o tratamento com Invisalign?",
    answer: "O tempo varia conforme a complexidade do caso, mas em média o tratamento é 30% mais rápido que a ortodontia convencional. Alguns casos podem ser resolvidos em apenas 6 meses.",
  },
  {
    question: "A clínica possui estacionamento próprio?",
    answer: "Sim, oferecemos estacionamento gratuito e privativo para nossos pacientes em frente à clínica, garantindo sua comodidade e segurança.",
  },
];

export default function FAQ() {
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
      className="py-section-padding-mobile md:py-section-padding-desktop bg-white"
    >
      <div
        ref={containerRef}
        className="max-w-3xl mx-auto px-margin-mobile"
      >
        <h2 className="font-headline-lg text-headline-lg text-center text-navy-deep mb-12">
          Dúvidas Frequentes
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group border border-surface-variant rounded-xl overflow-hidden luxury-shadow transition-all duration-300"
            >
              <summary className="flex justify-between items-center p-6 cursor-pointer list-none bg-white hover:bg-surface-container transition-colors">
                <span className="font-bold text-navy-deep">{faq.question}</span>
                <span className="material-symbols-outlined text-champagne group-open:rotate-180 transition-transform">
                  expand_more
                </span>
              </summary>
              <div className="p-6 pt-0 text-on-surface-variant">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
