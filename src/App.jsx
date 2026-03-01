import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scissors, Sparkles, MapPin, Instagram, CheckCircle, ChevronRight, Droplet, Star, Clock, Crown, RefreshCw } from 'lucide-react';

// --- CONFIGURACIÓN Y DATOS ---

const LOGO_FULL_URL = "https://adsbdeprdhbldprvricj.supabase.co/storage/v1/object/public/takane_studio/logo_hero.png"; 

const SERVICES = [
  { 
    id: 1, 
    name: 'Corte, Cejas + Exp. Premium', 
    price: '$19.990 CLP', 
    desc: 'El combo perfecto si no usas barba. Limpieza carbón activo, Mascarilla Gold, perfilado de cejas, asesoría y café de especialidad.', 
    icon: Crown,
    isPremium: true
  },
  { 
    id: 2, 
    name: 'Corte, Barba + Lujo Total', 
    price: '$29.990 CLP', 
    desc: 'El máximo nivel de lujo. Mascarilla Gold, exfoliación profunda, masaje capilar y tu bebida favorita mientras desconectas.', 
    icon: Crown, 
    isPremium: true 
  },
  { 
    id: 3, 
    name: 'Corte, Barba + Vapor VIP', 
    price: '$23.990 CLP', 
    desc: 'Experiencia de relajación total. Afeitado VIP con vapozono, toallas calientes y masaje capilar para liberar tensiones.', 
    icon: Crown, 
    isPremium: true 
  },
  { 
    id: 4, 
    name: 'Corte, Barba Tradicional', 
    price: '$19.990 CLP', 
    desc: 'Mantenimiento rápido y efectivo. Corte preciso y arreglo de barba tradicional para el hombre práctico, impecable y sin esperas.', 
    icon: Scissors 
  },
  { 
    id: 5, 
    name: 'Corte, Perfilado de Cejas', 
    price: '$16.500 CLP', 
    desc: 'Potencia tu mirada y rasgos faciales. Usamos visajismo para adaptar el corte a tu rostro, terminando con delineado profesional.', 
    icon: Sparkles 
  },
  { 
    id: 6, 
    name: 'Corte de Autor', 
    price: '$14.990 CLP', 
    desc: 'Renueva tu marca personal. Asesoría de imagen según tus facciones y acabado con productos de alta gama para un estilo duradero.', 
    icon: Scissors 
  },
];

// --- COMPONENTES UI REUTILIZABLES ---

const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`py-24 px-6 md:px-12 max-w-7xl mx-auto ${className}`}>
    {children}
  </section>
);

const SectionTitle = ({ title, subtitle, stamp }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    className="mb-16 relative"
  >
    {stamp && (
      <span className="absolute -top-6 -left-4 font-jp text-[#8B0000] text-sm font-bold tracking-widest opacity-60 border border-[#8B0000] p-1 rotate-[-5deg]">
        {stamp}
      </span>
    )}
    <h2 className="font-bebas text-5xl md:text-7xl text-[#F5F5F5] uppercase tracking-wide">
      {title}
    </h2>
    {subtitle && <p className="text-[#A3A3A3] font-inter mt-3 text-lg">{subtitle}</p>}
    <div className="w-24 h-[2px] bg-[#E8D8B5] mt-6 opacity-50" />
  </motion.div>
);

const Button = ({ variant = 'primary', children, onClick, className = '', href }) => {
  const base = "font-inter font-semibold uppercase tracking-wider text-sm transition-all duration-300 flex items-center justify-center gap-2 px-8 py-4";
  const variants = {
    primary: "bg-[#E8D8B5] text-[#0B0B0D] hover:bg-[#C9B07E] hover:scale-[1.02] shadow-[0_0_15px_rgba(232,216,181,0.2)]",
    secondary: "border border-[rgba(232,216,181,0.5)] text-[#E8D8B5] hover:bg-[rgba(232,216,181,0.05)] hover:border-[#E8D8B5] hover:shadow-[0_0_15px_rgba(255,176,0,0.15)]",
  };
  
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${variants[variant]} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const KoiSeparator = () => (
  <div className="w-full flex justify-center items-center pointer-events-none my-24 overflow-hidden gap-8">
    <div className="w-1/4 h-[1px] bg-gradient-to-r from-transparent via-[rgba(232,216,181,0.05)] to-[rgba(232,216,181,0.4)]"></div>
    <motion.svg 
      width="280" height="140" viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg"
      initial={{ opacity: 0, scale: 0.95, y: 20 }} whileInView={{ opacity: 0.9, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }} transition={{ duration: 1.5, ease: "easeOut" }}
      className="drop-shadow-[0_0_15px_rgba(232,216,181,0.1)]"
    >
      <defs>
        <linearGradient id="koiGradDetail" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8D8B5" />      
          <stop offset="50%" stopColor="#C9B07E" />      
          <stop offset="100%" stopColor="#FFB000" stopOpacity="0.8" /> 
        </linearGradient>
      </defs>
      <circle cx="260" cy="30" r="6" stroke="#C9B07E" strokeWidth="0.8" opacity="0.4" />
      <circle cx="260" cy="30" r="2" fill="#C9B07E" opacity="0.6" />
      <circle cx="280" cy="50" r="4" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.3" />
      <circle cx="245" cy="15" r="3" stroke="#FFB000" strokeWidth="0.8" opacity="0.4" />
      <path d="M 65,65 C 40,20 80,10 90,30 C 95,40 85,55 75,60" stroke="url(#koiGradDetail)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M 70,60 C 55,30 80,20 85,35" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.5"/>
      <path d="M 72,62 C 62,40 75,30 80,40" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.5"/>
      <path d="M 85,100 C 90,145 130,140 135,120 C 135,110 115,100 100,95" stroke="url(#koiGradDetail)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M 95,100 C 105,130 120,130 125,115" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.5"/>
      <path d="M 98,98 C 110,120 115,120 115,110" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.5"/>
      <path d="M 220,70 C 260,30 290,50 280,80 C 295,90 280,120 250,110 C 260,130 230,135 210,100" stroke="url(#koiGradDetail)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M 220,75 C 250,45 270,60 265,80" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.6"/>
      <path d="M 215,85 C 240,110 260,105 240,95" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.6"/>
      <path d="M 210,95 C 225,120 240,110 225,100" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.6"/>
      <path d="M 20,80 C 40,40 120,30 180,55 C 200,65 215,65 220,70 C 215,85 200,95 180,95 C 130,95 70,120 20,80 Z" stroke="url(#koiGradDetail)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M 45,55 C 60,65 65,85 55,100" stroke="#C9B07E" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M 50,60 C 60,70 65,85 58,95" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.5"/>
      <circle cx="35" cy="65" r="2.5" fill="#FFB000" filter="drop-shadow(0 0 4px #FFB000)"/>
      <circle cx="42" cy="90" r="1.5" fill="#C9B07E"/>
      <path d="M 22,82 Q 10,95 5,105" stroke="#E8D8B5" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M 20,75 Q 10,65 8,55" stroke="#E8D8B5" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M 120,45 C 150,30 180,40 190,55" stroke="#C9B07E" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M 130,48 Q 145,35 155,50" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.5"/>
      <path d="M 145,45 Q 160,35 170,52" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.5"/>
      <path d="M 160,45 Q 175,40 180,55" stroke="#E8D8B5" strokeWidth="0.8" opacity="0.5"/>
      <path d="M 75,70 Q 80,78 72,85" stroke="#E8D8B5" strokeWidth="1" opacity="0.6" strokeLinecap="round"/>
      <path d="M 85,65 Q 92,75 82,85" stroke="#E8D8B5" strokeWidth="1" opacity="0.6" strokeLinecap="round"/>
      <path d="M 95,62 Q 102,72 92,85" stroke="#E8D8B5" strokeWidth="1" opacity="0.6" strokeLinecap="round"/>
      <path d="M 105,60 Q 112,70 102,82" stroke="#E8D8B5" strokeWidth="1" opacity="0.6" strokeLinecap="round"/>
      <path d="M 90,75 Q 98,85 88,95" stroke="#C9B07E" strokeWidth="1" opacity="0.5" strokeLinecap="round"/>
      <path d="M 100,72 Q 108,82 98,92" stroke="#C9B07E" strokeWidth="1" opacity="0.5" strokeLinecap="round"/>
      <path d="M 110,68 Q 118,78 108,88" stroke="#C9B07E" strokeWidth="1" opacity="0.5" strokeLinecap="round"/>
      <path d="M 120,65 Q 128,75 118,85" stroke="#C9B07E" strokeWidth="1" opacity="0.5" strokeLinecap="round"/>
      <path d="M 115,75 Q 123,85 113,92" stroke="#E8D8B5" strokeWidth="1" opacity="0.4" strokeLinecap="round"/>
      <path d="M 125,72 Q 133,82 123,90" stroke="#E8D8B5" strokeWidth="1" opacity="0.4" strokeLinecap="round"/>
      <path d="M 135,70 Q 143,80 133,88" stroke="#E8D8B5" strokeWidth="1" opacity="0.4" strokeLinecap="round"/>
      <path d="M 140,78 Q 148,85 138,90" stroke="#C9B07E" strokeWidth="1" opacity="0.3" strokeLinecap="round"/>
      <path d="M 150,75 Q 158,82 148,88" stroke="#C9B07E" strokeWidth="1" opacity="0.3" strokeLinecap="round"/>
    </motion.svg>
    <div className="w-1/4 h-[1px] bg-gradient-to-l from-transparent via-[rgba(232,216,181,0.05)] to-[rgba(232,216,181,0.4)]"></div>
  </div>
);

// --- COMPONENTE PRINCIPAL ---

export default function App() {
  const BOOKING_URL = "https://takanestudio.site.agendapro.com/cl/sucursal/217048";
  
  const [quizStep, setQuizStep] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState({ q1: null, q2: null, q3: null });
  const [recommendedService, setRecommendedService] = useState(null);

  useEffect(() => {
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = LOGO_FULL_URL;
  }, []);

  const handleQuizAnswer = (step, value) => {
    const newAnswers = { ...quizAnswers, [`q${step}`]: value };
    setQuizAnswers(newAnswers);

    if (step < 3) {
      setQuizStep(step + 1);
    } else {
      let resultId = 3; 

      if (newAnswers.q1 === 'sin_barba') {
        if (newAnswers.q3 === 'cejas_gold') {
          resultId = 1; 
        } else {
          resultId = 5; 
        }
      } else {
        if (newAnswers.q3 === 'lujo') {
          resultId = 2; 
        } else {
          resultId = 3; 
        }
      }

      setRecommendedService(SERVICES.find(s => s.id === resultId));
      setQuizStep(4); 
    }
  };

  const resetQuiz = () => {
    setQuizStep(1);
    setQuizAnswers({ q1: null, q2: null, q3: null });
    setRecommendedService(null);
  };

  return (
    <div className="min-h-screen bg-transparent text-[#F5F5F5] font-inter relative selection:bg-[#E8D8B5] selection:text-[#0B0B0D]">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600&family=Noto+Sans+JP:wght@700&display=swap');
        .font-bebas { font-family: 'Bebas Neue', sans-serif; }
        .font-inter { font-family: 'Inter', sans-serif; }
        .font-jp { font-family: 'Noto Sans JP', sans-serif; }
        
        @keyframes bgShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .bg-animated-base {
          background: linear-gradient(-45deg, #050506, #14100A, #0B0B0D, #1A1308);
          background-size: 400% 400%;
          animation: bgShift 18s ease infinite;
        }
        .bg-texture {
          background-image: 
            radial-gradient(circle at 50% 0%, rgba(201, 176, 126, 0.12) 0%, transparent 80%),
            url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23E8D8B5' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .bg-noise {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.06'/%3E%3C/svg%3E");
          pointer-events: none;
        }
        html { scroll-behavior: smooth; }
        .writing-vertical-rl { writing-mode: vertical-rl; }
      `}} />
      
      <div className="fixed inset-0 z-0 bg-animated-base" />
      <div className="fixed inset-0 z-0 bg-texture pointer-events-none" />
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,11,13,0.85)_100%)] pointer-events-none" />
      <div className="fixed inset-0 z-0 bg-noise pointer-events-none" />

      {/* HEADER */}
      <header className="fixed top-0 w-full z-50 bg-[#0B0B0D]/80 backdrop-blur-md border-b border-[rgba(232,216,181,0.18)] h-20 md:h-24 flex items-center transition-all">
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between relative">
          <div className="flex items-center cursor-pointer shrink-0" onClick={() => window.scrollTo(0,0)}>
            <img 
              src={LOGO_FULL_URL} 
              alt="Takane Studio Logo" 
              className="w-[120px] sm:w-[140px] md:w-[180px] h-auto object-contain object-center drop-shadow-[0_0_12px_rgba(232,216,181,0.5)] brightness-110" 
            />
          </div>
          
          <nav className="hidden lg:flex items-center gap-10 xl:gap-16 font-inter text-base uppercase tracking-widest font-semibold text-[#A3A3A3] absolute left-1/2 -translate-x-1/2 w-max">
            <a href="#asesor" className="hover:text-[#E8D8B5] hover:scale-105 transition-all">Asesor</a>
            <a href="#servicios" className="hover:text-[#E8D8B5] hover:scale-105 transition-all">Servicios</a>
            <a href="#experiencia" className="hover:text-[#E8D8B5] hover:scale-105 transition-all">Experiencia</a>
            <a href="#ubicacion" className="hover:text-[#E8D8B5] hover:scale-105 transition-all">Ubicación</a>
          </nav>

          <Button variant="primary" className="py-2 px-6 text-xs md:text-sm shrink-0" href={BOOKING_URL}>
            Reservar
          </Button>
        </div>
      </header>

      <main className="relative z-10 pt-24 md:pt-32">
        
        {/* HERO SECTION */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden px-6 md:px-12 max-w-7xl mx-auto">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FFB000] opacity-[0.04] blur-[150px] rounded-full pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full relative z-10">
            <div className="order-2 lg:order-1 pt-12 lg:pt-0">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <div className="inline-block mb-4 border border-[rgba(232,216,181,0.3)] px-3 py-1 rounded-sm">
                  <span className="font-jp text-xs text-[#E8D8B5] uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FFB000] rounded-full animate-pulse"></span>
                    Productos de alta calidad en cada servicio.
                  </span>
                </div>
                <h1 className="font-bebas text-6xl md:text-8xl leading-[0.9] text-[#F5F5F5] mb-6 drop-shadow-lg">
                  Cortes <span className="text-[#E8D8B5]">precisos</span>.<br/> Estilo que impone.
                </h1>
                <p className="font-inter text-[#A3A3A3] text-lg md:text-xl max-w-md mb-10 leading-relaxed">
                  Barberia Urbana, con disciplina y precisión japonesa. Detalle, técnica y presencia en cada trabajo. Elevamos tu imagen.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="primary" href={BOOKING_URL}>
                    Reservar Hora <ChevronRight size={18} />
                  </Button>
                  <Button variant="secondary" onClick={() => document.getElementById('asesor').scrollIntoView()}>
                    Descubre tu estilo
                  </Button>
                </div>
              </motion.div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center items-center relative min-h-[400px]">
              <motion.div 
                className="relative w-full max-w-[450px] aspect-square flex items-center justify-center group cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              >
                <div className="absolute inset-0 bg-[#FFB000] opacity-0 group-hover:opacity-10 blur-[80px] rounded-full transition-opacity duration-700 ease-in-out"></div>
                
                <div className="absolute w-[72%] h-[72%] rounded-full overflow-hidden border border-[#C9B07E]/30 z-10 shadow-[0_0_30px_rgba(201,176,126,0.15)] group-hover:border-[#C9B07E]/80 transition-all duration-700 group-hover:scale-105">
                  <img 
                    src="https://adsbdeprdhbldprvricj.supabase.co/storage/v1/object/public/takane_studio/Imagen_takane.jfif" 
                    alt="Estilo Takane" 
                    className="w-full h-full object-cover filter contrast-110 saturate-50 group-hover:saturate-100 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0B0B0D]/70 via-transparent to-transparent pointer-events-none"></div>
                </div>

                <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-[0_0_20px_rgba(232,216,181,0.2)] z-20 pointer-events-none">
                  <motion.path
                    d="M100 15 C 160 15, 185 60, 185 100 C 185 150, 140 185, 100 185 C 50 185, 15 140, 15 100 C 15 50, 60 20, 95 18"
                    fill="transparent" stroke="#E8D8B5" strokeWidth="2.5" strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.6 }}
                    transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
                    className="group-hover:stroke-[#FFB000] transition-colors duration-1000"
                  />
                  <motion.circle 
                    cx="100" cy="15" r="2" fill="#FFB000"
                    initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.5, 1] }}
                    transition={{ delay: 2, duration: 2, repeat: Infinity, repeatType: "reverse" }}
                    className="filter drop-shadow-[0_0_5px_#FFB000]"
                  />
                </svg>

                <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-30">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i} className="absolute w-1 h-1 bg-[#C9B07E] rounded-full"
                      style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
                      animate={{ y: [0, -40], opacity: [0, 1, 0] }}
                      transition={{ duration: 2 + Math.random(), repeat: Infinity, delay: Math.random() * 2 }}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <KoiSeparator />

        {/* FUNNEL DE VENTAS: ASESOR DINÁMICO */}
        <Section id="asesor" className="relative">
          <SectionTitle 
            title="Tu Experiencia Ideal" 
            subtitle="Responde 3 preguntas rápidas y descubre el servicio premium diseñado específicamente para ti." 
            stamp="選択"
          />
          
          <div className="max-w-3xl mx-auto bg-[#14100A]/60 backdrop-blur-md border border-[#C9B07E]/30 p-8 md:p-12 relative overflow-hidden shadow-[0_0_40px_rgba(201,176,126,0.05)]">
            <div className="absolute top-0 left-0 w-full h-1 bg-[rgba(232,216,181,0.1)]">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#C9B07E] to-[#FFB000]"
                initial={{ width: '0%' }}
                animate={{ width: `${(quizStep / 4) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <AnimatePresence mode="wait">
              {quizStep === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center">
                  <span className="text-[#C9B07E] font-inter text-xs uppercase tracking-widest font-bold mb-4 block">Paso 1 de 3</span>
                  <h3 className="font-bebas text-4xl md:text-5xl text-[#F5F5F5] mb-8">¿Cuál es tu estilo facial actual?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button onClick={() => handleQuizAnswer(1, 'barba')} className="border border-[rgba(232,216,181,0.2)] bg-[#0B0B0D] hover:bg-[#C9B07E]/10 hover:border-[#C9B07E] p-6 transition-all group flex flex-col items-center gap-4">
                      <Scissors size={32} className="text-[#A3A3A3] group-hover:text-[#C9B07E] transition-colors" />
                      <span className="font-inter font-semibold text-lg text-[#F5F5F5]">Llevo Barba</span>
                    </button>
                    <button onClick={() => handleQuizAnswer(1, 'sin_barba')} className="border border-[rgba(232,216,181,0.2)] bg-[#0B0B0D] hover:bg-[#C9B07E]/10 hover:border-[#C9B07E] p-6 transition-all group flex flex-col items-center gap-4">
                      <Sparkles size={32} className="text-[#A3A3A3] group-hover:text-[#C9B07E] transition-colors" />
                      <span className="font-inter font-semibold text-lg text-[#F5F5F5]">Sin Barba</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {quizStep === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center">
                  <span className="text-[#C9B07E] font-inter text-xs uppercase tracking-widest font-bold mb-4 block">Paso 2 de 3</span>
                  <h3 className="font-bebas text-4xl md:text-5xl text-[#F5F5F5] mb-8">¿Qué buscas en tu visita de hoy?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button onClick={() => handleQuizAnswer(2, 'relax')} className="border border-[rgba(232,216,181,0.2)] bg-[#0B0B0D] hover:bg-[#C9B07E]/10 hover:border-[#C9B07E] p-6 transition-all group flex flex-col items-center gap-4">
                      <Clock size={32} className="text-[#A3A3A3] group-hover:text-[#C9B07E] transition-colors" />
                      <span className="font-inter font-semibold text-lg text-[#F5F5F5]">Experiencia VIP Completa</span>
                    </button>
                    <button onClick={() => handleQuizAnswer(2, 'rapido')} className="border border-[rgba(232,216,181,0.2)] bg-[#0B0B0D] hover:bg-[#C9B07E]/10 hover:border-[#C9B07E] p-6 transition-all group flex flex-col items-center gap-4">
                      <CheckCircle size={32} className="text-[#A3A3A3] group-hover:text-[#C9B07E] transition-colors" />
                      <span className="font-inter font-semibold text-lg text-[#F5F5F5]">Estilo Impecable Clásico</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {quizStep === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center">
                  <span className="text-[#C9B07E] font-inter text-xs uppercase tracking-widest font-bold mb-4 block">Paso 3 de 3</span>
                  <h3 className="font-bebas text-4xl md:text-5xl text-[#F5F5F5] mb-8">¿Deseas cuidado extra para tu rostro?</h3>
                  
                  {quizAnswers.q1 === 'barba' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button onClick={() => handleQuizAnswer(3, 'lujo')} className="border border-[rgba(232,216,181,0.2)] bg-[#0B0B0D] hover:bg-[#C9B07E]/10 hover:border-[#C9B07E] p-6 transition-all group flex flex-col items-center gap-4">
                        <Star size={32} className="text-[#A3A3A3] group-hover:text-[#C9B07E] transition-colors" />
                        <span className="font-inter font-semibold text-lg text-[#F5F5F5]">Mascarilla Gold y Exfoliación</span>
                      </button>
                      <button onClick={() => handleQuizAnswer(3, 'vapor')} className="border border-[rgba(232,216,181,0.2)] bg-[#0B0B0D] hover:bg-[#C9B07E]/10 hover:border-[#C9B07E] p-6 transition-all group flex flex-col items-center gap-4">
                        <Droplet size={32} className="text-[#A3A3A3] group-hover:text-[#C9B07E] transition-colors" />
                        <span className="font-inter font-semibold text-lg text-[#F5F5F5]">Vapor y Toallas Calientes</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button onClick={() => handleQuizAnswer(3, 'cejas_gold')} className="border border-[rgba(232,216,181,0.2)] bg-[#0B0B0D] hover:bg-[#C9B07E]/10 hover:border-[#C9B07E] p-6 transition-all group flex flex-col items-center gap-4">
                        <Crown size={32} className="text-[#A3A3A3] group-hover:text-[#C9B07E] transition-colors" />
                        <span className="font-inter font-semibold text-lg text-[#F5F5F5]">Mascarilla Gold y Diseño de Cejas</span>
                      </button>
                      <button onClick={() => handleQuizAnswer(3, 'solo_corte')} className="border border-[rgba(232,216,181,0.2)] bg-[#0B0B0D] hover:bg-[#C9B07E]/10 hover:border-[#C9B07E] p-6 transition-all group flex flex-col items-center gap-4">
                        <Scissors size={32} className="text-[#A3A3A3] group-hover:text-[#C9B07E] transition-colors" />
                        <span className="font-inter font-semibold text-lg text-[#F5F5F5]">Solo Corte y Asesoría Premium</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {quizStep === 4 && recommendedService && (
                <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center relative mt-4">
                  
                  {recommendedService.isPremium && (
                    <span className="absolute -top-10 -left-4 md:-top-12 md:-left-8 font-jp text-[#FFB000] text-sm font-bold tracking-widest opacity-90 border border-[#FFB000] p-1 rotate-[-5deg] shadow-[0_0_15px_rgba(255,176,0,0.3)] bg-[#0B0B0D]/80 z-20">
                      特級
                    </span>
                  )}

                  {recommendedService.isPremium && (
                    <div className="absolute top-[-50px] right-[-50px] md:right-[-60px] bg-gradient-to-r from-[#C9B07E] to-[#FFB000] text-[#0B0B0D] text-[10px] font-bold py-1 px-12 uppercase tracking-widest font-inter rotate-45 shadow-lg z-20">
                      Premium
                    </div>
                  )}

                  {recommendedService.isPremium && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#FFB000] opacity-[0.04] blur-[60px] pointer-events-none rounded-full" />
                  )}

                  <div className={`inline-flex items-center gap-2 ${recommendedService.isPremium ? 'bg-[#FFB000]/10 border-[#FFB000]/50' : 'bg-[rgba(232,216,181,0.05)] border-[rgba(232,216,181,0.2)]'} text-[#FFB000] font-inter text-xs font-bold uppercase tracking-widest px-4 py-1 mb-6 border rounded-sm relative z-10`}>
                    {recommendedService.isPremium && <Crown size={14} className="text-[#FFB000]" />}
                    Match Perfecto Encontrado
                  </div>
                  
                  <h3 className={`font-bebas text-5xl md:text-6xl ${recommendedService.isPremium ? 'text-[#FFB000] drop-shadow-[0_0_15px_rgba(255,176,0,0.2)]' : 'text-[#F5F5F5]'} mb-2 relative z-10`}>
                    {recommendedService.name}
                  </h3>
                  <span className="font-inter text-3xl text-[#E8D8B5] font-semibold block mb-8 relative z-10">{recommendedService.price}</span>
                  <p className="font-inter text-[#A3A3A3] max-w-lg mx-auto mb-10 leading-relaxed text-lg relative z-10">
                    {recommendedService.desc}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                    <Button variant="primary" href={BOOKING_URL}>
                      Agendar esta experiencia
                    </Button>
                    <button onClick={resetQuiz} className="flex items-center justify-center gap-2 font-inter text-sm text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors py-4 px-6 border border-transparent hover:border-[rgba(232,216,181,0.2)]">
                      <RefreshCw size={16} /> Volver a intentar
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Section>

        {/* SERVICIOS SECTION */}
        <Section id="servicios" className="pt-0">
          <SectionTitle 
            title="Nuestros Servicios" 
            subtitle="Calidad en todos nuestros niveles, con atención personalizada para siempre elevar tu imagen." 
            stamp="メニュ"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv, idx) => {
              const IconComponent = srv.icon;
              return (
                <motion.div
                  key={srv.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`bg-[#14100A]/40 backdrop-blur-md border ${srv.isPremium ? 'border-[#C9B07E] shadow-[0_0_20px_rgba(201,176,126,0.1)]' : 'border-[rgba(232,216,181,0.1)]'} p-8 relative group overflow-hidden transition-all duration-300 hover:border-[rgba(232,216,181,0.3)] hover:shadow-[0_0_30px_rgba(255,176,0,0.05)]`}
                >
                  {srv.isPremium && (
                    <div className="absolute top-4 right-[-35px] bg-gradient-to-r from-[#C9B07E] to-[#FFB000] text-[#0B0B0D] text-[10px] font-bold py-1 px-10 uppercase tracking-widest font-inter rotate-45 shadow-lg z-10">
                      Premium
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-br from-[rgba(232,216,181,0.03)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-3 bg-[#0B0B0D] border ${srv.isPremium ? 'border-[#C9B07E] text-[#FFB000]' : 'border-[rgba(232,216,181,0.1)] text-[#C9B07E]'} rounded-sm group-hover:text-[#FFB000] transition-colors relative`}>
                      {srv.isPremium && <div className="absolute inset-0 bg-[#FFB000] blur-md opacity-20"></div>}
                      <IconComponent size={24} strokeWidth={1.5} className="relative z-10" />
                    </div>
                    <span className="font-bebas text-2xl text-[#E8D8B5] tracking-wide relative z-10 bg-[#0B0B0D]/50 px-2 rounded backdrop-blur-sm">{srv.price}</span>
                  </div>
                  
                  <h3 className={`font-inter font-semibold text-xl ${srv.isPremium ? 'text-[#FFB000]' : 'text-[#F5F5F5]'} mb-2 pr-4`}>{srv.name}</h3>
                  <p className="font-inter text-sm text-[#A3A3A3] mb-8 leading-relaxed">
                    {srv.desc}
                  </p>
                  
                  <a 
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-left font-inter text-xs uppercase tracking-widest text-[#C9B07E] font-semibold flex items-center gap-2 group/btn hover:text-[#FFB000] transition-colors"
                  >
                    Reservar este servicio 
                    <span className="block transform group-hover/btn:translate-x-2 transition-transform">→</span>
                  </a>
                </motion.div>
              );
            })}
          </div>
        </Section>

        <KoiSeparator />

        {/* POR QUÉ TAKANE */}
        <Section id="experiencia" className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle title="Por qué Takane" stamp="品質" />
              <div className="space-y-6">
                {[
                  "Productos de alta calidad en cada servicio.",
                  "Años de experiencia en diseño de imagen.",
                  "Ambiente premium, discreto y cómodo.",
                  "Atención personalizada sin prisas."
                ].map((item, i) => (
                  <motion.div 
                    key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-8 h-8 rounded-full border border-[#C9B07E] flex items-center justify-center text-[#C9B07E] group-hover:bg-[#C9B07E] group-hover:text-[#0B0B0D] transition-colors">
                      <CheckCircle size={14} />
                    </div>
                    <span className="font-inter text-[#F5F5F5] text-lg">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} className="relative p-2"
            >
              <div className="absolute inset-0 border border-[#C9B07E] opacity-30 translate-x-4 translate-y-4 pointer-events-none" />
              <div className="relative aspect-[4/5] overflow-hidden bg-[#14100A]/40 backdrop-blur-md">
                <img 
                  src="https://adsbdeprdhbldprvricj.supabase.co/storage/v1/object/public/takane_studio/imagen_content_takene4.jfif" 
                  alt="Instalaciones Takane Studio" loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-transparent opacity-80" />
              </div>
            </motion.div>
          </div>
        </Section>

        <KoiSeparator />

        {/* REDES SOCIALES */}
        <Section id="redes" className="flex flex-col items-center text-center pt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-[#14100A]/40 backdrop-blur-md border border-[rgba(232,216,181,0.2)] p-12 w-full max-w-3xl relative overflow-hidden shadow-2xl"
          >
            <div className="absolute -right-4 -bottom-4 w-32 h-32 border-[2px] border-[#8B0000] opacity-10 rounded-sm flex items-center justify-center rotate-12 pointer-events-none">
              <span className="font-jp text-5xl text-[#8B0000] writing-vertical-rl">高音</span>
            </div>

            <Instagram size={96} className="text-[#C9B07E] mx-auto mb-6 drop-shadow-[0_0_15px_rgba(201,176,126,0.2)]" />
            <h2 className="font-bebas text-4xl md:text-5xl text-[#F5F5F5] mb-4 uppercase tracking-wide">
              Conoce nuestro trabajo
            </h2>
            <p className="font-inter text-[#A3A3A3] mb-8 max-w-md mx-auto">
              Sigue nuestra cuenta para ver los últimos cortes, inspirarte y conocer el ambiente de Takane Studio.
            </p>
            <a 
              href="https://www.instagram.com/takanestudio.cl?igsh=MTdpYXAyYmN0cHFmaw==" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#E8D8B5] text-[#0B0B0D] font-inter font-bold uppercase tracking-wider text-sm px-8 py-4 hover:bg-[#C9B07E] transition-colors shadow-[0_0_15px_rgba(232,216,181,0.2)]"
            >
              Síguenos en Instagram
            </a>
          </motion.div>
        </Section>

        <KoiSeparator />

        {/* UBICACIÓN */}
        <Section id="ubicacion" className="pt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 flex flex-col justify-center">
              <SectionTitle title="Ubicación" stamp="場所" />
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin className="text-[#C9B07E] mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-inter text-[#F5F5F5] font-semibold mb-1">Dirección</h4>
                    <p className="text-[#A3A3A3] text-sm">Av providencia 2169 L77<br/>Santiago, Chile</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-[#C9B07E] mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-inter text-[#F5F5F5] font-semibold mb-1">Horario</h4>
                    <p className="text-[#A3A3A3] text-sm">Lunes a Sábado<br/>Con cita previa</p>
                  </div>
                </div>
              </div>
              <a 
                href="https://www.google.com/maps?q=Av%20Providencia%202169%20L77,%20Santiago,%20Chile" 
                target="_blank" rel="noopener noreferrer"
                className="inline-block border border-[rgba(232,216,181,0.5)] text-[#E8D8B5] font-inter uppercase text-xs font-semibold tracking-widest py-3 px-6 text-center hover:bg-[rgba(232,216,181,0.1)] transition-colors"
              >
                Cómo llegar
              </a>
            </div>
            
            <div className="lg:col-span-2 h-[400px] bg-[#14100A]/40 backdrop-blur-md border border-[rgba(232,216,181,0.1)] p-2">
              <iframe 
                src="https://www.google.com/maps?q=Av%20Providencia%202169%20L77,%20Santiago,%20Chile&output=embed"
                width="100%" height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Mapa Takane Studio"
              ></iframe>
            </div>
          </div>
        </Section>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#0B0B0D]/60 backdrop-blur-lg border-t border-[rgba(232,216,181,0.1)] pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
          <img 
            src={LOGO_FULL_URL} alt="Takane Studio Logo Footer" 
            className="w-[200px] md:w-[280px] h-auto object-contain mb-6 opacity-90 drop-shadow-[0_0_15px_rgba(232,216,181,0.3)] hover:opacity-100 transition-all duration-500" 
          />
          <p className="text-[#A3A3A3] font-inter text-sm mb-8 mt-2">Barbería Urbano-Japonesa • Santiago, Chile</p>
          <div className="w-full h-[1px] bg-[rgba(232,216,181,0.1)] mb-8 max-w-md mx-auto" />
          <p className="font-inter text-xs text-[#A3A3A3] opacity-60">
            &copy; {new Date().getFullYear()} Takane Studio. Todos los derechos reservados.
          </p>
        </div>
      </footer>

    </div>
  );
}