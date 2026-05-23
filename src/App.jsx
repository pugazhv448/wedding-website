import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Calendar, Clock } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Scene3D from './components/Scene3D';
import './index.css';

// SVG Flower Component
const FallingFlowers = () => {
  const flowers = Array.from({ length: 15 });
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {flowers.map((_, i) => {
        const size = Math.random() * 20 + 15;
        return (
          <motion.div
            key={i}
            className="absolute opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-50px`,
            }}
            animate={{
              y: ['0vh', '110vh'],
              x: [(Math.random() - 0.5) * 50, (Math.random() - 0.5) * 150],
              rotate: [0, Math.random() * 360 + 360]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 15
            }}
          >
            <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <path fill="#e6e6fa" d="M50,15 C45,5 30,5 25,15 C20,25 25,40 50,50 C75,40 80,25 75,15 C70,5 55,5 50,15 Z" transform="rotate(0 50 50)" />
              <path fill="#d8bfd8" d="M50,15 C45,5 30,5 25,15 C20,25 25,40 50,50 C75,40 80,25 75,15 C70,5 55,5 50,15 Z" transform="rotate(72 50 50)" />
              <path fill="#e6e6fa" d="M50,15 C45,5 30,5 25,15 C20,25 25,40 50,50 C75,40 80,25 75,15 C70,5 55,5 50,15 Z" transform="rotate(144 50 50)" />
              <path fill="#dda0dd" d="M50,15 C45,5 30,5 25,15 C20,25 25,40 50,50 C75,40 80,25 75,15 C70,5 55,5 50,15 Z" transform="rotate(216 50 50)" />
              <path fill="#e6e6fa" d="M50,15 C45,5 30,5 25,15 C20,25 25,40 50,50 C75,40 80,25 75,15 C70,5 55,5 50,15 Z" transform="rotate(288 50 50)" />
              <circle cx="50" cy="50" r="8" fill="#FFD700" />
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
};

// Countdown Timer Component
const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date("2026-06-07T07:30:00+05:30").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.8 },
    visible: { y: 0, opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="flex justify-center gap-3 md:gap-8 my-10 relative z-20"
    >
      <AnimatePresence>
        {Object.entries(timeLeft).map(([unit, value]) => (
          <motion.div 
            key={unit} 
            variants={itemVariants}
            whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px rgba(212,175,55,0.5)" }}
            className="countdown-box rounded-xl flex flex-col items-center justify-center transition-shadow duration-300 backdrop-blur-md relative overflow-hidden group"
          >
            <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-gold/30"></div>
            <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-gold/30"></div>
            <motion.span 
              key={value}
              initial={{ rotateX: -90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-6xl font-script text-gold mb-1 relative z-10"
            >
              {value}
            </motion.span>
            <span className="text-xs md:text-sm uppercase tracking-[0.2em] text-cream/70 font-semibold relative z-10">{unit}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

// Scroll Down Indicator
const ScrollIndicator = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 2, duration: 1 }}
    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-30"
  >
    <span className="font-body text-gold/80 uppercase tracking-widest text-[10px] letter-spacing-[0.3em]">Scroll</span>
    <motion.div 
      animate={{ y: [0, 15, 0] }} 
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="w-[1px] h-16 bg-gradient-to-b from-gold/80 to-transparent"
    />
  </motion.div>
);

const DecorativeDivider = () => (
  <div className="flex justify-center items-center my-8 opacity-70">
    <div className="h-[1px] w-16 md:w-32 bg-gradient-to-r from-transparent to-gold/50"></div>
    <motion.div 
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="mx-4 text-gold text-xs drop-shadow-[0_0_5px_rgba(212,175,55,0.8)]"
    >
      ✦
    </motion.div>
    <div className="h-[1px] w-16 md:w-32 bg-gradient-to-l from-transparent to-gold/50"></div>
  </div>
);

function App() {
  const { scrollYProgress } = useScroll();
  const yPos = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="relative min-h-screen selection:bg-gold/30 selection:text-purple-900">
      <div className="pattern-overlay z-0"></div>
      
      {/* Falling SVG Flowers */}
      <FallingFlowers />

      {/* 3D Background Scene */}
      <Scene3D />
      
      {/* Decorative Top Arch Background Graphic */}
      <div className="absolute top-0 w-full h-[500px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/10 via-purple-900/0 to-transparent pointer-events-none z-10"></div>

      <main className="container mx-auto px-4 py-12 md:py-20 relative z-20">
        
        {/* HERO SECTION */}
        <section className="flex flex-col items-center text-center pt-10 min-h-screen">
          {/* Ganesha Icon */}
          <motion.div 
            initial={{ opacity: 0, y: -50, rotate: -180 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 2, type: "spring", stiffness: 50 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="mb-8 w-20 h-20 rounded-full border border-gold flex items-center justify-center p-3 shadow-[0_0_30px_rgba(212,175,55,0.3)] bg-black/40 backdrop-blur-md cursor-pointer"
          >
             <span className="text-5xl text-gold drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]" style={{ marginTop: '-4px' }}>ॐ</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
            className="font-script italic text-6xl md:text-8xl lg:text-9xl mb-6 gold-gradient-text"
          >
            Wedding Invitation
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.5 }}
            className="font-body text-xl md:text-2xl text-lavender max-w-2xl italic tracking-[0.1em] mb-16 font-light"
          >
            "Please join us and make our special day even more memorable with your presence"
          </motion.p>

          {/* Cinematic Asset Placeholder (3D Portrait) */}
          <motion.div 
            style={{ y: yPos, opacity }}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, delay: 1 }}
            className="relative w-72 h-72 md:w-[450px] md:h-[450px] rounded-t-full border-2 border-b-0 border-gold/60 shadow-[0_20px_50px_rgba(0,0,0,0.8),_0_0_40px_rgba(212,175,55,0.2)] overflow-hidden mb-20 group"
          >
            <div className="absolute inset-0 border-4 border-gold/20 rounded-t-full z-20 m-2 pointer-events-none"></div>
            <img 
              src="/couple.jpg" 
              alt="The Couple" 
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[2s] ease-out"
            />
            {/* Cinematic dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900 via-transparent to-transparent z-10 opacity-80 pointer-events-none"></div>
          </motion.div>

          {/* Couple Details */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="space-y-8 text-center max-w-4xl relative z-20 bg-black/10 p-10 rounded-3xl backdrop-blur-sm border border-gold/10"
          >
            <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
              <h2 className="font-script text-5xl md:text-7xl gold-gradient-text">G. Prabu, B.TECH</h2>
              <p className="font-body text-lg md:text-xl text-cream/70 mt-3 tracking-widest uppercase text-sm">
                Son of Mr. P. GomathiNayagam & Mrs. G. Muthulakshmi
              </p>
            </motion.div>
            
            <div className="flex justify-center items-center gap-6 py-4">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "8rem" }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-[1px] bg-gradient-to-r from-transparent to-gold/50"
              />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="font-script text-5xl md:text-6xl text-gold drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]"
              >
                &
              </motion.div>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "8rem" }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-[1px] bg-gradient-to-l from-transparent to-gold/50"
              />
            </div>
            
            <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
              <h2 className="font-script text-5xl md:text-7xl gold-gradient-text">S.P. Kaaviya, B.TECH</h2>
              <p className="font-body text-lg md:text-xl text-cream/70 mt-3 tracking-widest uppercase text-sm">
                Daughter of Mr. S.Peranandam & Mrs. S.Vijaya
              </p>
            </motion.div>
          </motion.div>
          
          <ScrollIndicator />
        </section>

        {/* COUNTDOWN SECTION */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mt-32 mb-20 relative z-20"
        >
          <div className="text-center mb-8 flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-gold/50"></div>
            <span className="font-body uppercase tracking-[0.3em] text-gold text-sm drop-shadow-md">The Journey Begins</span>
            <div className="h-[1px] w-12 bg-gold/50"></div>
          </div>
          <Countdown />
        </motion.section>

        {/* EVENT DETAILS & SCHEDULE SECTION */}
        <section className="my-40 relative z-20">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-script text-6xl md:text-8xl gold-gradient-text mb-4 text-center drop-shadow-2xl"
          >
            Event Schedule
          </motion.h2>
          
          <DecorativeDivider />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mt-16">
            {/* Wedding Card */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(212,175,55,0.25)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
              className="glass-card p-10 md:p-12 rounded-[2rem] relative overflow-hidden group"
            >
              {/* Subtle light effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-gold/0 via-gold/10 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              
              {/* Corner Ornaments */}
              <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-gold/40 rounded-tl-xl pointer-events-none transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
              <div className="absolute top-6 right-6 w-8 h-8 border-t border-r border-gold/40 rounded-tr-xl pointer-events-none transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
              <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-gold/40 rounded-bl-xl pointer-events-none transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
              <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-gold/40 rounded-br-xl pointer-events-none transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
              
              <div className="inline-block border border-gold/50 text-gold font-body tracking-[0.2em] px-6 py-2 rounded-full text-xs mb-8 uppercase bg-black/40 shadow-inner relative z-10">
                The Wedding
              </div>
              
              <div className="space-y-6 font-body text-xl text-cream/90">
                <div className="flex items-center gap-4">
                  <motion.div whileHover={{ rotate: 15 }} className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 text-gold shadow-lg">
                    <Calendar size={22} />
                  </motion.div>
                  <p className="tracking-wide">Sunday, 7th June 2026</p>
                </div>
                <div className="flex items-center gap-4">
                  <motion.div whileHover={{ rotate: -15 }} className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 text-gold shadow-lg">
                    <Clock size={22} />
                  </motion.div>
                  <p className="tracking-wide">7.30 AM - 9.00 AM</p>
                </div>
                <div className="flex items-start gap-4">
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 text-gold shrink-0 mt-1 shadow-lg"
                  >
                    <MapPin size={22} />
                  </motion.div>
                  <p className="leading-relaxed tracking-wide">Arun Mahal,<br/>Papanasam, Thirunelveli.</p>
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-gold/20">
                  <motion.div whileHover={{ rotate: 15 }} className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 text-gold shadow-lg">
                    <span className="text-xl drop-shadow-[0_0_5px_rgba(212,175,55,0.8)]">✨</span>
                  </motion.div>
                  <p className="tracking-wide text-gold/90">Attire: Traditional Festive Wear</p>
                </div>
              </div>
              
              <motion.a 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://www.google.com/maps/search/?api=1&query=Arun+Mahal,+Papanasam,+Thirunelveli"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-block w-full text-center py-4 border border-gold/50 text-gold font-bold tracking-[0.1em] uppercase text-sm rounded-2xl hover:bg-gold hover:text-purple-900 transition-colors duration-300 relative overflow-hidden"
              >
                <span className="relative z-10">Get Directions</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              </motion.a>
            </motion.div>

            {/* Reception Card */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(212,175,55,0.25)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
              className="glass-card p-10 md:p-12 rounded-[2rem] relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-gold/0 via-gold/10 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              
              {/* Corner Ornaments */}
              <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-gold/40 rounded-tl-xl pointer-events-none transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
              <div className="absolute top-6 right-6 w-8 h-8 border-t border-r border-gold/40 rounded-tr-xl pointer-events-none transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
              <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-gold/40 rounded-bl-xl pointer-events-none transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
              <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-gold/40 rounded-br-xl pointer-events-none transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>

              <div className="inline-block border border-gold/50 text-gold font-body tracking-[0.2em] px-6 py-2 rounded-full text-xs mb-8 uppercase bg-black/40 shadow-inner relative z-10">
                The Reception
              </div>
              
              <div className="space-y-6 font-body text-xl text-cream/90">
                <div className="flex items-center gap-4">
                  <motion.div whileHover={{ rotate: 15 }} className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 text-gold shadow-lg">
                    <Calendar size={22} />
                  </motion.div>
                  <p className="tracking-wide">Friday, 12th June 2026</p>
                </div>
                <div className="flex items-center gap-4">
                  <motion.div whileHover={{ rotate: -15 }} className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 text-gold shadow-lg">
                    <Clock size={22} />
                  </motion.div>
                  <p className="tracking-wide">06.00 PM Onwards</p>
                </div>
                <div className="flex items-start gap-4">
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 text-gold shrink-0 mt-1 shadow-lg"
                  >
                    <MapPin size={22} />
                  </motion.div>
                  <p className="leading-relaxed tracking-wide">Jaya Wedding Hall,<br/>Uthiramerur, 603406.</p>
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-gold/20">
                  <motion.div whileHover={{ rotate: -15 }} className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 text-gold shadow-lg">
                    <span className="text-xl drop-shadow-[0_0_5px_rgba(212,175,55,0.8)]">🥂</span>
                  </motion.div>
                  <p className="tracking-wide text-gold/90">Attire: Elegant Evening Wear</p>
                </div>
              </div>
              
              <motion.a 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://www.google.com/maps/search/?api=1&query=Jaya+Wedding+Hall,+Uthiramerur,+603406"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-block w-full text-center py-4 border border-gold/50 text-gold font-bold tracking-[0.1em] uppercase text-sm rounded-2xl hover:bg-gold hover:text-purple-900 transition-colors duration-300 relative overflow-hidden"
              >
                <span className="relative z-10">Get Directions</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* BLESSINGS & COMPLIMENTS SECTION */}
        <section className="my-32 relative z-20 max-w-4xl mx-auto text-center">
          <DecorativeDivider />
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <h3 className="font-script text-4xl md:text-6xl gold-gradient-text">With Best Compliments From</h3>
            <p className="font-body text-xl md:text-2xl text-cream/80 tracking-widest leading-loose">
              Near & Dear Relatives, Friends & Well Wishers
            </p>
            <div className="pt-16 pb-8">
              <h2 className="font-script text-6xl md:text-8xl gold-gradient-text italic drop-shadow-lg">We wait for your presence!</h2>
            </div>
          </motion.div>
          <DecorativeDivider />
        </section>

      </main>
      
      {/* Floating Music Button */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gold rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.6)] z-50 text-purple-900 border-2 border-white/30"
      >
        <span className="text-2xl animate-pulse">🎵</span>
      </motion.button>
      
      {/* Footer */}
      <footer className="text-center py-12 font-body text-gold/60 border-t border-gold/10 relative z-20 bg-black/40 backdrop-blur-md">
        <p className="tracking-widest uppercase text-sm">Crafted with ♥ for G. Prabu & S.P. Kaaviya</p>
      </footer>
    </div>
  );
}

export default App;
