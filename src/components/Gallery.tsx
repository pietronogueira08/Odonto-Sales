"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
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
        className="max-w-container-max mx-auto px-margin-mobile md:px-gutter"
      >
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-champagne font-label-lg uppercase tracking-widest mb-4 block">
              Portfólio
            </span>
            <h2 className="font-headline-lg text-headline-lg text-navy-deep">
              Galeria de Sorrisos
            </h2>
          </div>
          <a
            className="text-navy-deep font-bold flex items-center gap-2 group"
            href="#"
          >
            Ver Instagram{" "}
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
              arrow_forward
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="overflow-hidden rounded-xl aspect-video group relative">
            <img
              alt="Close-up of bright smiles showing before and after comparisons of dental work"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0lmmSWxaapjFTQYdaAmKBN8oQBcH0Eg0vlyM5SHhUx3ovz3zCDNDI6FYiaMPKOxgyJH08bVBwKFTEWULIkzWAdDr1Am2piFFJ7KZfr9Stqmtdi_fQM38MLpfQV_f8A0X5nOZbb_-Zj0GLIHzkLyB6dm02kQsVFEWwMxDEOogiZInMV8Ikd8hMv8p6b0OHOB5sZI0uAEaWpwneEh7NmxMrZOQTYbrd21TjCRfD9tITa3D8DquYc4WV5eznMZQWfKPsINptXtVUIR0"
            />
            <div className="absolute inset-0 bg-navy-deep/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white font-bold tracking-widest uppercase">
                Estética Dental
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl aspect-[4/5] md:row-span-2 group relative">
            <img
              alt="Perfect healthy human smile"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAp2L_5H47FnF41766JBV0AdI5LWa0helWMj4jeYL2AJ9Kl2G_qYQzDiJNk17vIV40yOXJ1PQMZot8OhKyV0WNPkM3MqIMlOif0G-xh19SryI3HgOfpdNmy8F2OXRaO91PDZm7SfgbQ0x_CiMyrrACvw055-LV1l5SXsO26qMJTY3cl-CHemcxZqwotcen39gvLHsvThDGsOefEu2-E5quXY0BARbQEjbiQjLxDnnnHn8RHbaBfhaFtggyGRdNFIFKQ1fo_zv7Tar4"
            />
            <div className="absolute inset-0 bg-navy-deep/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white font-bold tracking-widest uppercase">
                Resultados Reais
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl aspect-square group relative">
            <img
              alt="Modern dental surgery equipment arm"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaYFncPH-IUEt98vqvZk_YB7i1EN4YGl-21hS7d18jXfYagfMT2jAk9p3jMbxO4MT5_YMJIDgaYZVBfvFRy80nL3Oh237WpnNN99wSR7am0un0uyfEf2N9K94ysjBy4PpavzDbgKrQ_FLG0zQywzccK81gpYFiYXjaWvHIoBn9e8bqq7JcorKzfg7CieztKF_wmnj8HObTt3zdklDffAKqwB9TSEuF2SCmMUF_gLmH8BiLhxy1AQi67aiqJKJN6mOqWK4ObcH4BF4"
            />
          </div>

          <div className="overflow-hidden rounded-xl aspect-video group relative">
            <img
              alt="Luxury dental clinic reception area"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGfGmzEBMjg1_VQsW-D5xYeqmD_d5IgEzY8PsgEQAV2KS4TDfFBEcfQ85nlv_uT9Vp_iqf9Q35CpQmLdIGLoc2dNpy8cLpxTm1cpRGKIaQbvV1dStsqU7XJ2wkbWkqYpFnc30ZEm28VlHX80OLz8oW7T37RUUSca_Wg5nWhxm_lf7e-3zGFEP4FA3JYQ4WYlAtsiIHSQqrWekwdT1hp4cdwSz9kpHazREtqWzUec9V0XcNOq_cKkmPKJ_B80YQKnwmGmNHmNqTcD8"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
