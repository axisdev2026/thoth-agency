"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Meteors } from "@/components/ui/meteors";
import { TiltCard } from "@/components/TiltCard";
import { Device3DMockup } from "@/components/Device3DMockup";
import {
  Search,
  HeartPulse,
  Stethoscope,
  Activity,
  Brain,
  Dumbbell,
  Trophy,
  Apple,
  Utensils,
  ShoppingBag,
  Truck,
  Hotel,
  Compass,
  Car,
  Bot,
  Cpu,
  Mic,
  CheckSquare,
  Timer,
  Clock,
  ArrowUpRight,
  Sparkles,
  Zap,
  X,
  Layers,
  CheckCircle2,
  LucideIcon,
} from "lucide-react";

export interface ProjectItem {
  id: string;
  name: string;
  category: "salud" | "fitness" | "delivery" | "travel" | "ia" | "productividad";
  categoryLabel: string;
  description: string;
  badge: string;
  Icon: LucideIcon;
  features: string[];
  tags: string[];
  metrics: string;
  featured?: boolean;
  image?: string;
}

const CATEGORIES = [
  { id: "all", label: "Todos los Proyectos", icon: Layers },
  { id: "salud", label: "Salud y Bienestar", icon: HeartPulse },
  { id: "fitness", label: "Fitness y Rendimiento", icon: Dumbbell },
  { id: "delivery", label: "Delivery y Alimentos", icon: Utensils },
  { id: "travel", label: "Travel & Booking", icon: Hotel },
  { id: "ia", label: "Agentes IA & Chat", icon: Bot },
  { id: "productividad", label: "Productividad & ERP/CRM", icon: CheckSquare },
] as const;

const PROJECTS: ProjectItem[] = [
  // 1. Salud y Bienestar (incluye GlowLens Skincare, Thaw Mental Health, etc.)
  {
    id: "glowlens-skincare",
    name: "GlowLens Skincare",
    category: "salud",
    categoryLabel: "Salud y Bienestar",
    description: "App de análisis facial dermatológico con IA, seguimiento de rutinas de skincare y recomendaciones personalizadas.",
    badge: "Pixel-perfect AI",
    Icon: HeartPulse,
    features: [
      "Escaneo facial por IA para detección de hidratación y textura",
      "Rutinas matutinas y nocturnas con notificaciones push",
      "Historial fotográfico de evolución dermatológica",
    ],
    tags: ["React Native", "Computer Vision", "Tailwind CSS"],
    metrics: "99.4% Precisión",
    featured: true,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "thaw-mental-health",
    name: "Thaw Mental Health",
    category: "salud",
    categoryLabel: "Salud y Bienestar",
    description: "Plataforma de seguimiento de bienestar mental, diarios de gratitud guiados por IA y canal de teleconsulta con especialistas.",
    badge: "Animated Full source",
    Icon: HeartPulse,
    features: [
      "Diario guiado con análisis de emociones mediante NLP",
      "Sesiones virtuales de terapia encriptadas end-to-end",
      "Detección temprana de estados de ansiedad y burnout",
    ],
    tags: ["React Native", "AI Agent", "HIPAA Compliant"],
    metrics: "98% Satisfacción",
    featured: true,
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "suna-health",
    name: "Suna Health",
    category: "salud",
    categoryLabel: "Salud y Bienestar",
    description: "Ecosistema digital de telemedicina, gestión unificada de expedientes médicos y monitoreo clínico en tiempo real.",
    badge: "ENTERPRISE",
    Icon: Stethoscope,
    features: [
      "Expediente clínico electrónico interoperable",
      "Videoconsultas de alta definición integradas",
      "Receta médica digital con firma criptográfica",
    ],
    tags: ["Next.js", "WebRTC", "FastAPI"],
    metrics: "15k+ Pacientes",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "mediwise",
    name: "MediWise",
    category: "salud",
    categoryLabel: "Salud y Bienestar",
    description: "Sistema inteligente de gestión farmacéutica, alertas de medicación y análisis de interacciones farmacológicas.",
    badge: "Pixel-perfect",
    Icon: Activity,
    features: [
      "Detección proactiva de contraindicaciones de fármacos",
      "Recordatorios inteligentes con confirmación activa",
      "Integración directa con inventario de farmacias",
    ],
    tags: ["Flutter", "GraphQL", "PostgreSQL"],
    metrics: "99.9% Precisión",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "aira-assistant",
    name: "Aira Assistant",
    category: "salud",
    categoryLabel: "Salud y Bienestar",
    description: "Asistente virtual de salud personalizado con IA que interpreta síntomas clínicos y coordina citas especializadas.",
    badge: "Animated",
    Icon: Brain,
    features: [
      "Triaje preventivo mediante lenguaje natural",
      "Agendamiento automático coordinado con agenda médica",
      "Sync con medidores de presión y glucómetros",
    ],
    tags: ["Python AI", "LLM Fine-Tuned", "Tailwind CSS"],
    metrics: "< 2s Respuesta",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
  },

  // 2. Fitness y Rendimiento (incluye Orbit Fitness Planet, Vivora Fitness, Repline Gym, etc.)
  {
    id: "orbit-fitness-planet",
    name: "Orbit Fitness Planet",
    category: "fitness",
    categoryLabel: "Fitness y Rendimiento",
    description: "Ecosistema global de entrenamiento interactivo con clases en vivo, retos globales y sincronización con smartwatches.",
    badge: "PRODUCTION READY",
    Icon: Dumbbell,
    features: [
      "Clases cardiovasculares inmersivas con streaming 4K",
      "Tablas de clasificación global en tiempo real",
      "Monitoreo de frecuencia cardíaca y zonas de esfuerzo",
    ],
    tags: ["Flutter", "WebRTC", "GraphQL"],
    metrics: "250k+ Atletas",
    featured: true,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "vivora-fitness",
    name: "Vivora Fitness",
    category: "fitness",
    categoryLabel: "Fitness y Rendimiento",
    description: "Aplicación móvil de entrenamiento adaptable con rutinas dinámicas, análisis biomecánico y planes nutricionales.",
    badge: "Pixel-perfect",
    Icon: Dumbbell,
    features: [
      "Ajuste automático de cargas según nivel de fatiga",
      "Conteo de repeticiones por visión computacional",
      "Planes de nutrición hiper-personalizados",
    ],
    tags: ["Kotlin Compose", "TensorFlow Lite", "Wear OS"],
    metrics: "+35% Rendimiento",
    featured: true,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "repline-gym",
    name: "Repline Gym",
    category: "fitness",
    categoryLabel: "Fitness y Rendimiento",
    description: "Software de gestión para gimnasios y entrenadores con seguimiento de volumen, RPE y progresión atlética.",
    badge: "Animated Full source",
    Icon: Trophy,
    features: [
      "Pizarras de progresión atlética por atleta",
      "Control automatizado de membresías y accesos",
      "Analítica avanzada de volumen e intensidad",
    ],
    tags: ["React", "CRM", "Stripe Connect"],
    metrics: "50+ Gimnasios",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "nutrx",
    name: "Nutrx",
    category: "fitness",
    categoryLabel: "Fitness y Rendimiento",
    description: "Suite de nutrición deportiva, conteo de macronutrientes automatizado por cámara e integración con sensores de salud.",
    badge: "TAILOR-MADE",
    Icon: Apple,
    features: [
      "Reconocimiento instantáneo de platillos por fotos",
      "Desglose preciso de macros y micronutrientes",
      "Conexión con Apple HealthKit y Garmin Connect",
    ],
    tags: ["SwiftUI", "Computer Vision", "Node.js"],
    metrics: "2M+ Comidas",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=800&auto=format&fit=crop",
  },

  // 3. Delivery y Alimentos (incluye Uber Eats Redesign, Ember Grill House, etc.)
  {
    id: "uber-eats-redesign",
    name: "Uber Eats Redesign",
    category: "delivery",
    categoryLabel: "Delivery y Alimentos",
    description: "Rediseño conceptual UX/UI de plataforma de entrega de comida con navegación ultrarrápida y menús visuales inmersivos.",
    badge: "Pixel-perfect UX",
    Icon: Utensils,
    features: [
      "Diseño minimalista con micro-interacciones fluidas",
      "Filtros avanzados por tipo de cocina y calorías",
      "Checkout en 1 solo toque con Apple Pay y Google Pay",
    ],
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    metrics: "+42% Conversión",
    featured: true,
    image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "ember-grill-house",
    name: "Ember Grill House",
    category: "delivery",
    categoryLabel: "Delivery y Alimentos",
    description: "App de pedidos para restaurantes de alta cocina con reservas de mesa en tiempo real y menú interactivo 3D.",
    badge: "Animated",
    Icon: Utensils,
    features: [
      "Carta digital interactiva con maridaje sugerido",
      "Sistema KDS en cocina sincronizado al instante",
      "Programa de fidelización y eventos privados",
    ],
    tags: ["React Native", "ERP", "MongoDB"],
    metrics: "3x Pedidos Directos",
    featured: true,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "foodbear",
    name: "FoodBear",
    category: "delivery",
    categoryLabel: "Delivery y Alimentos",
    description: "Plataforma multitienda de entregas ultra-rápidas con rastreo en vivo por GPS y algoritmos de ruta óptima.",
    badge: "PRODUCTION READY",
    Icon: ShoppingBag,
    features: [
      "Asignación inteligente de repartidores en < 30s",
      "Seguimiento GPS en tiempo real paso a paso",
      "Pagos seguros con múltiples pasarelas",
    ],
    tags: ["Flutter", "Google Maps SDK", "Redis"],
    metrics: "100k+ Deliveries",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "crust-pizza",
    name: "Crust Pizza",
    category: "delivery",
    categoryLabel: "Delivery y Alimentos",
    description: "Sistema de pedidos personalizado para pizzerías artesanales con creador visual de pizzas capa por capa.",
    badge: "Pixel-perfect",
    Icon: Truck,
    features: [
      "Pizza Builder 3D interactivo en tiempo real",
      "Tracker de horneado y despacho minuto a minuto",
      "Motor de cupones y ofertas geolocalizadas",
    ],
    tags: ["Vue.js", "Firebase", "Stripe"],
    metrics: "4.9 ★ Valoración",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop",
  },

  // 4. Travel & Booking (incluye Airbnb Explore, Stayora Stays, Postmark Travel, etc.)
  {
    id: "airbnb-explore",
    name: "Airbnb Explore",
    category: "travel",
    categoryLabel: "Travel & Booking",
    description: "Experiencia de descubrimiento de alojamientos únicos con mapas interactivos 3D y recomendaciones impulsadas por IA.",
    badge: "CUSTOM SOLUTION",
    Icon: Compass,
    features: [
      "Mapa interactivo con clustering dinámico de precios",
      "Filtros de experiencias hiper-personalizados",
      "Reservas instantáneas con pasarelas globales",
    ],
    tags: ["React", "Mapbox GL", "Node.js"],
    metrics: "10M+ Vistas",
    featured: true,
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "stayora-stays",
    name: "Stayora Stays",
    category: "travel",
    categoryLabel: "Travel & Booking",
    description: "Plataforma de reserva de alojamientos boutique y experiencias exclusivas con motor de recomendación inteligente.",
    badge: "Animated",
    Icon: Hotel,
    features: [
      "Tours virtuales 360° de cada propiedad",
      "Filtros semánticos por estilo de experiencia",
      "Check-in automatizado sin llave mediante NFC",
    ],
    tags: ["Next.js", "Supabase", "Mapbox"],
    metrics: "$1.2M Reservas",
    featured: true,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "postmark-travel",
    name: "Postmark Travel",
    category: "travel",
    categoryLabel: "Travel & Booking",
    description: "Generador de itinerarios de viaje automatizados, guías interactivas offline y gestor de vuelos.",
    badge: "Pixel-perfect",
    Icon: Compass,
    features: [
      "Itinerario sincronizado hora por hora sin conexión",
      "Alertas automáticas de retrasos de aerolíneas",
      "Compartir diarios de viaje con amigos en vivo",
    ],
    tags: ["SwiftUI", "Kotlin Multiplatform", "Firebase"],
    metrics: "45k+ Viajeros",
    featured: true,
    image: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "booking-hotel-app",
    name: "Booking Hotel App",
    category: "travel",
    categoryLabel: "Travel & Booking",
    description: "Sistema ERP & PMS completo para cadenas hoteleras con gestión de habitaciones y check-in digital.",
    badge: "ENTERPRISE",
    Icon: Hotel,
    features: [
      "Channel Manager con sincronización sin overbooking",
      "Facturación electrónica e impuestos locales",
      "Módulo de ama de llaves y mantenimiento",
    ],
    tags: ["TypeScript", "ERP", "PostgreSQL"],
    metrics: "99.99% Uptime",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "lyft-ride-app",
    name: "Lyft Ride App",
    category: "travel",
    categoryLabel: "Travel & Booking",
    description: "Solución de movilidad y transporte urbano con gestión de flotas, estimación de tarifas y rutas dinámicas.",
    badge: "Animated",
    Icon: Car,
    features: [
      "Algoritmo dinámico de tarifa según demanda",
      "Botón de pánico y monitoreo de seguridad 24/7",
      "Pagos automáticos con billeteras digitales",
    ],
    tags: ["Kotlin", "Swift", "Kafka & Go"],
    metrics: "500k+ Viajes",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop",
  },

  // 5. Agentes IA & Chat (incluye Puddle AI Assistant, NEXORA AI, etc.)
  {
    id: "puddle-ai-assistant",
    name: "Puddle AI Assistant",
    category: "ia",
    categoryLabel: "Agentes IA & Chat",
    description: "Asistente inteligente de bolsillo con procesamiento multimodal de documentos, transcripción de voz y generación de código.",
    badge: "Pixel-perfect AI",
    Icon: Bot,
    features: [
      "Procesamiento y resumen instantáneo de PDFs y gráficos",
      "Transcripción de voz a texto con multilingüismo avanzado",
      "Generación de fragmentos de código listos para producción",
    ],
    tags: ["Gemini AI SDK", "Flutter", "Python FastAPI"],
    metrics: "500k+ Consultas",
    featured: true,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "nexora-ai-agents",
    name: "NEXORA AI Agents",
    category: "ia",
    categoryLabel: "Agentes IA & Chat",
    description: "Plataforma empresarial de agentes autónomos multi-agente para atención al cliente y soporte operativo 24/7.",
    badge: "PRODUCTION READY",
    Icon: Bot,
    features: [
      "Orquestación de agentes con roles especializados",
      "Base de conocimiento con búsqueda vectorial RAG",
      "Integración nativa con WhatsApp, Slack y CRM",
    ],
    tags: ["AI Agent", "Pinecone", "Python FastAPI"],
    metrics: "80% Ahorro Tiempo",
    featured: true,
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "tether-orbit",
    name: "Tether Orbit",
    category: "ia",
    categoryLabel: "Agentes IA & Chat",
    description: "Sistema de orquestación de LLMs locales y conectores de conocimiento para empresas con estricta privacidad.",
    badge: "Animated",
    Icon: Cpu,
    features: [
      "Ejecución 100% privada sin salida de datos a la nube",
      "Indexación rápida de documentación corporativa",
      "Auditoría completa de respuestas y fuentes",
    ],
    tags: ["LiteRT-LM", "AI Agent", "Rust & Next.js"],
    metrics: "Zero Leakage",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "aira-voice",
    name: "Aira Voice",
    category: "ia",
    categoryLabel: "Agentes IA & Chat",
    description: "Agente conversacional de voz ultra-latencia baja para automatización de llamadas e interacción telefónica.",
    badge: "Pixel-perfect",
    Icon: Mic,
    features: [
      "Latencia sub-300ms en respuestas de voz",
      "Comprensión de modismos y acentos regionales",
      "Conexión directa con centrales telefónicas VoIP",
    ],
    tags: ["WebRTC", "AI Agent", "ElevenLabs SDK"],
    metrics: "10k+ Llamadas/Día",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800&auto=format&fit=crop",
  },

  // 6. Productividad & ERP/CRM
  {
    id: "ascend-habit",
    name: "Ascend Habit",
    category: "productividad",
    categoryLabel: "Productividad & ERP/CRM",
    description: "App de desarrollo de hábitos de alto rendimiento con gamificación, estadísticas avanzadas y widgets interactivos.",
    badge: "TAILOR-MADE",
    Icon: CheckSquare,
    features: [
      "Rachas de hábitos con mapas de calor de avance",
      "Recordatorios adaptativos basados en tu rutina",
      "Widgets para pantalla de inicio en iOS y Android",
    ],
    tags: ["Flutter", "Room DB", "SwiftUI"],
    metrics: "250k+ Descargas",
    featured: true,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "ember-focus",
    name: "Ember Focus",
    category: "productividad",
    categoryLabel: "Productividad & ERP/CRM",
    description: "Suite de productividad profunda con técnica Pomodoro avanzada, bloqueo de distracciones y métricas de flujo.",
    badge: "Animated",
    Icon: Timer,
    features: [
      "Ambientes de sonido binaural para concentración",
      "Métricas detalladas de horas de trabajo enfocado",
      "Bloqueo estricto de notificaciones y sitios distractores",
    ],
    tags: ["Electron", "React", "CRM"],
    metrics: "4.8 ★ Reseñas",
    image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "pendula-clock",
    name: "Pendula Clock",
    category: "productividad",
    categoryLabel: "Productividad & ERP/CRM",
    description: "Sistema ERP/CRM para control de tiempos de proyectos, facturación automática y gestión de equipos remotos.",
    badge: "Pixel-perfect",
    Icon: Clock,
    features: [
      "Time-tracking automatizado por proyecto y tarea",
      "Generación e integración de facturación electrónica",
      "Reportes de rentabilidad operativa en tiempo real",
    ],
    tags: ["Next.js", "ERP", "CRM"],
    metrics: "100+ Agencias",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
  },
];

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === "all" || project.category === activeCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        project.badge.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Liquid Filter Cascade / Stagger Animation on category change
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const cards = gridRef.current?.querySelectorAll(".portfolio-card-item");
    if (!cards || cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50, rotateX: -12, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [filteredProjects]);

  return (
    <section
      ref={sectionRef}
      id="portafolio"
      className="py-28 px-6 relative bg-[#0A0A0C] border-t border-[#2A2A31] overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-[#F81020]/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#F81020]/40 bg-[#0A0A0C]/80 backdrop-blur-md text-xs font-bold tracking-widest text-[#F81020] uppercase mb-4 shadow-[0_0_20px_rgba(248,16,32,0.2)]">
            <Sparkles className="w-4 h-4 text-[#F81020]" />
            <span>Portafolio Antigravity 3D • Zee Palm Labs Style</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#FFFFFF] tracking-tight leading-tight">
            Nuestros Proyectos &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F81020] via-[#ff525e] to-[#ffffff] drop-shadow-[0_0_30px_rgba(248,16,32,0.5)]">
              Maquetas UI de Alta Fidelidad
            </span>
          </h2>

          <p className="text-[#F4F2EE]/75 mt-4 text-base md:text-lg leading-relaxed">
            Explora las maquetas 3D interactivas con previsualizaciones de aplicaciones móviles reales, gradientes profesionales, etiquetas Pixel-perfect y código fuente completo.
          </p>
        </div>

        {/* Filter Controls & Search Bar */}
        <div className="flex flex-col gap-6 mb-12">
          {/* Search bar */}
          <div className="max-w-md mx-auto w-full relative">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#F4F2EE]/40" />
            <input
              type="text"
              placeholder="Buscar por tecnología (Flutter, Next.js, AI Agent, CRM)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0A0A0C]/90 border border-[#2A2A31] focus:border-[#F81020] text-[#F4F2EE] placeholder-[#F4F2EE]/40 text-sm rounded-xl pl-11 pr-4 py-3.5 outline-none transition-all duration-200 shadow-inner backdrop-blur-md"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#F4F2EE]/50 hover:text-[#FFFFFF]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Categories Pill Filter */}
          <div className="flex items-center justify-center flex-wrap gap-2.5">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              const count =
                cat.id === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  data-cursor-text="FILTRAR"
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs md:text-sm font-bold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#F81020] text-[#FFFFFF] shadow-[0_0_25px_rgba(248,16,32,0.6)] scale-105 border border-[#F81020]"
                      : "bg-[#2A2A31]/40 border border-[#2A2A31] text-[#F4F2EE]/80 hover:bg-[#2A2A31] hover:text-[#FFFFFF] hover:border-[#F81020]/40"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-[#FFFFFF]" : "text-[#F81020]"}`} />
                  <span>{cat.label}</span>
                  <span
                    className={`ml-1 px-2 py-0.5 text-[10px] rounded-full font-black ${
                      isActive
                        ? "bg-[#FFFFFF]/25 text-[#FFFFFF]"
                        : "bg-[#0A0A0C] text-[#F4F2EE]/60 border border-[#2A2A31]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Counter Results Bar */}
        <div className="flex items-center justify-between text-xs text-[#F4F2EE]/60 mb-8 px-2 border-b border-[#2A2A31]/60 pb-3">
          <span>
            Mostrando <strong className="text-[#FFFFFF]">{filteredProjects.length}</strong> de {PROJECTS.length} proyectos interactivos
          </span>
          {activeCategory !== "all" || searchQuery ? (
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="text-[#F81020] hover:underline font-semibold flex items-center gap-1"
            >
              Restablecer filtros
            </button>
          ) : null}
        </div>

        {/* Projects Cards Grid with 3D Spatial Tilt & Floating Depth */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-[#2A2A31] rounded-2xl bg-[#2A2A31]/10">
            <Layers className="w-12 h-12 text-[#F4F2EE]/30 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#FFFFFF]">No se encontraron proyectos</h3>
            <p className="text-sm text-[#F4F2EE]/60 mt-1 max-w-sm mx-auto">
              Intenta cambiar la categoría o limpiar el término de búsqueda para ver más maquetas 3D.
            </p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 px-5 py-2.5 bg-[#F81020] text-[#FFFFFF] font-bold text-xs rounded-xl hover:bg-[#d40c1a] transition-all"
            >
              Ver todos los proyectos
            </button>
          </div>
        ) : (
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const CardIcon = project.Icon;
              return (
                <div key={project.id} className="portfolio-card-item" style={{ willChange: "transform, opacity" }}>
                  <TiltCard
                    onClick={() => setSelectedProject(project)}
                    dataCursorText="3D VIEW"
                    maxTilt={16}
                    className="group h-full bg-[#0A0A0C]/90 border border-[#2A2A31] hover:border-[#F81020]/70 rounded-3xl p-6 flex flex-col justify-between transition-colors duration-300 hover:shadow-[0_25px_60px_rgba(248,16,32,0.25)] cursor-pointer overflow-hidden backdrop-blur-xl"
                  >
                    {/* Meteors Overlay for Featured Cards */}
                    {project.featured && (
                      <div className="absolute inset-0 opacity-20 pointer-events-none">
                        <Meteors number={4} />
                      </div>
                    )}

                    <div>
                      {/* Top Bar Badges with Floating 3D Z-Depth (translateZ 40px) */}
                      <div
                        className="flex items-center justify-between gap-2 mb-4"
                        style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
                      >
                        <span className="text-[11px] font-black tracking-wider text-[#F81020] uppercase bg-[#F81020]/15 border border-[#F81020]/30 px-3 py-1 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(248,16,32,0.3)]">
                          {project.badge}
                        </span>
                        <span className="text-[11px] font-bold text-[#FFFFFF] bg-[#2A2A31]/80 border border-white/10 px-2.5 py-1 rounded-md backdrop-blur-md">
                          {project.metrics}
                        </span>
                      </div>

                      {/* 3D Device Screen Mockup with High-res UI Image (translateZ 25px) */}
                      <div className="mb-5">
                        <Device3DMockup
                          category={project.category}
                          badge={project.badge}
                          name={project.name}
                          image={project.image}
                        />
                      </div>

                      {/* Icon & Title Header (translateZ 20px) */}
                      <div
                        className="flex items-start gap-3.5 mb-3"
                        style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}
                      >
                        <div className="w-11 h-11 rounded-xl bg-[#2A2A31]/70 border border-[#2A2A31] group-hover:border-[#F81020]/60 group-hover:bg-[#F81020]/20 flex items-center justify-center shrink-0 transition-all duration-300 shadow-md">
                          <CardIcon className="w-5 h-5 text-[#F81020]" />
                        </div>
                        <div>
                          <h3 className="text-xl font-black text-[#FFFFFF] group-hover:text-[#F81020] transition-colors leading-snug">
                            {project.name}
                          </h3>
                          <span className="text-xs text-[#F4F2EE]/60 font-medium">
                            {project.categoryLabel}
                          </span>
                        </div>
                      </div>

                      {/* Description (translateZ 15px) */}
                      <p
                        className="text-sm text-[#F4F2EE]/75 leading-relaxed mb-4"
                        style={{ transform: "translateZ(15px)", transformStyle: "preserve-3d" }}
                      >
                        {project.description}
                      </p>

                      {/* Architecture features checklist */}
                      <ul
                        className="space-y-1.5 mb-5 border-t border-[#2A2A31]/60 pt-3.5"
                        style={{ transform: "translateZ(15px)", transformStyle: "preserve-3d" }}
                      >
                        {project.features.map((feat, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-[#F4F2EE]/85">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#F81020] shrink-0" />
                            <span className="truncate">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Card Footer: Floating 3D Tags & CTA */}
                    <div className="border-t border-[#2A2A31] pt-4 mt-auto">
                      {/* Floating 3D Technology Tags (translateZ 35px) */}
                      <div
                        className="flex flex-wrap gap-1.5 mb-4"
                        style={{ transform: "translateZ(35px)", transformStyle: "preserve-3d" }}
                      >
                        {project.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-[#2A2A31]/80 border border-[#F81020]/30 text-[#FFFFFF] shadow-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* CTA Button (translateZ 30px) */}
                      <div
                        className="flex items-center justify-between text-xs font-bold text-[#F81020] group-hover:text-[#FFFFFF] transition-colors"
                        style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
                      >
                        <span className="flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-[#F81020] animate-pulse" />
                          <span>Ver Maqueta & Arquitectura</span>
                        </span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Full 3D Interactive Detail Modal for Selected Project */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0C]/85 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-[#0A0A0C] border border-[#2A2A31] rounded-3xl shadow-[0_0_80px_rgba(248,16,32,0.3)] p-6 md:p-8 overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Ambient Red Glow */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-[#F81020]/20 blur-[120px] pointer-events-none" />

            {/* Close Modal Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#2A2A31]/60 border border-[#2A2A31] text-[#F4F2EE]/70 hover:text-[#FFFFFF] hover:bg-[#2A2A31] transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#F81020]/15 border border-[#F81020]/40 flex items-center justify-center shrink-0 shadow-lg">
                <selectedProject.Icon className="w-8 h-8 text-[#F81020]" />
              </div>
              <div>
                <div className="inline-block px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#F81020] text-[#FFFFFF] mb-1">
                  {selectedProject.badge}
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-[#FFFFFF]">
                  {selectedProject.name}
                </h3>
                <span className="text-xs text-[#F4F2EE]/60 font-medium">
                  Categoría: {selectedProject.categoryLabel}
                </span>
              </div>
            </div>

            {/* Live Mockup Screen inside Modal */}
            <div className="mb-6">
              <Device3DMockup
                category={selectedProject.category}
                badge={selectedProject.badge}
                name={selectedProject.name}
                image={selectedProject.image}
              />
            </div>

            {/* Description */}
            <p className="text-base text-[#F4F2EE]/85 leading-relaxed mb-6">
              {selectedProject.description}
            </p>

            {/* Architecture Highlights */}
            <div className="mb-6 bg-[#2A2A31]/30 border border-[#2A2A31] rounded-2xl p-5">
              <h4 className="text-xs uppercase font-black tracking-widest text-[#F81020] mb-3">
                Especificaciones Técnicas & Funcionalidades
              </h4>
              <ul className="space-y-2.5">
                {selectedProject.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F4F2EE]">
                    <CheckCircle2 className="w-4 h-4 text-[#F81020] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Floating Tags */}
            <div className="mb-6">
              <h4 className="text-xs uppercase font-bold tracking-widest text-[#F4F2EE]/60 mb-2.5">
                Stack Tecnológico
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs font-mono font-bold rounded-lg bg-[#2A2A31] text-[#FFFFFF] border border-[#F81020]/30 shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-[#2A2A31]">
              <a
                href="#contacto"
                onClick={() => setSelectedProject(null)}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#F81020] hover:bg-[#d40c1a] text-[#FFFFFF] font-bold text-sm transition-all shadow-[0_0_25px_rgba(248,16,32,0.5)] text-center"
              >
                Solicitar Implementación de esta Arquitectura
              </a>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-[#2A2A31] bg-[#2A2A31]/40 hover:bg-[#2A2A31]/80 text-[#F4F2EE] font-semibold text-sm transition-all"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
