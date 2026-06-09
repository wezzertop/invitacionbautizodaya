import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Clock, Music, Music2, CheckCircle, Heart, ChevronRight, ChevronLeft } from 'lucide-react';
import ScrollBook from './ScrollBook';
import DoveWithTrail from './DoveWithTrail';

const petals = Array.from({ length: 25 }).map((_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 10,
  duration: 10 + Math.random() * 15,
  size: 15 + Math.random() * 25,
  rotate: Math.random() * 360,
}));

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCandleLit, setIsCandleLit] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Light the candle exactly when the divine spark hits it
    const timer = setTimeout(() => {
      setIsCandleLit(true);
    }, 5200);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.log("Audio play failed or was blocked", err);
      });
    }
  };

  // Fallback interaction listener to play audio as soon as user interacts
  useEffect(() => {
    if (isPlaying) return;

    const handleInteraction = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(err => console.log("Audio play on interaction prevented", err));
      }
    };
    
    const events = ['click', 'touchstart', 'mousedown', 'keydown', 'pointerdown', 'scroll', 'wheel'];
    events.forEach(event => document.addEventListener(event, handleInteraction));
    
    return () => {
      events.forEach(event => document.removeEventListener(event, handleInteraction));
    };
  }, [isPlaying]);

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const rsvpMessage = "¡Hola! Confirmo mi asistencia al bautizo de Dayana el 27 de Junio. ¡Nos vemos ahí!";
  const whatsappLink = `https://wa.me/?text=${encodeURIComponent(rsvpMessage)}`;

  return (
    <div className={`relative min-h-screen bg-heavenly-50 font-sans text-heavenly-900 ${!isOpened ? 'h-screen overflow-hidden' : ''}`}>
      {/* Background Audio */}
      <audio ref={audioRef} loop>
        <source src="/baptism_music.mp3" type="audio/mpeg" />
      </audio>

      {/* Music Control */}
      {isOpened && (
        <button 
          onClick={toggleMusic}
          className="fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg text-heavenly-600 hover:text-heavenly-800 transition-all hover:scale-110"
        >
          {isPlaying ? <Music className="w-6 h-6 animate-pulse" /> : <Music2 className="w-6 h-6 opacity-50" />}
        </button>
      )}

      {/* Cover Screen (Landing Overlay) */}
      <AnimatePresence>
        {!isOpened && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.8, ease: "easeInOut" } }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/60 backdrop-blur-xl"
          >
            {/* Elegant invitation card */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="relative w-full max-w-md p-8 bg-white/75 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white/60 text-center backdrop-blur-sm"
            >
              {/* Ornate corner gold decorations */}
              <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#d4af37]/60 rounded-tl-sm pointer-events-none" />
              <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#d4af37]/60 rounded-tr-sm pointer-events-none" />
              <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#d4af37]/60 rounded-bl-sm pointer-events-none" />
              <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-[#d4af37]/60 rounded-br-sm pointer-events-none" />

              <motion.div 
                className="w-14 h-14 text-[#B38728] mb-5 mx-auto flex items-center justify-center bg-gradient-to-br from-[#FCF6BA] via-[#BF953F] to-[#B38728] p-3 rounded-full shadow-lg border border-[#B38728]/40"
                animate={{ scale: [1, 1.05, 1], rotate: [0, 3, -3, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg className="w-8 h-8 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11 2h2v7h4v2h-4v11h-2V11H7V9h4V2z" />
                </svg>
              </motion.div>

              <h2 className="font-serif text-xs tracking-[0.25em] uppercase mb-4 text-[#8a6d25] font-bold">
                Te invito a mi
              </h2>
              
              <h1 className="font-script text-6xl md:text-7xl mb-4 bg-gradient-to-b from-[#BF953F] via-[#FCF6BA] to-[#8a6d25] text-transparent bg-clip-text drop-shadow-sm py-1 font-bold">
                Bautizo
              </h1>
              
              <div className="w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mb-6 mx-auto" />
              
              <h3 className="font-serif text-3xl text-gray-800 font-bold tracking-wide mb-8">
                Dayana Duarte
              </h3>

              <motion.button 
                whileHover={{ scale: 1.04, boxShadow: "0 10px 25px rgba(212,175,55,0.4)" }}
                whileTap={{ scale: 0.96 }}
                onClick={handleOpenInvitation}
                className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-[#4a3410] px-6 py-3 md:px-9 md:py-3.5 rounded-full font-bold text-base md:text-lg shadow-xl border border-[#B38728]/30 hover:brightness-105 transition-all cursor-pointer w-full md:w-auto"
              >
                <Music className="w-5 h-5 animate-pulse" />
                Abrir Invitación
              </motion.button>

              <p className="font-serif text-[10px] text-gray-500 italic mt-6 tracking-wide">
                ♫ Se recomienda activar el sonido para una mejor experiencia ♫
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- BACKGROUND LAYERS --- */}
      <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center bg-heavenly-50">
        <motion.div 
          animate={{ 
            scale: [1.05, 1.15, 1.05],
            x: ["0%", "-2%", "0%", "2%", "0%"],
            y: ["0%", "1%", "0%", "-1%", "0%"]
          }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 w-[110%] h-[110%] -left-[5%] -top-[5%] bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/paradise.png')" }}
        />
        <motion.div 
          animate={{ x: ["0%", "-15%", "0%"] }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 w-[200%] h-full bg-cover bg-center mix-blend-screen opacity-70"
          style={{ backgroundImage: "url('/clouds_black.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/70" />
        
        {/* --- JESUS EMERGING FROM THE BACKGROUND WITH GOD RAYS --- */}
        <div className="absolute inset-x-0 top-0 h-[60vh] flex justify-center items-center pointer-events-none z-10">
          {/* Majestic God Rays (Ráfagas de luz divinas) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isOpened ? { opacity: [0, 0.5, 0.3, 0.5], scale: [0.5, 1.2, 1.1, 1.2] } : { opacity: 0, scale: 0.5 }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-20%] md:top-[-30%] w-[200vw] h-[200vw] md:w-[150vw] md:h-[150vw] origin-center mix-blend-screen"
            style={{
              background: "conic-gradient(from 0deg at 50% 50%, rgba(253,224,71,0) 0%, rgba(253,224,71,0.5) 10%, rgba(253,224,71,0) 20%, rgba(253,224,71,0.5) 30%, rgba(253,224,71,0) 40%, rgba(253,224,71,0.5) 50%, rgba(253,224,71,0) 60%, rgba(253,224,71,0.5) 70%, rgba(253,224,71,0) 80%, rgba(253,224,71,0.5) 90%, rgba(253,224,71,0) 100%)",
              maskImage: "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 50%)"
            }}
          />
          <motion.div
            initial={{ rotate: 0 }}
            animate={isOpened ? { rotate: 360, opacity: [0, 0.4, 0.4] } : { opacity: 0 }}
            transition={{ rotate: { duration: 120, repeat: Infinity, ease: "linear" }, opacity: { duration: 10 } }}
            className="absolute top-[-20%] md:top-[-30%] w-[200vw] h-[200vw] md:w-[150vw] md:h-[150vw] origin-center mix-blend-screen"
            style={{
              background: "conic-gradient(from 15deg at 50% 50%, rgba(255,255,255,0) 0%, rgba(255,255,255,0.7) 10%, rgba(255,255,255,0) 20%, rgba(255,255,255,0.7) 30%, rgba(255,255,255,0) 40%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.7) 70%, rgba(255,255,255,0) 80%, rgba(255,255,255,0.7) 90%, rgba(255,255,255,0) 100%)",
              maskImage: "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 50%)"
            }}
          />

          {/* Jesus Body */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, y: 50, filter: "drop-shadow(0 0 0px rgba(253,224,71,0))" }}
            animate={isOpened ? { 
              opacity: [0, 1, 0.85, 1], 
              scale: [0.6, 1.25, 1.2, 1.25],
              y: [50, 0, -5, 0],
              filter: ["drop-shadow(0 0 0px rgba(253,224,71,0))", "drop-shadow(0 0 45px rgba(253,224,71,0.9))", "drop-shadow(0 0 20px rgba(253,224,71,0.5))", "drop-shadow(0 0 45px rgba(253,224,71,0.9))"]
            } : { opacity: 0, scale: 0.6, y: 50, filter: "drop-shadow(0 0 0px rgba(253,224,71,0))" }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="w-full max-w-4xl h-[120%] bg-contain bg-center bg-no-repeat contrast-125 brightness-110 relative z-10"
            style={{ 
              backgroundImage: "url('/jesus_sun.png')",
              WebkitMaskImage: "radial-gradient(circle at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 70%)",
              maskImage: "radial-gradient(circle at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 70%)"
            }}
          />
        </div>
      </div>

      {/* --- FALLING PETALS --- */}
      <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden mix-blend-screen">
        {petals.map((petal) => (
          <motion.img
            key={petal.id}
            src="/petal.png"
            className="absolute contrast-150 brightness-110 opacity-80"
            style={{ width: petal.size, height: petal.size }}
            initial={{ x: `${petal.x}vw`, y: '-10vh', rotate: petal.rotate }}
            animate={{
              y: '110vh',
              x: [`${petal.x}vw`, `${petal.x - 5}vw`, `${petal.x + 5}vw`, `${petal.x}vw`],
              rotate: petal.rotate + 360,
            }}
            transition={{
              y: { duration: petal.duration, repeat: Infinity, ease: 'linear', delay: petal.delay },
              x: { duration: petal.duration / 2, repeat: Infinity, ease: 'easeInOut', delay: petal.delay },
              rotate: { duration: petal.duration, repeat: Infinity, ease: 'linear', delay: petal.delay },
            }}
            alt=""
          />
        ))}
      </div>

      {/* --- FLYING DOVES (Majestic swooping animation) --- */}
      <div className="fixed inset-0 z-20 pointer-events-none overflow-hidden mix-blend-screen">
        <DoveWithTrail startX="-20vw" endX="120vw" startY="30vh" endY="10vh" duration={18} delay={2} flip={true} className="opacity-90 contrast-150 brightness-110 w-24 h-24" />
        <DoveWithTrail startX="120vw" endX="-20vw" startY="70vh" endY="40vh" duration={22} delay={0} flip={false} className="opacity-80 contrast-150 brightness-110 w-16 h-16" />
        <DoveWithTrail startX="-20vw" endX="120vw" startY="80vh" endY="70vh" duration={25} delay={8} flip={true} className="opacity-85 contrast-150 brightness-110 w-20 h-20" />
        <DoveWithTrail startX="120vw" endX="-20vw" startY="20vh" endY="25vh" duration={19} delay={5} flip={false} className="opacity-70 contrast-150 brightness-110 w-12 h-12" />
      </div>

      {/* --- DIVINE LIGHT SPARKS --- */}
      <div className="fixed inset-0 z-20 pointer-events-none overflow-hidden mix-blend-screen">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={`spark-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 4 + 2 + "px",
              height: Math.random() * 4 + 2 + "px",
              left: Math.random() * 100 + "vw",
              top: Math.random() * 100 + "vh",
              boxShadow: "0 0 12px 3px rgba(255, 255, 255, 0.9)"
            }}
            animate={{
              y: [0, -150 - Math.random() * 150],
              x: [0, (Math.random() - 0.5) * 80],
              opacity: [0, 0.9, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 6 + Math.random() * 12,
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* --- HERO SECTION (First screen) --- */}
      <div className="relative z-30 min-h-screen flex flex-col items-center justify-center py-16 px-4">
        
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-center mb-4 mt-8"
        >
          <h2 className="font-serif text-2xl md:text-3xl tracking-widest uppercase mb-4 drop-shadow-sm bg-gradient-to-r from-[#8a6d25] via-[#BF953F] to-[#8a6d25] text-transparent bg-clip-text font-bold">
            Mi Bautizo
          </h2>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
            className="font-script text-5xl md:text-8xl drop-shadow-md mb-2 bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-transparent bg-clip-text py-2 leading-tight"
          >
            Dayana Duarte Borralles
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.5 }}
            className="flex items-center justify-center gap-2 text-[#BF953F] mb-2"
          >
            <Heart className="w-5 h-5 fill-current animate-pulse" />
            <p className="font-serif italic text-lg md:text-xl drop-shadow-sm font-semibold">
              "Que la luz de Dios ilumine siempre mi camino"
            </p>
            <Heart className="w-5 h-5 fill-current animate-pulse" />
          </motion.div>
        </motion.div>

        <div className="w-full h-24 md:h-48 mb-6 relative">
           {/* Spacer to push content down beautifully where Jesus used to be inline */}
        </div>
        
      </div>

      {/* --- DETAILS SCROLL BOOK SECTION --- */}
      <div className="w-full relative z-30 flex flex-col items-center">
         <ScrollBook isCandleLit={isCandleLit} whatsappLink={whatsappLink} />
      </div>
    </div>
  );
}

export default App;
