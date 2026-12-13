"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code, Workflow, TrendingUp, CheckCircle, ArrowRight } from "lucide-react";

export function PinnedPillarsSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const track = trackRef.current;
    const target = targetRef.current;
    if (!track || !target) return;

    // Calculate total horizontal scroll distance
    const getScrollAmount = () => {
      return track.scrollWidth - window.innerWidth;
    };

    const ctx = gsap.context(() => {
      const scrollAnim = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: target,
          start: "top top",
          end: () => `+=${getScrollAmount() + 500}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // Scale cards as they pass through center
      const cards = track.querySelectorAll(".pillar-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { scale: 0.9, opacity: 0.7 },
          {
            scale: 1,
            opacity: 1,
            scrollTrigger: {
              trigger: card,
              containerAnimation: scrollAnim,
              start: "left 80%",
              end: "right 20%",
              scrub: true,
            },
          }
        );
      });
    }, targetRef);

    return () => ctx.revert();
  }, []);

  const pillars = [
    {
      number: "01",
      title: "BUILD",
      subtitle: "Arquitectura de Software de Élite",
      description:
        "Diseñamos e implementamos ecosistemas web y móviles robustos, diseñados con estándares Awwwards y rendimiento milimétrico.",
      Icon: Code,
      accentColor: "#F81020",
      highlights: [
        "Desarrollo Full-Stack & Native Apps",
        "Diseño Reactivo Ultra-Rápido & Edge-to-Edge",
        "Código Limpio, Tipado y Escalable",
      ],
      metrics: "Sub-100ms Latencia",
    },
    {
      number: "02",
      title: "AUTOMATE",
      subtitle: "Sistemas Autónomos & Agentes IA",
      description:
        "Eliminamos cuellos de botella operativos mediante orquestación de flujos de trabajo, LLMs locales y conectores inteligentes.",
      Icon: Workflow,
      accentColor: "#F81020",
      highlights: [
        "Integración Multicanal de CRM y ERP",
        "Agentes de IA Autónoma 24/7",
        "Zero Errores Manuales en Operaciones",
      ],
      metrics: "90% Ahorro de Tiempo",
    },
    {
      number: "03",
      title: "SCALE",
      subtitle: "Infraestructura Cloud & Expansión",
      description:
        "Construimos bases digitales con tolerancia a fallas preparadas para absorber millones de transacciones sin degradación.",
      Icon: TrendingUp,
      accentColor: "#FFFFFF",
      highlights: [
        "Despliegue Multi-Cloud & Serverless",
        "Analítica e Inteligencia Operativa",
        "Soporte Crítico & Uptime 99.99%",
      ],
      metrics: "Escalabilidad Ilimitada",
    },
  ];

  return (
    <section
      ref={targetRef}
      className="relative h-screen overflow-hidden bg-[#0A0A0C] border-t border-[#2A2A31]"
    >
      {/* Background Section Title Header */}
      <div className="absolute top-8 left-8 right-8 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#F81020] animate-ping" />
          <span className="text-xs uppercase font-black tracking-widest text-[#F81020]">
            Nuestros Pilares de Alto Impacto
          </span>
        </div>
        <div className="text-xs font-mono text-[#F4F2EE]/50 hidden sm:block">
          [ SCROLL DOWN TO TRANSFORM ]
        </div>
      </div>

      {/* Horizontal Track Container */}
      <div
        ref={containerRef}
        className="h-full flex items-center justify-start overflow-hidden pt-12"
      >
        <div
          ref={trackRef}
          className="flex items-center gap-12 px-12 md:px-24 w-max h-full"
        >
          {/* Intro Card */}
          <div className="w-[85vw] max-w-[500px] shrink-0 p-8 md:p-12 rounded-3xl bg-[#0A0A0C] border border-[#2A2A31] flex flex-col justify-center relative overflow-hidden shadow-2xl">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#F81020]/20 blur-[80px] rounded-full pointer-events-none" />
            <h2 className="text-xs uppercase font-bold tracking-[0.25em] text-[#F81020] mb-3">
              Metodología THOTH
            </h2>
            <h3 className="text-3xl md:text-5xl font-black text-[#FFFFFF] leading-tight tracking-tight mb-6">
              Una estructura diseñada para el <span className="text-[#F81020]">dominio digital.</span>
            </h3>
            <p className="text-sm md:text-base text-[#F4F2EE]/70 leading-relaxed mb-8">
              No creamos sitios web convencionales. Diseñamos motores de ingeniería digital que capturan clientes y optimizan procesos sin descanso.
            </p>

            <div className="flex items-center gap-2 text-xs font-bold text-[#F81020]">
              <span>Desliza para explorar</span>
              <ArrowRight className="w-4 h-4 animate-bounce horizontal" />
            </div>
          </div>

          {/* Pillars Cards */}
          {pillars.map((pillar, index) => {
            const IconComponent = pillar.Icon;
            return (
              <div
                key={pillar.number}
                className="pillar-card w-[88vw] max-w-[650px] shrink-0 h-[70vh] max-h-[550px] rounded-3xl bg-[#0A0A0C] border border-[#2A2A31] p-8 md:p-12 flex flex-col justify-between relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.9)] hover:border-[#F81020]/70 transition-colors duration-500"
                style={{ willChange: "transform, opacity" }}
              >
                {/* Background Number Watermark */}
                <span className="absolute -bottom-10 -right-4 text-[160px] md:text-[220px] font-black text-[#2A2A31]/20 select-none pointer-events-none leading-none group-hover:text-[#F81020]/10 transition-colors duration-500">
                  {pillar.number}
                </span>

                {/* Top Bar */}
                <div className="relative z-10 flex items-start justify-between">
                  <div className="w-16 h-16 rounded-2xl bg-[#2A2A31]/50 border border-[#2A2A31] group-hover:border-[#F81020] group-hover:bg-[#F81020]/15 flex items-center justify-center transition-all duration-300">
                    <IconComponent className="w-8 h-8 text-[#F81020]" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#F81020]/10 border border-[#F81020]/30 text-[#F81020]">
                    Pilar {index + 1} / 3
                  </span>
                </div>

                {/* Body Content */}
                <div className="relative z-10 mt-6">
                  <div className="text-xs uppercase font-bold tracking-widest text-[#F81020] mb-1">
                    {pillar.subtitle}
                  </div>
                  <h3 className="text-3xl md:text-5xl font-black text-[#FFFFFF] tracking-tight">
                    {pillar.number}. {pillar.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#F4F2EE]/80 mt-4 leading-relaxed">
                    {pillar.description}
                  </p>

                  {/* Highlights checklist */}
                  <div className="grid grid-cols-1 gap-2.5 mt-6 border-t border-[#2A2A31]/80 pt-6">
                    {pillar.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-xs md:text-sm font-medium text-[#F4F2EE]">
                        <CheckCircle className="w-4 h-4 text-[#F81020] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Metric */}
                <div className="relative z-10 border-t border-[#2A2A31] pt-4 mt-auto flex items-center justify-between">
                  <span className="text-xs text-[#F4F2EE]/50 font-mono">RENDIMIENTO GARANTIZADO</span>
                  <span className="text-sm md:text-base font-black text-[#FFFFFF] bg-[#2A2A31]/60 px-3 py-1 rounded-lg border border-[#2A2A31]">
                    {pillar.metrics}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
