"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { HeroReveal } from "@/components/HeroReveal";
import { PinnedPillarsSection } from "@/components/PinnedPillarsSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { Particles } from "@/components/ui/particles";
import { Meteors } from "@/components/ui/meteors";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { TransformersHaloIntro } from "@/components/TransformersHaloIntro";
import {
  Code,
  Users,
  Database,
  Terminal,
  ShieldCheck,
  Workflow,
  Sparkles
} from "lucide-react";

export default function ThothLandingPage() {
  const [showIntro, setShowIntro] = useState(true);

  const services = [
    {
      name: "Aplicaciones a Medida",
      description: "Desarrollo de software web y móvil de alto rendimiento diseñado a la medida exacta de tus procesos operativos.",
      href: "#contacto",
      cta: "Conocer más",
      Icon: Code,
      className: "col-span-3 lg:col-span-2 bg-[#0A0A0C] border border-[#2A2A31] text-[#F4F2EE]",
      background: (
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <Meteors number={10} />
        </div>
      ),
    },
    {
      name: "CRM Inteligente",
      description: "Sistemas de gestión de relaciones con clientes y embudos automatizados que multiplican tus conversiones.",
      href: "#contacto",
      cta: "Optimizar ventas",
      Icon: Users,
      className: "col-span-3 lg:col-span-1 bg-[#0A0A0C] border border-[#2A2A31] text-[#F4F2EE]",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-[#F81020]/10 to-transparent pointer-events-none" />
      ),
    },
    {
      name: "ERP Empresarial",
      description: "Plataformas de planificación de recursos integradas para el control total de finanzas, inventario y logística.",
      href: "#contacto",
      cta: "Escalar operaciones",
      Icon: Database,
      className: "col-span-3 lg:col-span-1 bg-[#0A0A0C] border border-[#2A2A31] text-[#F4F2EE]",
      background: (
        <div className="absolute inset-0 bg-gradient-to-tr from-[#2A2A31]/30 to-transparent pointer-events-none" />
      ),
    },
    {
      name: "Automatización Avanzada",
      description: "Conexión de APIs, flujos de trabajo sin fricción y eliminación de tareas manuales con IA y triggers inteligentes.",
      href: "#contacto",
      cta: "Automatizar hoy",
      Icon: Workflow,
      className: "col-span-3 lg:col-span-2 bg-[#0A0A0C] border border-[#2A2A31] text-[#F4F2EE]",
      background: (
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <Meteors number={8} />
        </div>
      ),
    },
    {
      name: "Programación TI & Cloud",
      description: "Arquitectura de software escalable, infraestructura cloud robusta y soporte técnico especializado 24/7.",
      href: "#contacto",
      cta: "Ver infraestructura",
      Icon: Terminal,
      className: "col-span-3 lg:col-span-3 bg-[#0A0A0C] border border-[#2A2A31] text-[#F4F2EE]",
      background: (
        <div className="absolute inset-0 bg-gradient-to-r from-[#F81020]/5 via-transparent to-[#2A2A31]/20 pointer-events-none" />
      ),
    },
  ];

  return (
    <>
      {/* Transformers x HALO Cinematic Intro */}
      {showIntro && <TransformersHaloIntro onComplete={() => setShowIntro(false)} />}

      <SmoothScroll>
        <div className="min-h-screen bg-[#0A0A0C] text-[#FFFFFF] font-sans selection:bg-[#F81020] selection:text-[#FFFFFF] relative overflow-hidden">
          {/* Custom Magnetic Cursor */}
          <CustomCursor />

          {/* Ambient Background Particles */}
          <Particles
            className="absolute inset-0 z-0 pointer-events-none opacity-40"
            quantity={130}
            color="#F81020"
            size={0.6}
            staticity={25}
          />

          {/* Navigation Bar */}
          <header className="sticky top-0 z-40 backdrop-blur-md bg-[#0A0A0C]/80 border-b border-[#2A2A31]">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Image
                  src="/thoth-logo.png"
                  alt="THOTH Official Logo"
                  width={150}
                  height={45}
                  priority
                  className="object-contain drop-shadow-[0_0_18px_rgba(248,16,32,0.6)]"
                />
              </div>
              <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#F4F2EE]/80">
                <a href="#servicios" className="hover:text-[#F81020] transition-colors">Servicios</a>
                <a href="#pilares" className="hover:text-[#F81020] transition-colors">Metodología</a>
                <a href="#portafolio" className="hover:text-[#F81020] transition-colors">Portafolio</a>
                <a href="#filosofia" className="hover:text-[#F81020] transition-colors">Filosofía</a>
                <a href="#contacto" className="hover:text-[#F81020] transition-colors">Contacto</a>
              </nav>
              <a
                href="#contacto"
                data-cursor-text="PROYECTO"
                className="px-6 py-2.5 rounded-full bg-[#F81020] hover:bg-[#d40c1a] text-[#FFFFFF] font-semibold text-sm transition-all shadow-[0_0_20px_rgba(248,16,32,0.4)] hover:shadow-[0_0_30px_rgba(248,16,32,0.7)]"
              >
                Iniciar Proyecto
              </a>
            </div>
          </header>

          {/* Hero Section with Kinetic Reveal */}
          <HeroReveal />

          {/* Pinned Scroll Section */}
          <div id="pilares">
            <PinnedPillarsSection />
          </div>

          {/* Services Section */}
          <section id="servicios" className="py-28 px-6 relative bg-[#0A0A0C] border-t border-[#2A2A31]">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2A2A31] bg-[#2A2A31]/40 text-xs font-bold tracking-widest text-[#F81020] uppercase mb-3">
                  <Sparkles className="w-4 h-4 text-[#F81020]" />
                  <span>Nuestra Oferta de Valor</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-black text-[#FFFFFF] tracking-tight">
                  Ingeniería diseñada para dominar tu mercado
                </h3>
                <p className="text-[#F4F2EE]/70 mt-4 text-lg">
                  Soluciones tecnológicas robustas, escalables y orientadas a resultados de negocio reales.
                </p>
              </div>

              <BentoGrid className="lg:grid-cols-3">
                {services.map((service, idx) => (
                  <BentoCard key={idx} {...service} />
                ))}
              </BentoGrid>
            </div>
          </section>

          {/* Interactive Portfolio Section with 3D Tilt & Parallax */}
          <PortfolioSection />

          {/* Philosophy / About Section */}
          <section id="filosofia" className="py-28 px-6 border-t border-[#2A2A31] bg-[#0A0A0C] relative">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2A2A31]/50 text-[#F81020] text-xs font-bold uppercase tracking-wider mb-4 border border-[#2A2A31]">
                  <ShieldCheck className="w-4 h-4" /> Filosofía THOTH
                </div>
                <h2 className="text-3xl md:text-5xl font-black text-[#FFFFFF] leading-tight">
                  Dejamos que el software trabaje mientras tú escalas.
                </h2>
                <p className="text-[#F4F2EE]/75 mt-6 text-base md:text-lg leading-relaxed">
                  En THOTH creemos que las empresas líderes no deben gastar su energía en procesos manuales y sistemas desconectados. Construimos infraestructura digital inteligente que opera con precisión milimétrica, liberando tu talento para la estrategia y el crecimiento.
                </p>
                <div className="mt-8 flex items-center gap-6">
                  <div>
                    <span className="block text-2xl font-black text-[#F81020]">Alto Rendimiento</span>
                    <span className="text-xs text-[#F4F2EE]/60">Código optimizado y seguro</span>
                  </div>
                  <div className="h-10 w-px bg-[#2A2A31]" />
                  <div>
                    <span className="block text-2xl font-black text-[#FFFFFF]">Escalabilidad</span>
                    <span className="text-xs text-[#F4F2EE]/60">Sistemas listos para el futuro</span>
                  </div>
                </div>
              </div>
              <div className="relative rounded-2xl border border-[#2A2A31] bg-[#2A2A31]/20 p-8 overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#F81020]/20 blur-[100px] pointer-events-none" />
                <pre className="text-xs md:text-sm font-mono text-[#F4F2EE]/90 overflow-x-auto p-4 rounded-xl bg-[#0A0A0C] border border-[#2A2A31]">
                  <code>{`// THOTH Core System Engine
class ThothOperationSystem {
  constructor(private core: EnterpriseCore) {}

  public async runAutonomousWorkflow(): Promise<void> {
    while (this.core.isOperational()) {
      await this.core.syncCRM();
      await this.core.processERP();
      await this.core.executeAutomation();
      // BUILD • AUTOMATE • SCALE
    }
  }
}`}</code>
                </pre>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contacto" className="py-28 px-6 border-t border-[#2A2A31] bg-[#0A0A0C] relative">
            <div className="absolute inset-0 bg-gradient-to-t from-[#F81020]/10 via-transparent to-transparent pointer-events-none" />
            <div className="max-w-4xl mx-auto text-center relative z-10">
              <h2 className="text-3xl md:text-6xl font-black text-[#FFFFFF] tracking-tight">
                ¿Listo para automatizar tu operación?
              </h2>
              <p className="text-[#F4F2EE]/75 mt-5 text-lg md:text-xl max-w-xl mx-auto">
                Hablemos sobre cómo THOTH puede transformar tu infraestructura tecnológica y llevar tu negocio al siguiente nivel.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:contacto@thoth.tech"
                  data-cursor-text="EMAIL"
                  className="w-full sm:w-auto px-9 py-4 rounded-xl bg-[#F81020] hover:bg-[#d40c1a] text-[#FFFFFF] font-bold text-base transition-all shadow-[0_0_30px_rgba(248,16,32,0.5)] hover:shadow-[0_0_45px_rgba(248,16,32,0.8)]"
                >
                  contacto@thoth.tech
                </a>
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-text="CHAT"
                  className="w-full sm:w-auto px-9 py-4 rounded-xl border border-[#2A2A31] bg-[#2A2A31]/30 hover:bg-[#2A2A31]/70 text-[#F4F2EE] font-semibold text-base transition-all"
                >
                  Agenda por WhatsApp
                </a>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12 px-6 border-t border-[#2A2A31] bg-[#0A0A0C] text-sm text-[#F4F2EE]/60">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <Image
                  src="/thoth-logo.png"
                  alt="THOTH Official Logo"
                  width={120}
                  height={36}
                  className="object-contain"
                />
              </div>
              <p className="text-center md:text-left">
                © {new Date().getFullYear()} THOTH. BUILD • AUTOMATE • SCALE. Todos los derechos reservados.
              </p>
              <div className="flex items-center gap-6">
                <a href="#servicios" className="hover:text-[#F81020] transition-colors">Servicios</a>
                <a href="#pilares" className="hover:text-[#F81020] transition-colors">Metodología</a>
                <a href="#portafolio" className="hover:text-[#F81020] transition-colors">Portafolio</a>
                <a href="#filosofia" className="hover:text-[#F81020] transition-colors">Filosofía</a>
                <a href="#contacto" className="hover:text-[#F81020] transition-colors">Contacto</a>
              </div>
            </div>
          </footer>
        </div>
      </SmoothScroll>
    </>
  );
}
