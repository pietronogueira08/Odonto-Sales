"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animations
      gsap.fromTo(
        textRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.3 }
      );

      // Scroll Parallax for Background Image
      gsap.to(bgRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
      id="inicio"
    >
      <div ref={bgRef} className="absolute inset-0 z-0 w-full h-[120%]">
        <img
          alt="Premium dental clinic treatment room"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkZzoIdwBwyJXBg5YHInXuFZsnOMIL-VUNFuuhu5_BgdeJis4bgG_HMmQk8QVYUSCxC-CU1r7eJ9E-6U7azsIHKbudQMhELPiU9QKUDI-AvKbJKcqGkoNb8H3S6tjHzPXrKe9K4TkPLTufifgK7mM49qX4RPTt9fZd4pXQaryQtxwrsoxFriB5lTfrXjT3QFrIiguJwkd9H69-KCG-5k0xdZS1FKuOoDQOPq_s7-qcWpMXFK1ixfSewDkj-RnK38FQyJNXP6LYNVw"
        />
        <div className="absolute inset-0 bg-black/60 bg-gradient-to-b from-black/60 to-black/30"></div>
      </div>
      
      <div
        ref={textRef}
        className="relative z-10 text-center px-margin-mobile max-w-4xl"
      >
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-6">
          Odonto Sales Cabo Frio
        </h1>
        <p className="font-body-lg text-white/90 mb-10 max-w-2xl mx-auto">
          Sorrisos que Transformam Vidas — Tratamentos Premium em Cabo Frio com tecnologia de ponta e conforto absoluto.
        </p>
        <a
          className="inline-block bg-[#C9A96E] text-[#0B1F3A] px-16 py-8 rounded-full font-bold text-xl md:text-2xl uppercase tracking-widest hover:scale-105 transition-transform luxury-shadow shadow-xl"
          href="#contato"
        >
          Agende sua Consulta
        </a>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white animate-bounce">
        <span className="material-symbols-outlined text-4xl">expand_more</span>
      </div>
    </section>
  );
}
