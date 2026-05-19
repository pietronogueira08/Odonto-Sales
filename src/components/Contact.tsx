"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Obrigado pelo contato! Nossa equipe retornará em breve.");
  };

  return (
    <section
      ref={sectionRef}
      className="py-section-padding-mobile md:py-section-padding-desktop bg-navy-deep text-white relative"
      id="contato"
      style={{
        backgroundImage: `linear-gradient(rgba(11, 31, 58, 0.95), rgba(11, 31, 58, 0.95)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCy444GfS0g0g2npxFv31sMcLEdBUlLsDnkYccGOwDKN_C2e67tU-uRDvLEXb-RCqJzq1OfxUut_4eaYqGGhHe65tSgqD6kXSNBNDThuKS3kb7ldQr2G92msoDXMxnBTdeXHLt19f98j_eRkJwR6RIU6B9eje-iqr0YL5I2zo6c_sAXeRV5pLDOSYQWWAniWeP0fnCt7s-ugb-zPldTliWV8jvG_p1W4Csz5QPxKZTk4znP22bmvu-P13k2549uiO3zB6menhSnyso")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        ref={containerRef}
        className="max-w-container-max mx-auto px-margin-mobile md:px-gutter grid md:grid-cols-2 gap-20"
      >
        <div>
          <h2 className="font-headline-lg text-headline-lg mb-8">
            Inicie sua Transformação
          </h2>
          <p className="font-body-lg text-white/70 mb-12">
            Estamos localizados no coração de Cabo Frio, prontos para oferecer a você o que há de melhor na odontologia moderna.
          </p>
          
          <div className="space-y-8">
            <div className="flex gap-4 items-start">
              <span
                className="material-symbols-outlined text-champagne"
                style={{
                  fontVariationSettings:
                    '"FILL" 0, "wght" 300, "GRAD" 0, "opsz" 48',
                  color: "rgb(201, 169, 110)",
                }}
              >
                location_on
              </span>
              <div>
                <p className="font-bold">Endereço</p>
                <p className="text-white/70">
                  Av. Assunção, 500 - Sala 102
                  <br />
                  Cabo Frio, RJ - Brasil
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <span
                className="material-symbols-outlined text-champagne"
                style={{
                  fontVariationSettings:
                    '"FILL" 0, "wght" 300, "GRAD" 0, "opsz" 48',
                  color: "rgb(201, 169, 110)",
                }}
              >
                schedule
              </span>
              <div>
                <p className="font-bold">Horário de Atendimento</p>
                <p className="text-white/70">
                  Segunda à Sexta: 08:00 - 19:00
                  <br />
                  Sábado: 08:00 - 13:00
                </p>
              </div>
            </div>

            <div className="pt-6">
              <a
                className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-button transition-colors"
                href="https://wa.me/5522999999999"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span
                  className="material-symbols-outlined"
                  style={{
                    fontVariationSettings:
                      '"FILL" 0, "wght" 300, "GRAD" 0, "opsz" 48',
                    color: "rgb(201, 169, 110)",
                  }}
                >
                  chat
                </span>{" "}
                Agendar via WhatsApp
              </a>
            </div>
          </div>

          {/* Simple Map Placeholder */}
          <div className="mt-12 rounded-xl overflow-hidden h-48 bg-white/5 border border-white/10 flex items-center justify-center">
            <div className="text-center" data-location="Cabo Frio, RJ">
              <span
                className="material-symbols-outlined text-4xl text-champagne mb-2"
                style={{
                  fontVariationSettings:
                    '"FILL" 0, "wght" 300, "GRAD" 0, "opsz" 48',
                  color: "rgb(201, 169, 110)",
                }}
              >
                map
              </span>
              <p className="text-white/40 text-sm">Mapa interativo carregando...</p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 p-10 rounded-xl border border-white/10 backdrop-blur-sm">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block font-label-lg uppercase tracking-wider text-xs mb-2">
                  Nome Completo
                </label>
                <input
                  className="w-full bg-transparent px-4 py-3 focus:border-champagne focus:ring-champagne text-white border-[#C9A96E] border rounded-lg"
                  placeholder="Seu nome"
                  type="text"
                  style={{ borderWidth: "1px" }}
                  required
                />
              </div>
              <div>
                <label className="block font-label-lg uppercase tracking-wider text-xs mb-2">
                  Telefone / WhatsApp
                </label>
                <input
                  className="w-full bg-transparent px-4 py-3 focus:border-champagne focus:ring-champagne text-white border-[#C9A96E] border rounded-lg"
                  placeholder="(22) 00000-0000"
                  type="tel"
                  style={{ borderWidth: "1px" }}
                  required
                />
              </div>
              <div>
                <label className="block font-label-lg uppercase tracking-wider text-xs mb-2">
                  E-mail
                </label>
                <input
                  className="w-full bg-transparent px-4 py-3 focus:border-champagne focus:ring-champagne text-white border-[#C9A96E] border rounded-lg"
                  placeholder="seuemail@exemplo.com"
                  type="email"
                  style={{ borderWidth: "1px" }}
                  required
                />
              </div>
              <div>
                <label className="block font-label-lg uppercase tracking-wider text-xs mb-2">
                  Tratamento de Interesse
                </label>
                <select
                  className="w-full bg-navy-deep px-4 py-3 focus:border-champagne focus:ring-champagne text-white border-[#C9A96E] border rounded-lg"
                  style={{ borderWidth: "1px" }}
                >
                  <option>Implantes</option>
                  <option>Ortodontia (Invisalign)</option>
                  <option>Clareamento</option>
                  <option>Facetas de Porcelana</option>
                  <option>Estética Facial</option>
                  <option>Outro</option>
                </select>
              </div>
            </div>
            <button
              className="w-full bg-champagne text-navy-deep py-4 rounded-full font-button hover:opacity-90 transition-opacity"
              type="submit"
            >
              Enviar Solicitação
            </button>
            <p className="text-center text-xs text-white/40">
              Garantimos a total privacidade de seus dados.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
