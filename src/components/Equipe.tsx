"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const specialists = [
  {
    name: "Dr. Marcos Sales",
    role: "Implantodontia & Reabilitação",
    desc: "Especialista com mais de 15 anos de experiência em cirurgias complexas.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWoxU8COyS7XlzErKt3HYwy3_yo4k2Wzf6mZqpYoceaDV1sXi7djgiljdMIEpCnOUZePJHXGJvk6x8GrupcZEUEwT_Dgro5U5RNEreVlVLk0ZMXE4cTfoypvwYnkXzNiqYDfOaL0Hs1FiNQwhpBHGIC2Yl5AK7Cn6RetjfvspQBmnmCHHUdXUk71v-2nLeRejpAQl1E_5Ip8f3O4F_AjuBZKMzm8y2a-c1rNM5LnPpzoWGym-2wUxrX60pIGjBG_mO7bNLTpnFIlY",
  },
  {
    name: "Dra. Helena Costa",
    role: "Ortodontia Estética",
    desc: "Referência em alinhadores invisíveis e estética do sorriso.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDz6QOThICJHjpQG0ZzSThygecAC-DFPH9nzXrahPW2p-h6NTrZGIwnRZzOrLI_92Xi6MsxpwfJFalQA7rN5XojkNxYgOQvXl7hdVZyL8mXg0zHlHt_IDlP1vrgF9d-YhGd4qeBQPC9t5CQvOplDYEVxac7GIjFuIUWhDC_J698FM00igWa_p9k6c3npI_M70SjLWeXY4ThZHxsiX7t0m-tirSn35WcFVjLQFG-pGIrTGVdvSzBc6_t3-ZG0JQkS7oz8N9XwhJRvTE",
  },
  {
    name: "Dr. Lucas Mendes",
    role: "Estética & Harmonização",
    desc: "Especialista em procedimentos minimamente invasivos de face e dentes.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDt1LOuMpgAyLdVb96v9hjDRgo1sLpteqw4t81wb-JH7Xgm_BSbiYCU7lMYwQgris2FEK6AAWvFSSixOEpb7Xio-n_kFYeemA1gniFzRH9FEiyIHqxQw044-h2mSTYIrr9uqln9ooqv9pkXsvD1OlvsMKEa0H8EcTv_QH_dKGXzVrCC6HubDOtpj-YQ91puVH0QjlsUsj3ZzHUERw9Rc6uGXRm5AaWF6Kqj9SxiFUh9gCLKdEpN32RwvnDpooPSyt5IpzrrK8j0Rz4",
  },
];

export default function Equipe() {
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
      id="equipe"
    >
      <div
        ref={containerRef}
        className="max-w-container-max mx-auto px-margin-mobile md:px-gutter"
      >
        <h2 className="font-headline-lg text-headline-lg text-center text-navy-deep mb-16">
          Nossos Especialistas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {specialists.map((spec, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6 overflow-hidden rounded-xl border-4 border-white luxury-shadow inline-block">
                <img
                  alt={spec.name}
                  className="w-64 h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  src={spec.img}
                />
              </div>
              <h3 className="font-headline-md text-headline-md text-navy-deep">
                {spec.name}
              </h3>
              <p className="text-champagne font-bold mb-4 uppercase tracking-wider text-sm">
                {spec.role}
              </p>
              <p className="text-on-surface-variant max-w-xs mx-auto">
                {spec.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
