'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MapPin, Clock, Instagram, MessageCircle, ChevronRight, CheckCircle2, ShieldCheck, Zap, Quote, X, Sun, Droplets, Globe, ChevronDown, Sparkles, Activity, Play, ArrowRight, Check, AlertTriangle, Calendar } from 'lucide-react';
import Image from 'next/image';

const WHATSAPP_NUMBER = "573144380682"; // Número actualizado de Depiel Armenia
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20quiero%20agendar%20una%20Cita%20Gold%20en%20Depiel%20Armenia.`;

// --- DICCIONARIO BÁSICO (ES/EN) ---
const t = {
  es: {
    nav: { tech: "Tecnología", zones: "Zonas", policies: "Políticas", founder: "Nosotros" },
    hero: {
      tag: "Líderes en Depilación Láser en el Quindío",
      title1: "La Evolución de tu Piel",
      title2: "Comienza Aquí.",
      sub: "Tecnología Láser Diodo de última generación con resultados desde la primera sesión.",
      cta1: "Agendar mi Cita Gold",
      cta2: "Test de Compatibilidad"
    },
    trust: {
      t1: "5.0 en Google Maps",
      t2: "+10.2k Seguidores en Instagram",
      t3: "Tecnología Certificada INVIMA"
    },
    zones: {
      title: "Nuestros Servicios",
      sub: "Selecciona el área que deseas tratar para conocer tu inversión.",
      small: { name: "Zona Pequeña", price: "$110.000", desc: "Axilas, Bozo, Mentón o Línea Alba." },
      medium: { name: "Zona Mediana", price: "$260.000", desc: "Bikini completo, Rostro completo, Medio brazo." },
      large: { name: "Zona Grande", price: "$300.000", desc: "Media pierna, Espalda superior o Pecho." },
      xlarge: { name: "Zona Extra Grande", price: "$330.000", desc: "Piernas completas o Espalda completa." },
      btn: "Reservar esta Zona"
    },
    policies: {
      title: "Nuestras Políticas",
      guarantee: {
        title: "Garantía de Reserva",
        desc: "Reserva tu espacio con el 50% del valor de la sesión."
      },
      cancellation: {
        title: "Flexibilidad",
        desc: "Cancelaciones con 24h de antelación para conservar tu depósito."
      },
      prep: {
        title: "Preparación",
        desc: "Ven rasurado/a 24h antes, sin cremas ni desodorantes."
      }
    },
    founder: {
      name: "Sammy Quiceno",
      title: "Visionaria, Emprendedora y Mentora de Líderes.",
      bio: "Liderando la depilación láser en el Quindío con un enfoque en el empoderamiento y el ritual de amor propio."
    },
    location: {
      title: "Encuéntranos en Armenia",
      address: "Cra 16 # 4b1 2, Edificio Depiel, Armenia, Quindío.",
      hours: "Lunes a Sábado (8:00 a.m. – 6:00 p.m.)"
    },
    results: {
      title: "Resultados Reales",
      sub: "Transformaciones visibles desde la primera sesión. Tu piel, más suave que nunca.",
      before: "Antes",
      after: "Después"
    },
    process: {
      title: "Tu Experiencia Gold",
      sub: "Paso a paso de tu ritual de belleza en Depiel.",
      step1: { t: "Valoración", d: "Analizamos tu fototipo y tipo de vello." },
      step2: { t: "Preparación", d: "Limpieza y delimitación de la zona a tratar." },
      step3: { t: "Aplicación", d: "Láser Diodo con punta de zafiro a -5°C (Sin dolor)." },
      step4: { t: "Post-Cuidado", d: "Hidratación y recomendaciones para casa." }
    },
    faq: {
      title: "Preguntas Frecuentes",
      q1: "¿Duele el tratamiento?",
      a1: "No. Nuestra tecnología de punta de zafiro enfría la piel a -5°C, haciendo que la sesión sea confortable y prácticamente indolora.",
      q2: "¿Cuántas sesiones necesito?",
      a2: "Depende de cada persona, pero generalmente se recomiendan entre 8 a 10 sesiones para resultados definitivos.",
      q3: "¿Puedo depilarme si estoy bronceada?",
      a3: "Recomendamos esperar al menos 15 días después de una exposición solar intensa para garantizar la seguridad de tu piel."
    }
  },
  en: {
    nav: { tech: "Technology", zones: "Zones", policies: "Policies", founder: "About Us" },
    hero: {
      tag: "Leading Laser Hair Removal in Quindío",
      title1: "The Evolution of Your Skin",
      title2: "Starts Here.",
      sub: "State-of-the-art Diode Laser technology with results from the first session.",
      cta1: "Book my Gold Appointment",
      cta2: "Compatibility Test"
    },
    trust: {
      t1: "5.0 on Google Maps",
      t2: "+10.2k Instagram Followers",
      t3: "INVIMA Certified Technology"
    },
    zones: {
      title: "Our Services",
      sub: "Select the area you want to treat to know your investment.",
      small: { name: "Small Zone", price: "$110,000 COP", desc: "Underarms, Upper Lip, Chin or Linea Alba." },
      medium: { name: "Medium Zone", price: "$260,000 COP", desc: "Full Bikini, Full Face, Half Arm." },
      large: { name: "Large Zone", price: "$300,000 COP", desc: "Half Leg, Upper Back or Chest." },
      xlarge: { name: "Extra Large Zone", price: "$330,000 COP", desc: "Full Legs or Full Back." },
      btn: "Book this Zone"
    },
    policies: {
      title: "Our Policies",
      guarantee: {
        title: "Reservation Guarantee",
        desc: "Reserve your space with 50% of the session value."
      },
      cancellation: {
        title: "Flexibility",
        desc: "Cancellations with 24h notice to keep your deposit."
      },
      prep: {
        title: "Preparation",
        desc: "Come shaved 24h before, without creams or deodorants."
      }
    },
    founder: {
      name: "Sammy Quiceno",
      title: "Visionary, Entrepreneur and Mentor of Leaders.",
      bio: "Leading laser hair removal in Quindío with a focus on empowerment and the ritual of self-love."
    },
    location: {
      title: "Find Us in Armenia",
      address: "Cra 16 # 4b1 2, Edificio Depiel, Armenia, Quindío.",
      hours: "Monday to Saturday (8:00 a.m. – 6:00 p.m.)"
    },
    results: {
      title: "Real Results",
      sub: "Visible transformations from the first session. Your skin, smoother than ever.",
      before: "Before",
      after: "After"
    },
    process: {
      title: "Your Gold Experience",
      sub: "Step by step of your beauty ritual at Depiel.",
      step1: { t: "Assessment", d: "We analyze your phototype and hair type." },
      step2: { t: "Preparation", d: "Cleaning and delimitation of the area to be treated." },
      step3: { t: "Application", d: "Diode Laser with sapphire tip at -5°C (Painless)." },
      step4: { t: "Post-Care", d: "Hydration and recommendations for home." }
    },
    faq: {
      title: "Frequently Asked Questions",
      q1: "Does the treatment hurt?",
      a1: "No. Our sapphire tip technology cools the skin to -5°C, making the session comfortable and virtually painless.",
      q2: "How many sessions do I need?",
      a2: "It depends on each person, but generally 8 to 10 sessions are recommended for permanent results.",
      q3: "Can I get treatment if I'm tanned?",
      a3: "We recommend waiting at least 15 days after intense sun exposure to ensure your skin's safety."
    }
  }
};

export default function Home() {
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeZone, setActiveZone] = useState<keyof typeof t.es.zones>('small');
  
  // Quiz State
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({ hair: '', skin: '', zone: '' });

  const currentT = t[lang];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleQuizAnswer = (key: string, value: string) => {
    setQuizAnswers(prev => ({ ...prev, [key]: value }));
    if (quizStep < 3) {
      setQuizStep(prev => prev + 1);
    }
  };

  const getQuizWhatsAppLink = () => {
    const msg = `Hola, acabo de hacer el test en la página. Mi vello es ${quizAnswers.hair}, mi piel es ${quizAnswers.skin} y me interesa la zona ${quizAnswers.zone}. Quiero agendar mi Cita Gold.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  const isHairWarning = quizAnswers.hair === 'Pelirrojo' || quizAnswers.hair === 'Canoso';

  return (
    <main className="min-h-screen bg-[#FBFAFA] text-[#0A0A0A] selection:bg-[#D4AF37] selection:text-white font-sans overflow-x-hidden pb-24 md:pb-0">
      
      {/* Mobile Floating Navigation Pill */}
      <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-[340px]">
        <div className="bg-white/95 backdrop-blur-xl border border-[#E9C4B6]/30 shadow-2xl shadow-[#E9C4B6]/20 rounded-full px-4 py-2.5 flex items-center justify-between">
          <a href="#zonas" className="flex flex-col items-center gap-0.5 text-[#0A0A0A]/60 hover:text-[#D4AF37] transition-colors">
            <MapPin className="w-4 h-4" />
            <span className="text-[9px] font-medium">{currentT.nav.zones}</span>
          </a>
          <a href="#resultados" className="flex flex-col items-center gap-0.5 text-[#0A0A0A]/60 hover:text-[#D4AF37] transition-colors">
            <Sparkles className="w-4 h-4" />
            <span className="text-[9px] font-medium">{currentT.results.title.split(' ')[0]}</span>
          </a>
          <a href="#faq" className="flex flex-col items-center gap-0.5 text-[#0A0A0A]/60 hover:text-[#D4AF37] transition-colors">
            <MessageCircle className="w-4 h-4" />
            <span className="text-[9px] font-medium">FAQ</span>
          </a>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-0.5 text-[#0A0A0A] hover:text-white bg-[#E9C4B6] hover:bg-[#D4AF37] px-5 py-1.5 rounded-full transition-colors shadow-md"
          >
            <Calendar className="w-4 h-4" />
            <span className="text-[9px] font-bold">{lang === 'es' ? 'Agendar' : 'Book'}</span>
          </a>
        </div>
      </div>

      {/* Sticky Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-4 text-[#0A0A0A]' : 'bg-transparent py-6 text-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <button 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
            className="font-serif text-2xl font-bold tracking-tighter hover:opacity-80 transition-opacity"
          >
            DEPIEL<span className="text-[#D4AF37]">.</span>
          </button>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#zonas" className="hover:text-[#D4AF37] transition-colors">{currentT.nav.zones}</a>
            <a href="#resultados" className="hover:text-[#D4AF37] transition-colors">{currentT.results.title}</a>
            <a href="#faq" className="hover:text-[#D4AF37] transition-colors">FAQ</a>
            <a href="#nosotros" className="hover:text-[#D4AF37] transition-colors">{currentT.nav.founder}</a>
          </nav>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className={`flex items-center gap-2 text-sm font-medium hover:text-[#D4AF37] transition-colors px-3 py-1.5 rounded-full ${isScrolled ? 'bg-black/5' : 'bg-white/10'}`}
            >
              <Globe className="w-4 h-4" />
              {lang.toUpperCase()}
            </button>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:flex px-5 py-2 rounded-full text-sm font-semibold transition-colors ${isScrolled ? 'bg-[#0A0A0A] text-white hover:bg-[#D4AF37]' : 'bg-white text-[#0A0A0A] hover:bg-[#D4AF37] hover:text-white'}`}
            >
              {lang === 'es' ? 'Agendar' : 'Book Now'}
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-12 sm:pt-32 sm:pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#0A0A0A] text-white">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://picsum.photos/seed/medical-clinic/1920/1080" 
            alt="Clínica Depiel Armenia" 
            fill 
            className="object-cover opacity-40"
            referrerPolicy="no-referrer"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-xs sm:text-sm font-medium mb-6 sm:mb-8 border border-white/20">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-[#D4AF37]" />
                {currentT.hero.tag}
              </div>
              <h1 className="font-serif text-3xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] mb-4 sm:mb-6 text-balance">
                {currentT.hero.title1} <br/><span className="text-[#D4AF37] italic">{currentT.hero.title2}</span>
              </h1>
              <p className="text-base sm:text-xl text-white/80 mb-6 sm:mb-8 max-w-lg leading-relaxed">
                {currentT.hero.sub}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#D4AF37] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-white hover:text-[#0A0A0A] transition-all duration-300 shadow-xl shadow-[#D4AF37]/20 flex items-center justify-center gap-2 group"
                >
                  {currentT.hero.cta1}
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <button 
                  onClick={() => { setQuizOpen(true); setQuizStep(0); }}
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-3 sm:px-8 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <Activity className="w-4 h-4 sm:w-5 sm:h-5 group-hover:animate-pulse" />
                  {currentT.hero.cta2}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-4 sm:py-6 bg-white border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-16 text-xs sm:text-base font-medium text-[#0A0A0A]/80">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" /> {currentT.trust.t1}
            </div>
            <div className="hidden md:block w-1 h-1 bg-black/20 rounded-full" />
            <div className="flex items-center gap-2">
              <Instagram className="w-5 h-5 text-[#D4AF37]" /> {currentT.trust.t2}
            </div>
            <div className="hidden md:block w-1 h-1 bg-black/20 rounded-full" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37]" /> {currentT.trust.t3}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Anatomy Map (Services & Prices) */}
      <section id="zonas" className="py-12 sm:py-24 bg-[#FBFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <h2 className="font-serif text-2xl sm:text-5xl font-bold mb-4 sm:mb-6">{currentT.zones.title}</h2>
            <p className="text-base sm:text-lg text-black/70">{currentT.zones.sub}</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-center">
            {/* Interactive Body Map (Simplified representation) */}
            <div className="w-full lg:w-1/3 bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 border border-black/5 shadow-xl flex items-center justify-center relative min-h-[300px] sm:min-h-[500px] hover:-translate-y-2 transition-transform duration-500">
               <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
               <div className="relative z-10 flex flex-col gap-4 w-full">
                  <h3 className="font-bold text-center mb-4 text-black/50 uppercase tracking-widest text-[10px] sm:text-sm">Selecciona tu zona</h3>
                  {(['small', 'medium', 'large', 'xlarge'] as const).map((zoneKey) => (
                    <button
                      key={zoneKey}
                      onClick={() => setActiveZone(zoneKey)}
                      className={`w-full text-left px-4 py-3 sm:px-6 sm:py-4 rounded-xl sm:rounded-2xl font-bold transition-all duration-300 flex justify-between items-center text-sm sm:text-base ${
                        activeZone === zoneKey 
                          ? 'bg-[#0A0A0A] text-white shadow-lg scale-105' 
                          : 'bg-[#FBFAFA] text-black/70 hover:bg-black/5 border border-black/5'
                      }`}
                    >
                      {/* @ts-ignore */}
                      {currentT.zones[zoneKey].name}
                      {activeZone === zoneKey && <ChevronRight className="w-5 h-5 text-[#D4AF37]" />}
                    </button>
                  ))}
               </div>
            </div>

            {/* Zone Details Card */}
            <div className="w-full lg:w-2/3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeZone}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-8 sm:p-12 rounded-[2rem] border border-black/5 shadow-2xl shadow-black/5 h-full flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-all duration-500"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#E9C4B6]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#D4AF37]/20 transition-colors duration-700" />
                  
                  <div className="relative z-10">
                    {/* @ts-ignore */}
                    <h3 className="font-serif text-2xl sm:text-4xl font-bold mb-3 sm:mb-4">{currentT.zones[activeZone].name}</h3>
                    
                    <div className="bg-[#FBFAFA] p-4 sm:p-6 rounded-2xl border border-black/5 mb-6 sm:mb-8">
                      <h4 className="font-bold flex items-center gap-2 mb-2 sm:mb-3 text-sm sm:text-base">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                        Áreas Incluidas
                      </h4>
                      {/* @ts-ignore */}
                      <p className="text-black/70 text-base sm:text-lg">{currentT.zones[activeZone].desc}</p>
                    </div>
                  </div>

                  <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-black/5">
                    <div className="text-center sm:text-left">
                      <div className="text-[10px] sm:text-sm text-black/50 uppercase tracking-wider font-semibold mb-1">Inversión por Sesión</div>
                      {/* @ts-ignore */}
                      <div className="font-serif text-3xl sm:text-4xl font-bold text-[#0A0A0A] group-hover:text-[#D4AF37] transition-colors duration-300">{currentT.zones[activeZone].price}</div>
                    </div>
                    <a 
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto bg-[#0A0A0A] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-[#D4AF37] transition-colors text-center shadow-lg hover:shadow-[#D4AF37]/30"
                    >
                      {currentT.zones.btn}
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Process */}
      <section className="py-12 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <h2 className="font-serif text-2xl sm:text-5xl font-bold mb-4 sm:mb-6">{currentT.process.title}</h2>
            <p className="text-base sm:text-lg text-black/70">{currentT.process.sub}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="relative group">
                <div className="bg-[#FBFAFA] p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-black/5 h-full hover:bg-white hover:shadow-xl transition-all duration-300">
                  <div className="text-4xl sm:text-5xl font-serif font-bold text-[#D4AF37]/20 mb-3 sm:mb-4 group-hover:text-[#D4AF37]/40 transition-colors">0{step}</div>
                  {/* @ts-ignore */}
                  <h3 className="font-bold text-lg sm:text-xl mb-2">{currentT.process[`step${step}`].t}</h3>
                  {/* @ts-ignore */}
                  <p className="text-sm sm:text-black/60">{currentT.process[`step${step}`].d}</p>
                </div>
                {step < 4 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                    <ChevronRight className="w-8 h-8 text-[#D4AF37]/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Gallery */}
      <section id="resultados" className="py-12 sm:py-24 bg-[#FBFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <h2 className="font-serif text-2xl sm:text-5xl font-bold mb-4 sm:mb-6">{currentT.results.title}</h2>
            <p className="text-base sm:text-lg text-black/70">{currentT.results.sub}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-8">
            {[1, 2].map((i) => (
              <div key={i} className="bg-white p-3 sm:p-4 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-xl border border-black/5 overflow-hidden group">
                <div className="flex gap-2 h-[250px] sm:h-[400px]">
                  <div className="relative flex-1 overflow-hidden rounded-2xl">
                    <Image 
                      src={`https://picsum.photos/seed/before${i}/400/600`} 
                      alt="Antes" 
                      fill 
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                      {currentT.results.before}
                    </div>
                  </div>
                  <div className="relative flex-1 overflow-hidden rounded-2xl">
                    <Image 
                      src={`https://picsum.photos/seed/after${i}/400/600`} 
                      alt="Después" 
                      fill 
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 bg-[#D4AF37] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                      {currentT.results.after}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid Policies */}
      <section id="politicas" className="py-12 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <h2 className="font-serif text-2xl sm:text-5xl font-bold mb-4 sm:mb-6">{currentT.policies.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-[#FBFAFA] p-6 sm:p-8 rounded-2xl sm:rounded-[2rem] border border-black/5 hover:-translate-y-2 transition-transform duration-500 shadow-lg shadow-black/5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-[#D4AF37]" />
              </div>
              <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3">{currentT.policies.guarantee.title}</h3>
              <p className="text-sm sm:text-base text-black/70 leading-relaxed">{currentT.policies.guarantee.desc}</p>
            </div>
            
            <div className="bg-[#FBFAFA] p-6 sm:p-8 rounded-2xl sm:rounded-[2rem] border border-black/5 hover:-translate-y-2 transition-transform duration-500 shadow-lg shadow-black/5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                <Clock className="w-6 h-6 sm:w-7 sm:h-7 text-[#D4AF37]" />
              </div>
              <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3">{currentT.policies.cancellation.title}</h3>
              <p className="text-sm sm:text-base text-black/70 leading-relaxed">{currentT.policies.cancellation.desc}</p>
            </div>
            
            <div className="bg-[#FBFAFA] p-6 sm:p-8 rounded-2xl sm:rounded-[2rem] border border-black/5 hover:-translate-y-2 transition-transform duration-500 shadow-lg shadow-black/5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                <Droplets className="w-6 h-6 sm:w-7 sm:h-7 text-[#D4AF37]" />
              </div>
              <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3">{currentT.policies.prep.title}</h3>
              <p className="text-sm sm:text-base text-black/70 leading-relaxed">{currentT.policies.prep.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-12 sm:py-24 bg-[#FBFAFA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="font-serif text-2xl sm:text-5xl font-bold mb-4 sm:mb-6">{currentT.faq.title}</h2>
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            {[1, 2, 3].map((i) => (
              <details key={i} className="group bg-white rounded-xl sm:rounded-2xl border border-black/5 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <summary className="flex justify-between items-center p-4 sm:p-6 cursor-pointer list-none font-bold text-base sm:text-lg">
                  {/* @ts-ignore */}
                  {currentT.faq[`q${i}`]}
                  <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-sm sm:text-base text-black/70 leading-relaxed">
                  {/* @ts-ignore */}
                  {currentT.faq[`a${i}`]}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section id="nosotros" className="py-12 sm:py-24 bg-[#0A0A0A] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-[#E9C4B6]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10 sm:gap-16">
            <div className="w-full lg:w-1/2">
              <div className="relative w-full aspect-[4/5] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/female-doctor/800/1000" 
                  alt="Sammy Quiceno - Fundadora de Depiel" 
                  fill 
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <Quote className="w-8 h-8 sm:w-12 sm:h-12 text-[#D4AF37] mb-4 sm:mb-6 opacity-50 mx-auto lg:mx-0" />
              <h2 className="font-serif text-3xl sm:text-5xl font-bold mb-3 sm:mb-4">{currentT.founder.name}</h2>
              <h3 className="text-lg sm:text-xl text-[#D4AF37] mb-6 sm:mb-8 font-medium">{currentT.founder.title}</h3>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed mb-6 sm:mb-8">
                &quot;{currentT.founder.bio}&quot;
              </p>
              <a 
                href="https://www.instagram.com/depiel_depilacionlaser" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-white hover:text-[#D4AF37] transition-colors font-semibold text-sm sm:text-base"
              >
                <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
                Conoce más en Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Local SEO & Original Map (Armenia) */}
      <section className="py-12 sm:py-24 bg-[#FBFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 bg-white rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-12 border border-black/5 shadow-2xl">
            <div className="w-full lg:w-1/3 flex flex-col justify-center">
              <h2 className="font-serif text-2xl sm:text-4xl font-bold mb-6 sm:mb-8">{currentT.location.title}</h2>
              
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="bg-[#D4AF37]/10 p-2 sm:p-3 rounded-full shrink-0">
                    <MapPin className="w-5 h-5 sm:w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg mb-1">Dirección</h4>
                    <p className="text-sm sm:text-base text-black/70">{currentT.location.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-[#D4AF37]/10 p-3 rounded-full shrink-0">
                    <Clock className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Horario</h4>
                    <p className="text-black/70">{currentT.location.hours}</p>
                  </div>
                </div>
              </div>
              
              <a 
                href="https://maps.google.com/?q=Cra+16+%23+4b1+2,+Edificio+Depiel,+Armenia,+Quindío"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 bg-[#0A0A0A] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#D4AF37] transition-colors text-center inline-block"
              >
                Cómo Llegar
              </a>
            </div>
            
            <div className="w-full lg:w-2/3 h-[400px] lg:h-auto rounded-[2rem] overflow-hidden border border-black/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3977.123456789!2d-75.6666667!3d4.5333333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwMzInMDAuMCJOIDc1wrA0MCcwMC4wIlc!5e0!3m2!1ses!2sco!4v1610000000000!5m2!1ses!2sco" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] text-white/40 py-12 text-center text-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-2xl font-bold text-white tracking-tighter">
            DEPIEL<span className="text-[#D4AF37]">.</span>
          </div>
          <p>© {new Date().getFullYear()} Depiel by Sammy Quiceno. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/depiel_depilacionlaser" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Chatbot */}
      <WhatsAppChatbot lang={lang} />

      {/* IA Funnel Quiz Modal */}
      <AnimatePresence>
        {quizOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuizOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="bg-[#0A0A0A] text-white p-6 flex justify-between items-center">
                <h3 className="font-serif text-xl font-bold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                  Test de Compatibilidad Láser
                </h3>
                <button onClick={() => setQuizOpen(false)} className="text-white/70 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-8">
                {/* Progress Bar */}
                <div className="w-full bg-black/5 h-2 rounded-full mb-8 overflow-hidden">
                  <div 
                    className="bg-[#D4AF37] h-full transition-all duration-500" 
                    style={{ width: `${((quizStep + 1) / 4) * 100}%` }}
                  />
                </div>

                <AnimatePresence mode="wait">
                  {quizStep === 0 && (
                    <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h4 className="font-bold text-xl mb-6">¿De qué color es el vello que deseas tratar?</h4>
                      <div className="space-y-3">
                        {['Negro', 'Castaño', 'Rubio', 'Pelirrojo', 'Canoso'].map(opt => (
                          <button key={opt} onClick={() => handleQuizAnswer('hair', opt)} className="w-full text-left p-4 border border-black/10 rounded-xl hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-colors font-medium">
                            {opt}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {quizStep === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h4 className="font-bold text-xl mb-6">¿Cuál es tu fototipo de piel?</h4>
                      <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-2">
                        {['Muy Clara (I)', 'Clara (II)', 'Trigueña (III)', 'Morena (IV)', 'Oscura (V)', 'Muy Oscura (VI)'].map(opt => (
                          <button key={opt} onClick={() => handleQuizAnswer('skin', opt)} className="w-full text-left p-4 border border-black/10 rounded-xl hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-colors font-medium">
                            {opt}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {quizStep === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h4 className="font-bold text-xl mb-6">¿Qué zona te interesa más?</h4>
                      <div className="space-y-3">
                        {['Zona Pequeña', 'Zona Mediana', 'Zona Grande', 'Zona Extra Grande'].map(opt => (
                          <button key={opt} onClick={() => handleQuizAnswer('zone', opt)} className="w-full text-left p-4 border border-black/10 rounded-xl hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-colors font-medium">
                            {opt}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {quizStep === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                      {isHairWarning ? (
                        <>
                          <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <AlertTriangle className="w-10 h-10" />
                          </div>
                          <h4 className="font-serif text-3xl font-bold mb-4">Aviso Importante</h4>
                          <p className="text-black/70 mb-8 text-lg">
                            El láser diodo actúa sobre la melanina del vello. Los vellos pelirrojos o canosos tienen poca o nula melanina, por lo que el tratamiento puede ser menos efectivo. Te recomendamos agendar una valoración para analizar tu caso específico.
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle2 className="w-10 h-10" />
                          </div>
                          <h4 className="font-serif text-3xl font-bold mb-4">¡Eres Candidato/a Ideal!</h4>
                          <p className="text-black/70 mb-8 text-lg">
                            Tu piel responderá perfectamente a nuestro Láser Diodo con Punta de Zafiro a -5°C.
                          </p>
                        </>
                      )}
                      <a 
                        href={getQuizWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#D4AF37] text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-[#0A0A0A] transition-colors inline-block w-full"
                      >
                        Agendar mi Valoración
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}

function WhatsAppChatbot({ lang }: { lang: 'es' | 'en' }) {
  const [isOpen, setIsOpen] = useState(false);

  const options = lang === 'es' ? [
    { label: "Hola, quiero agendar en Armenia", text: "Hola, quiero agendar en Armenia" },
    { label: "Ver Precios", text: "Hola, me gustaría ver los precios de depilación láser" },
    { label: "Consultar Preparación", text: "Hola, ¿qué debo tener en cuenta antes de mi cita?" }
  ] : [
    { label: "Hi, I want to book in Armenia", text: "Hi, I want to book in Armenia" },
    { label: "See Pricing", text: "Hi, I'd like to see the laser hair removal pricing" },
    { label: "Preparation Info", text: "Hi, what should I know before my appointment?" }
  ];

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 bg-white rounded-2xl shadow-2xl border border-black/5 overflow-hidden w-64 sm:w-72"
          >
            <div className="bg-[#25D366] text-white p-4 flex justify-between items-center">
              <div>
                <h4 className="font-bold">Depiel Asistente</h4>
                <p className="text-xs text-white/80">{lang === 'es' ? 'En línea' : 'Online'}</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-[#FBFAFA]">
              <p className="text-sm text-black/70 mb-4 bg-white p-3 rounded-xl rounded-tl-none shadow-sm border border-black/5">
                {lang === 'es' ? '¡Hola! 👋 ¿En qué te podemos ayudar hoy?' : 'Hello! 👋 How can we help you today?'}
              </p>
              <div className="space-y-2">
                {options.map((opt, i) => (
                  <a
                    key={i}
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(opt.text)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-left bg-white border border-[#D4AF37]/30 text-black text-sm p-3 rounded-xl hover:bg-[#D4AF37] hover:text-white transition-colors shadow-sm"
                  >
                    {opt.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:shadow-[#25D366]/50 transition-all duration-300 group flex items-center justify-center relative"
        aria-label="Contactar por WhatsApp"
      >
        {/* Rose Gold Glow Effect */}
        <div className="absolute inset-0 bg-[#E9C4B6] rounded-full blur-xl opacity-50 animate-pulse -z-10" />
        
        {isOpen ? <X className="w-8 h-8" /> : (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
          </svg>
        )}
        {!isOpen && (
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-black px-4 py-2 rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl">
            {lang === 'es' ? '¡Chatea con nosotros!' : 'Chat with us!'}
          </span>
        )}
      </button>
    </div>
  );
}
