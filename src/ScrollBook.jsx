import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Calendar, Clock, CheckCircle } from 'lucide-react';

// Ornate Victorian Gold Frame for inner pages
function PageFrame() {
  return (
    <>
      {/* Outer gold borders */}
      <div className="absolute inset-3 border-2 border-[#d4af37]/45 rounded-2xl pointer-events-none" />
      <div className="absolute inset-[18px] border border-[#d4af37]/20 rounded-xl pointer-events-none" />
      
      {/* Victorian Gold Corners */}
      <div className="absolute top-[18px] left-[18px] w-4 h-4 border-t-2 border-l-2 border-[#d4af37]/75 rounded-tl-sm pointer-events-none" />
      <div className="absolute top-[18px] right-[18px] w-4 h-4 border-t-2 border-r-2 border-[#d4af37]/75 rounded-tr-sm pointer-events-none" />
      <div className="absolute bottom-[18px] left-[18px] w-4 h-4 border-b-2 border-l-2 border-[#d4af37]/75 rounded-bl-sm pointer-events-none" />
      <div className="absolute bottom-[18px] right-[18px] w-4 h-4 border-b-2 border-r-2 border-[#d4af37]/75 rounded-br-sm pointer-events-none" />
      
      {/* Small corner dots */}
      <div className="absolute top-[21px] left-[21px] w-[3px] h-[3px] bg-[#d4af37]/80 rounded-full" />
      <div className="absolute top-[21px] right-[21px] w-[3px] h-[3px] bg-[#d4af37]/80 rounded-full" />
      <div className="absolute bottom-[21px] left-[21px] w-[3px] h-[3px] bg-[#d4af37]/80 rounded-full" />
      <div className="absolute bottom-[21px] right-[21px] w-[3px] h-[3px] bg-[#d4af37]/80 rounded-full" />
    </>
  );
}

// Highly detailed custom SVG animated Baptismal Font
function BaptismalFont() {
  return (
    <div className="relative w-44 h-44 md:w-52 md:h-52 mx-auto mb-6 flex items-center justify-center">
      {/* Divine light beam overlay */}
      <div 
        className="absolute top-0 bottom-[35%] w-16 bg-gradient-to-b from-yellow-200/40 via-yellow-100/10 to-transparent blur-md pointer-events-none"
        style={{ clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)" }}
      />
      
      {/* SVG Illustration of Baptismal Font */}
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
        <defs>
          {/* Gradients for stone texture and gold */}
          <linearGradient id="stoneGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="35%" stopColor="#cbd5e1" />
            <stop offset="70%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>
          <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.95" />
          </linearGradient>
          
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Pedestal Base */}
        <path d="M 70,180 L 130,180 L 122,145 L 78,145 Z" fill="url(#stoneGrad)" />
        <ellipse cx="100" cy="180" rx="30" ry="7" fill="#475569" />
        <ellipse cx="100" cy="145" rx="22" ry="4" fill="#334155" />
        
        {/* Pillar Column */}
        <rect x="86" y="98" width="28" height="48" fill="url(#stoneGrad)" rx="1" />
        <line x1="93" y1="100" x2="93" y2="145" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="100" y1="100" x2="100" y2="145" stroke="#ffffff" strokeWidth="1.5" />
        <line x1="107" y1="100" x2="107" y2="145" stroke="#64748b" strokeWidth="1.5" />
        
        {/* Pedestal Middle Ring */}
        <ellipse cx="100" cy="98" rx="18" ry="5" fill="url(#goldGrad)" />
        
        {/* Main Basin (Bowl Outer) */}
        <path d="M 40,55 C 40,95 160,95 160,55 Z" fill="url(#stoneGrad)" />
        <path d="M 40,55 C 60,65 140,65 160,55" stroke="url(#goldGrad)" strokeWidth="3" fill="none" />
        
        {/* Inner Bowl Opening */}
        <ellipse cx="100" cy="55" rx="60" ry="12" fill="#334155" />
        
        {/* Water Level */}
        <ellipse cx="100" cy="56" rx="55" ry="10" fill="url(#waterGrad)" />
        
        {/* Shimmering Water Waves (Scale & Position animation) */}
        <motion.ellipse 
          cx="100" 
          cy="56" 
          rx="51" 
          ry="8" 
          fill="#f0f9ff" 
          opacity="0.35"
          animate={{
            rx: [51, 53, 51],
            ry: [8, 8.8, 8],
            cx: [100, 99.2, 100]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Ripple Wave 1 (Splashing outwards) */}
        <motion.ellipse 
          cx="100" 
          cy="56" 
          rx="4" 
          ry="1.2" 
          stroke="#f0f9ff" 
          strokeWidth="1.5" 
          fill="none" 
          animate={{
            rx: [4, 46],
            ry: [1.2, 8.5],
            opacity: [1, 0]
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
        />

        {/* Ripple Wave 2 (Lagged delay) */}
        <motion.ellipse 
          cx="100" 
          cy="56" 
          rx="4" 
          ry="1.2" 
          stroke="#e0f2fe" 
          strokeWidth="1" 
          fill="none" 
          animate={{
            rx: [4, 32],
            ry: [1.2, 6.5],
            opacity: [1, 0]
          }}
          transition={{ duration: 2.2, delay: 1.1, repeat: Infinity, ease: "easeOut" }}
        />
        
        {/* Falling Water Droplet */}
        <motion.circle 
          cx="100" 
          cy="8" 
          r="3" 
          fill="url(#goldGrad)" 
          filter="url(#glow)"
          animate={{
            y: [0, 47],
            scaleY: [1.4, 1, 0.7],
            opacity: [0, 1, 1, 0]
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeIn" }}
        />
        
        {/* Ring decoration */}
        <ellipse cx="100" cy="55" rx="57" ry="11" stroke="url(#goldGrad)" strokeWidth="0.75" fill="none" opacity="0.4" />
      </svg>
      
      {/* Floating Sparkles around font */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => {
          const delay = i * 0.6;
          const left = 38 + Math.random() * 24;
          const scale = 0.5 + Math.random() * 0.6;
          return (
            <motion.div
              key={i}
              className="absolute w-2.5 h-2.5 bg-yellow-300 rounded-full blur-[0.8px]"
              style={{ left: `${left}%`, top: '42%', scale }}
              animate={{
                y: [0, -35 - Math.random() * 35],
                x: [0, (Math.random() - 0.5) * 16],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: 1.8 + Math.random() * 1.2,
                delay,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
          );
        })}
      </div>
      
      {/* Floating Glowing Spirit Dove Silhouette */}
      <motion.div 
        className="absolute -top-7 w-9 h-9 text-yellow-100/90 z-20"
        animate={{
          y: [0, -4, 0],
          scale: [0.95, 1.05, 0.95]
        }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full filter drop-shadow-[0_0_6px_rgba(253,224,71,0.7)]">
          <path d="M12 2C11.5 2 11 3.5 11 5C9 5.5 7 7 6 9C5 11 4.5 13 4 14C5 14 6 13.5 7.5 13C7 14.5 6.5 16 6 17C7.5 16.5 9 15.5 10 14.5C9.5 16.5 9.5 18 10 19C10.5 17 11.5 15.5 12.5 14.5C13 15.5 14 17 14 19C14.5 18 14.5 16.5 14 14.5C15 15.5 16.5 16.5 18 17C17.5 16 17 14.5 16.5 13C18 13.5 19 14 20 14C19.5 13 19 11 18 9C17 7 15 5.5 13 5C13 3.5 12.5 2 12 2Z" />
        </svg>
      </motion.div>
    </div>
  );
}

export default function ScrollBook({ isCandleLit, whatsappLink }) {
  const containerRef = useRef(null);
  
  // Tall container triggers the scroll animations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll progress to continuous 3D rotation (0 to -180 degrees)
  const rotateCover = useTransform(scrollYProgress, [0.05, 0.25], [0, -180]);
  const rotatePage1 = useTransform(scrollYProgress, [0.35, 0.55], [0, -180]);
  const rotatePage2 = useTransform(scrollYProgress, [0.65, 0.85], [0, -180]);

  // Hide the backface when the page flips past 90 degrees to show the page underneath smoothly
  const opacityCover = useTransform(scrollYProgress, [0.14, 0.15], [1, 0]);
  const opacityPage1 = useTransform(scrollYProgress, [0.44, 0.45], [1, 0]);
  const opacityPage2 = useTransform(scrollYProgress, [0.74, 0.75], [1, 0]);

  const pageStyle = "absolute inset-0 shadow-[12px_8px_25px_rgba(0,0,0,0.18)] rounded-r-3xl rounded-l-md border-r border-y border-[#d4af37]/45 flex flex-col items-center justify-center overflow-hidden";
  const paperTexture = { 
    background: "radial-gradient(circle at 50% 0%, #FFFFFF 0%, #FDFBF7 40%, #F5F0E6 100%)",
    boxShadow: "inset 0 0 40px rgba(198,170,113,0.05)"
  };

  return (
    <div ref={containerRef} className="relative w-full h-[350vh] mt-10">
      {/* Sticky container locks the book viewport-centered */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden perspective-[1500px]">
        
        <div className="relative w-full max-w-md h-[72vh] min-h-[520px] md:h-[660px] perspective-[1500px]">
           
           {/* --- HARDCOVER BACKING (Tapa Dura del Libro) --- */}
           {/* Burgundy leather cover sticking out behind pages for a rich 3D layout */}
           <div className="absolute -inset-[6px] right-[-10px] bg-gradient-to-br from-[#4a0e1b] via-[#5c1c28] to-[#2b070f] rounded-r-3xl rounded-l-md shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-[#d4af37]/25 z-0 flex items-center justify-between">
             {/* Book Spine depth */}
             <div className="absolute left-0 top-0 bottom-0 w-[14px] bg-gradient-to-r from-black/55 via-[#3d0a14] to-black/15 rounded-l-md" />
             {/* Gold corners ornaments on hardcover */}
             <div className="absolute top-1.5 right-1.5 w-6 h-6 border-t-2 border-r-2 border-[#d4af37]/50 rounded-tr-md" />
             <div className="absolute bottom-1.5 right-1.5 w-6 h-6 border-b-2 border-r-2 border-[#d4af37]/50 rounded-br-md" />
           </div>

           {/* --- PAGES DEPTH STACK (Efecto de grosor de hojas) --- */}
           {/* Multiple stacked pages on the right edge */}
           <div className="absolute top-0 bottom-0 right-[-3px] w-[3px] bg-[#eadebe] border-y border-r border-[#d4af37]/20 rounded-r-3xl z-5 shadow-sm" />
           <div className="absolute top-[2px] bottom-[2px] right-[-6px] w-[3px] bg-[#e3d3a8] border-y border-r border-[#d4af37]/15 rounded-r-3xl z-4 shadow-sm" />
           <div className="absolute top-[4px] bottom-[4px] right-[-9px] w-[3px] bg-[#dcca97] border-y border-r border-[#d4af37]/10 rounded-r-3xl z-3 shadow-md" />

           {/* Spine shadow depth inside the book */}
           <div className="absolute -left-1.5 top-0 bottom-0 w-3 bg-yellow-950/25 rounded-l-full blur-[2px] z-45 pointer-events-none" />

           {/* --- PAGE 3 (Base Page, Reception) --- */}
           <div className={`${pageStyle} z-10`} style={paperTexture}>
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
              <PageReception whatsappLink={whatsappLink} />
           </div>

           {/* --- PAGE 2 (Church & Baptism Font) --- */}
           <motion.div 
             className={`${pageStyle} z-20`} 
             style={{ ...paperTexture, rotateY: rotatePage2, transformOrigin: 'left center', backfaceVisibility: 'hidden', opacity: opacityPage2 }}
           >
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
              <PageChurch />
           </motion.div>

           {/* --- PAGE 1 (Message & Candle) --- */}
           <motion.div 
             className={`${pageStyle} z-30`} 
             style={{ ...paperTexture, rotateY: rotatePage1, transformOrigin: 'left center', backfaceVisibility: 'hidden', opacity: opacityPage1 }}
           >
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
              <PageMessage isCandleLit={isCandleLit} />
           </motion.div>

           {/* --- COVER (Top-most Page) --- */}
           <motion.div 
             className={`${pageStyle} z-40`} 
             style={{ ...paperTexture, rotateY: rotateCover, transformOrigin: 'left center', backfaceVisibility: 'hidden', opacity: opacityCover }}
           >
              <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
              <CoverContent />
           </motion.div>

           {/* Book Binding gold line overlay */}
           <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#5c1c28]/60 via-[#8a6d25]/30 to-transparent z-50 pointer-events-none shadow-inner" />
        </div>

        {/* Global Scroll Indicator */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-50 text-gray-500 text-xs tracking-widest uppercase flex flex-col items-center animate-bounce pointer-events-none">
            <span className="mb-1 text-center font-serif text-[#8a6d25] font-bold text-[10px] tracking-[0.25em]">Desliza para abrir</span>
            <div className="w-2.5 h-2.5 border-b-2 border-r-2 border-[#d4af37] rotate-45" />
        </div>

      </div>
    </div>
  );
}

// Cover Page Layout
function CoverContent() {
  return (
    <div className="w-full h-full p-8 flex flex-col items-center justify-center relative bg-gradient-to-br from-[#ffffff] via-[#fbf7ee] to-[#eedfb9]">
      <PageFrame />
      
      {/* Decorative center logo */}
      <motion.div 
        className="w-16 h-16 text-[#B38728] mb-5 flex items-center justify-center bg-gradient-to-br from-[#FCF6BA] via-[#BF953F] to-[#B38728] p-3.5 rounded-full shadow-lg border border-[#B38728]/40"
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg className="w-9 h-9 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11 2h2v7h4v2h-4v11h-2V11H7V9h4V2z" />
        </svg>
      </motion.div>

      <h2 className="font-serif text-base tracking-[0.25em] uppercase mb-4 text-[#8a6d25] font-bold drop-shadow-sm text-center">
        Invitación
      </h2>
      
      <div className="w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mb-5" />

      <h1 className="font-script text-6xl md:text-7xl mb-4 bg-gradient-to-b from-[#BF953F] via-[#FCF6BA] to-[#8a6d25] text-transparent bg-clip-text drop-shadow-sm py-1.5 text-center font-bold">
        Mi Bautizo
      </h1>
      
      <div className="w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mb-7" />
      
      <h3 className="font-serif text-2xl md:text-3xl text-gray-800 text-center font-bold tracking-wide">
        Dayana Duarte
      </h3>
      <p className="font-serif text-xs text-[#8a6d25] tracking-widest uppercase mt-4">27 de Junio, 2026</p>
    </div>
  );
}

// Page 1 Layout (Message and Candle)
function PageMessage({ isCandleLit }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center relative bg-gradient-to-br from-[#ffffff] to-[#FAF8F5]">
      <PageFrame />
      
      <h3 className="font-serif text-2xl md:text-3xl mb-4 font-bold bg-gradient-to-r from-[#8a6d25] via-[#BF953F] to-[#8a6d25] text-transparent bg-clip-text">
        Celebra Conmigo
      </h3>

      {/* Candle Animation Container */}
      <div className="relative flex justify-center items-center h-36 mt-2 mb-6">
        {/* Divine Spark Falling */}
        <motion.div
          initial={{ opacity: 0, y: -150, scaleY: 0 }}
          animate={{ opacity: [0, 1, 1, 0], y: [-150, 15], scaleY: [1, 3, 1] }}
          transition={{ duration: 1.5, delay: 2, ease: "easeIn", repeat: Infinity, repeatDelay: 3 }}
          className="absolute top-0 w-2 h-16 bg-gradient-to-b from-transparent via-yellow-200 to-yellow-500 rounded-full blur-[2px] z-40"
        />
        <div className="relative flex flex-col items-center">
          {/* Flame */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isCandleLit ? { opacity: [0.85, 1, 0.9], scale: [0.95, 1.12, 1], y: [0, -2, 0] } : { opacity: 0, scale: 0 }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            className="w-5 h-9 absolute -top-9 z-20 origin-bottom"
            style={{
              background: "radial-gradient(ellipse at bottom, #ffffff 15%, #fef08a 45%, #f59e0b 85%)",
              borderRadius: "50% 50% 30% 30% / 70% 70% 30% 30%",
              boxShadow: "0 0 18px 4px rgba(251, 191, 36, 0.55)",
              filter: "blur(0.4px)"
            }}
          />
          {/* Glow backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isCandleLit ? 1 : 0 }}
            transition={{ duration: 1 }}
            className="absolute -top-11 w-16 h-16 bg-yellow-400 rounded-full mix-blend-screen blur-xl opacity-40 z-10"
          />
          <div className="w-0.5 h-3 bg-gray-800 rounded-t-full z-10 -mb-1 shadow-sm" />
          {/* Candle pillar */}
          <div className="w-10 h-28 bg-gradient-to-r from-gray-50 via-white to-gray-200 rounded-b-xl rounded-t-sm shadow-[0_4px_12px_rgba(0,0,0,0.1)] relative flex flex-col items-center justify-center border border-gray-100/50">
            <div className="absolute top-0 w-full h-1.5 bg-gradient-to-b from-gray-100 to-gray-300 rounded-[50%]" />
            <div className="absolute top-1/2 -translate-y-1/2">
               <svg className="w-5 h-5 text-yellow-500/80 drop-shadow-sm" fill="currentColor" viewBox="0 0 24 24"><path d="M11 2h2v7h4v2h-4v11h-2V11H7V9h4V2z" /></svg>
            </div>
            <div className="w-full h-2.5 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 mt-auto mb-3 shadow-sm opacity-90" />
          </div>
        </div>
      </div>
      
      <p className="font-serif italic text-gray-600 px-6 mt-4 text-sm leading-relaxed max-w-xs">
        "Señor, hoy me presentas ante la pila bautismal para recibir la luz de tu amor. Guía mis pequeños pasos e ilumina siempre mi camino."
      </p>
    </div>
  );
}

// Page 2 Layout (Church & Baptism Font)
function PageChurch() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center relative bg-gradient-to-br from-[#ffffff] to-[#FAF8F5]">
      <PageFrame />
      
      <h3 className="font-serif text-2xl md:text-3xl mb-3 font-bold bg-gradient-to-r from-[#8a6d25] via-[#BF953F] to-[#8a6d25] text-transparent bg-clip-text">
        Ceremonia
      </h3>
      
      {/* Dynamic Animated Baptismal Font */}
      <BaptismalFont />

      <div className="space-y-3 text-gray-800 font-medium w-full relative z-10">
        <p className="text-xl font-serif text-gray-900 border-b border-[#d4af37]/35 pb-1 inline-block font-semibold">
          Iglesia del Cerrito
        </p>
        <p className="text-xs text-gray-600 font-serif italic">Parroquia Nuestra Señora de Guadalupe</p>
        
        <div className="flex items-center justify-center gap-2 text-[#8a6d25] font-bold mt-2 bg-[#fdfdfb] px-5 py-2 rounded-full border border-[#d4af37]/30 mx-auto w-fit shadow-md">
           <Clock className="w-4 h-4 text-[#eab308]" />
           <p className="text-base text-gray-800">12:00 PM</p>
        </div>
      </div>
    </div>
  );
}

// Page 3 Layout (Reception details)
function PageReception({ whatsappLink }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center relative bg-gradient-to-br from-[#ffffff] to-[#FAF8F5]">
      <PageFrame />
      
      <h3 className="font-serif text-2xl md:text-3xl mb-4 font-bold bg-gradient-to-r from-[#8a6d25] via-[#BF953F] to-[#8a6d25] text-transparent bg-clip-text">
        Recepción
      </h3>

      {/* Decorative details grid cards */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-sm mb-4">
        {/* Date card */}
        <div className="bg-[#fdfdfa] border border-[#d4af37]/25 p-3 rounded-2xl flex flex-col items-center shadow-md">
          <div className="bg-gradient-to-br from-yellow-100 to-[#fefaf0] p-2 rounded-full text-[#8a6d25] shadow-sm mb-1.5">
            <Calendar className="w-5 h-5" />
          </div>
          <p className="font-bold text-sm text-gray-800 font-serif">Sábado 27 Jun</p>
          <p className="text-xs text-[#8a6d25] font-bold">03:00 PM</p>
        </div>

        {/* Place Card */}
        <div className="bg-[#fdfdfa] border border-[#d4af37]/25 p-3 rounded-2xl flex flex-col items-center shadow-md">
          <div className="bg-gradient-to-br from-yellow-100 to-[#fefaf0] p-2 rounded-full text-[#8a6d25] shadow-sm mb-1.5">
            <MapPin className="w-5 h-5" />
          </div>
          <p className="font-bold text-sm text-gray-800 font-serif">Salón de Eventos</p>
          <a 
            href="https://maps.google.com/?q=Av+Calzada+de+Guadalupe+502,+El+Cerrito,+Cuautitlan+Centro,+54800" 
            target="_blank" 
            rel="noreferrer"
            className="text-[11px] text-[#8a6d25] hover:underline font-bold"
          >
            Ver Mapa
          </a>
        </div>
      </div>

      <div className="text-center w-full mb-5">
        <p className="font-serif text-gray-700 text-xs leading-relaxed max-w-[240px] mx-auto">
          Av Calzada de Guadalupe 502<br/>El Cerrito, Cuautitlán Centro
        </p>
      </div>

      {/* Confirm RSVP button */}
      <motion.a 
        whileHover={{ scale: 1.04, boxShadow: "0 8px 20px rgba(212,175,55,0.3)" }}
        whileTap={{ scale: 0.96 }}
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-[#4a3410] px-7 py-3 rounded-full font-bold text-base shadow-lg border border-[#B38728]/25 hover:brightness-105 transition-all w-full md:w-auto mt-2"
      >
        <CheckCircle className="w-5 h-5" />
        ¡Confirmar Asistencia!
      </motion.a>
    </div>
  );
}
