"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Differentials() {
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
      className="py-section-padding-mobile md:py-section-padding-desktop bg-navy-deep overflow-hidden relative"
      style={{
        backgroundImage: `linear-gradient(rgba(11, 31, 58, 0.95), rgba(11, 31, 58, 0.95)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCy444GfS0g0g2npxFv31sMcLEdBUlLsDnkYccGOwDKN_C2e67tU-uRDvLEXb-RCqJzq1OfxUut_4eaYqGGhHe65tSgqD6kXSNBNDThuKS3kb7ldQr2G92msoDXMxnBTdeXHLt19f98j_eRkJwR6RIU6B9eje-iqr0YL5I2zo6c_sAXeRV5pLDOSYQWWAniWeP0fnCt7s-ugb-zPldTliWV8jvG_p1W4Csz5QPxKZTk4znP22bmvu-P13k2549uiO3zB6menhSnyso")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        ref={containerRef}
        className="max-w-container-max mx-auto px-margin-mobile md:px-gutter grid md:grid-cols-2 gap-20 items-center"
      >
        <div>
          <span className="text-champagne font-label-lg uppercase tracking-widest mb-4 block">
            Diferenciais
          </span>
          <h2 className="font-headline-lg text-headline-lg text-white mb-12">
            Por que escolher a Odonto Sales?
          </h2>
          
          <div className="space-y-10">
            <div className="flex gap-6">
              <div className="w-12 h-12 shrink-0 rounded-full border border-champagne/30 flex items-center justify-center text-champagne">
                <span
                  className="material-symbols-outlined"
                  style={{
                    fontVariationSettings:
                      '"FILL" 0, "wght" 300, "GRAD" 0, "opsz" 48',
                    color: "rgb(201, 169, 110)",
                  }}
                >
                  precision_manufacturing
                </span>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-2">Tecnologia de Ponta</h4>
                <p className="text-white/70">
                  Equipamentos de última geração para diagnósticos precisos e tratamentos indolores.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 shrink-0 rounded-full border border-champagne/30 flex items-center justify-center text-champagne">
                <span
                  className="material-symbols-outlined"
                  style={{
                    fontVariationSettings:
                      '"FILL" 0, "wght" 300, "GRAD" 0, "opsz" 48',
                    color: "rgb(201, 169, 110)",
                  }}
                >
                  school
                </span>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-2">Equipe Especializada</h4>
                <p className="text-white/70">
                  Profissionais em constante atualização com as melhores práticas globais.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 shrink-0 rounded-full border border-champagne/30 flex items-center justify-center text-champagne">
                <span
                  className="material-symbols-outlined"
                  style={{
                    fontVariationSettings:
                      '"FILL" 0, "wght" 300, "GRAD" 0, "opsz" 48',
                    color: "rgb(201, 169, 110)",
                  }}
                >
                  spa
                </span>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-2">Ambiente Acolhedor</h4>
                <p className="text-white/70">
                  Design de interiores pensado para reduzir o estresse e proporcionar relaxamento.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 shrink-0 rounded-full border border-champagne/30 flex items-center justify-center text-champagne">
                <span
                  className="material-symbols-outlined"
                  style={{
                    fontVariationSettings:
                      '"FILL" 0, "wght" 300, "GRAD" 0, "opsz" 48',
                    color: "rgb(201, 169, 110)",
                  }}
                >
                  health_and_safety
                </span>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-2">Atendimento Personalizado</h4>
                <p className="text-white/70">
                  Cada plano de tratamento é único, respeitando seus objetivos e necessidades.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] rounded-xl overflow-hidden luxury-shadow">
            <img
              alt="Modern high-tech dental equipment in a bright white clinic room with gold accents"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCy444GfS0g0g2npxFv31sMcLEdBUlLsDnkYccGOwDKN_C2e67tU-uRDvLEXb-RCqJzq1OfxUut_4eaYqGGhHe65tSgqD6kXSNBNDThuKS3kb7ldQr2G92msoDXMxnBTdeXHLt19f98j_eRkJwR6RIU6B9eje-iqr0YL5I2zo6c_sAXeRV5pLDOSYQWWAniWeP0fnCt7s-ugb-zPldTliWV8jvG_p1W4Csz5QPxKZTk4znP22bmvu-P13k2549uiO3zB6menhSnyso"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-champagne p-8 rounded-xl luxury-shadow max-w-[240px]">
            <p className="text-navy-deep font-bold text-xl mb-1">+10 Anos</p>
            <p className="text-navy-deep/80 text-sm">Transformando sorrisos em Cabo Frio.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
