import { motion, useScroll, useTransform, AnimatePresence, useSpring } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ChevronRight, Battery, Droplets, Smartphone, Menu, X, ChevronUp } from "lucide-react";

const BASE_URL = "https://www.oppo.com/content/dam/oppo_com/oppo/product-asset-library/reno/reno15-series/en/reno15/white-darkblue-blue/v2/assets";

const IMAGES = {
  HERO_BG: `${BASE_URL}/images-kv-bg-1-c0ae70.jpg.webp`,
  HERO_L: `${BASE_URL}/images-kv-left-phone-1-90-9b17f6.png.webp`,
  HERO_R: `${BASE_URL}/images-kv-right-phone-black-1-90-8f442e.png.webp`,
  KSP1: `${BASE_URL}/images-ksp-1-045269.jpg`,
  KSP2: `${BASE_URL}/images-ksp-2-1-30be2d.jpg.webp`,
  KSP3: `${BASE_URL}/images-ksp-3-1-be02c3.jpg.webp`,
  KSP4: `${BASE_URL}/images-ksp-4-1-2df03d.jpg.webp`,
  DESIGN_P: `${BASE_URL}/images-design-phone-1-85-3955b2.png.webp`,
  C_WHITE: `${BASE_URL}/images-color-s3-white-pc-1-1e3a27.png.webp`,
  C_BLUE: `${BASE_URL}/images-color-s3-blue-pc-1-95-fc06d5.png.webp`,
  C_DARK: `${BASE_URL}/images-color-s3-dark-blue-pc-1-95-4479e3.png.webp`,
  BATTERY: `${BASE_URL}/images-translat-battery-1-66ebe1.png.webp`,
  WATER_BG: `${BASE_URL}/images-material-ip-bg-1-90-5fbca2.jpg.webp`,
  WATER_P: `${BASE_URL}/images-material-water-1-5e2673.png.webp`,
  DISPLAY_BG: `${BASE_URL}/images-material-hz-bg-1-9bd1cf.jpg.webp`,
  DISPLAY_P: `${BASE_URL}/images-material-hz-phone-1-90-2d6ec8.png.webp`,
  BEZEL_BG: `${BASE_URL}/images-material-bg-2-1-638559.jpg.webp`,
  BEZEL_PHONE: `${BASE_URL}/images-material-screen-1-90-1f056f.png.webp`,
};

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-0 w-full z-50 p-4">
      <nav className="max-w-7xl mx-auto bg-black/50 backdrop-blur-xl border border-white/10 text-white rounded-2xl md:rounded-full overflow-hidden transition-all duration-300">
        <div className="px-6 h-16 flex items-center justify-between">
          <div className="text-2xl font-display font-bold tracking-widest uppercase text-white cursor-pointer" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }}>OPPO</div>
          <div className="hidden md:flex gap-8 text-xs font-semibold tracking-widest uppercase text-gray-400">
            <button onClick={() => { document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' }) }} className="hover:text-white transition-colors">Overview</button>
            <button onClick={() => { document.getElementById('design')?.scrollIntoView({ behavior: 'smooth' }) }} className="hover:text-white transition-colors">Design</button>
            <button onClick={() => { document.getElementById('colors')?.scrollIntoView({ behavior: 'smooth' }) }} className="hover:text-white transition-colors">Colors</button>
            <button onClick={() => { document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }) }} className="hover:text-white transition-colors">Features</button>
          </div>
          <div className="hidden md:flex gap-4 items-center">
            <a href="mailto:support@oppo.com" className="text-xs font-semibold tracking-widest uppercase hover:text-white text-gray-400 transition-colors">Support</a>
          </div>
          <button 
            className="md:hidden text-gray-400 hover:text-white p-2 -mr-2 transition-colors" 
            onClick={(e) => {
              e.preventDefault();
              setIsOpen(!isOpen);
            }}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {isOpen && (
          <div className="md:hidden px-6 pb-6 pt-4 flex flex-col gap-6 text-sm font-semibold tracking-widest uppercase text-gray-400 border-t border-white/10">
            <button onClick={() => { setIsOpen(false); document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' }) }} className="text-left hover:text-white transition-colors">Overview</button>
            <button onClick={() => { setIsOpen(false); document.getElementById('design')?.scrollIntoView({ behavior: 'smooth' }) }} className="text-left hover:text-white transition-colors">Design</button>
            <button onClick={() => { setIsOpen(false); document.getElementById('colors')?.scrollIntoView({ behavior: 'smooth' }) }} className="text-left hover:text-white transition-colors">Colors</button>
            <button onClick={() => { setIsOpen(false); document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }) }} className="text-left hover:text-white transition-colors">Features</button>
            <a href="mailto:support@oppo.com" className="text-left hover:text-white transition-colors text-white">Support</a>
          </div>
        )}
      </nav>
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const yPhones = useTransform(smoothProgress, [0, 1], [0, 400]);
  const opacity = useTransform(smoothProgress, [0, 0.8], [1, 0]);
  const yText = useTransform(smoothProgress, [0, 1], [0, 200]);
  const scaleImage = useTransform(smoothProgress, [0, 1], [1, 1.2]);
  
  const title = "Reno15";

  return (
    <div id="overview" ref={ref} className="relative h-[120vh] md:h-[200vh] w-full">
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-black flex items-start justify-center pt-24 sm:pt-32 md:pt-40 border-b border-white/10">
        <motion.img style={{ scale: scaleImage }} src={IMAGES.HERO_BG} className="absolute inset-0 w-full h-full object-cover opacity-30 will-change-transform" alt="Background" />
        
        <div className="z-10 text-center flex flex-col items-center w-full px-4 sm:px-6">
          <motion.div style={{ y: yText }} className="mb-2 z-20 mt-4 md:mt-0 will-change-transform flex flex-col items-center">
            <h1 className="text-6xl sm:text-7xl md:text-[10rem] font-display font-medium tracking-tighter text-white mb-2 sm:mb-4 drop-shadow-2xl flex items-center overflow-hidden">
              {title.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-light text-gray-400 ml-4 text-4xl sm:text-5xl md:text-[6rem]"
              >
                5G
              </motion.span>
            </h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
              className="text-sm sm:text-lg md:text-xl font-light tracking-wide text-gray-300 uppercase drop-shadow-xl max-w-[280px] sm:max-w-none mx-auto leading-relaxed text-center"
            >
              50MP Ultra Wide Selfie Camera <br className="md:hidden" />
              <span className="hidden md:inline"> • </span> 
              <span className="md:hidden"><br /></span>
              3.5x Telephoto Vibe Portrait
            </motion.p>
          </motion.div>

          <motion.div style={{ y: yPhones, opacity }} className="relative w-full max-w-4xl h-[350px] sm:h-[450px] md:h-[600px] mt-10 sm:mt-20 md:-mt-4 will-change-[transform,opacity]">
            <motion.img 
              initial={{ opacity: 0, x: -30, y: 100, rotate: -5 }} animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              src={IMAGES.HERO_L} className="absolute left-0 bottom-0 w-[55%] md:w-1/2 object-contain drop-shadow-[0_20px_50px_rgba(255,255,255,0.1)] will-change-transform" alt="Reno15 Left" 
            />
            <motion.img 
              initial={{ opacity: 0, x: 30, y: 100, rotate: 5 }} animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              src={IMAGES.HERO_R} className="absolute right-0 top-0 w-[55%] md:w-1/2 object-contain drop-shadow-[0_20px_50px_rgba(255,255,255,0.1)] will-change-transform" alt="Reno15 Right" 
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function KSP() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const y1 = useTransform(smoothProgress, [0, 1], [50, -50]);
  const y2 = useTransform(smoothProgress, [0, 1], [100, -100]);
  const scaleCards = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  const cards = [
    { title: "Aurora Vitality Aesthetic Design", img: IMAGES.KSP1 },
    { title: "Your Go-To Portrait Bestie", img: IMAGES.KSP2 },
    { title: "ColorOS 16: Smart & Smooth", img: IMAGES.KSP3 },
    { title: "Smooth High-FPS Gaming", img: IMAGES.KSP4 },
  ];

  return (
    <div ref={ref} className="bg-[#050505] py-20 md:py-48 px-4 md:px-12 relative z-20 border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8">
        {cards.map((card, i) => (
          <motion.div 
            key={i}
            style={{ y: i % 2 === 0 ? y1 : y2, scale: scaleCards }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            whileHover={{ scale: 1.02, zIndex: 10 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            onClick={() => document.getElementById('design')?.scrollIntoView({ behavior: 'smooth'})}
            className="group relative h-[350px] md:h-[450px] rounded-[2rem] overflow-hidden cursor-pointer outline outline-1 outline-white/10 hover:shadow-[0_20px_50px_rgba(255,255,255,0.05)] hover:outline-white/30 transition-shadow duration-500"
          >
            <img src={card.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80" alt={card.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
            <div className="absolute bottom-0 left-0 p-10 w-full flex justify-between items-end">
              <h3 className="text-white text-3xl font-display font-medium max-w-[250px] leading-tight tracking-tight">{card.title}</h3>
              <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white transition-colors backdrop-blur-md">
                <ChevronRight className="w-5 h-5 text-white group-hover:text-black" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Design() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const yPhone = useTransform(smoothProgress, [0, 1], [150, -150]);
  const yText1 = useTransform(smoothProgress, [0, 1], [50, -50]);
  const yText2 = useTransform(smoothProgress, [0, 1], [100, -100]);
  const rotatePhone = useTransform(smoothProgress, [0, 1], [-5, 5]);

  return (
    <div id="design" ref={ref} className="py-20 md:py-40 px-4 sm:px-6 bg-[#050505] overflow-hidden relative z-20 border-b border-white/10 shrink-0">
      <div className="max-w-7xl mx-auto text-center mb-16 md:mb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-gradient text-4xl sm:text-6xl md:text-8xl font-display font-bold mb-6 sm:mb-8 tracking-tighter">AURORA VITALITY<br />AESTHETIC DESIGN</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-xl font-light leading-relaxed px-4">
            Born of light that dances at the world's edge, this design captures the spirit of brave beginnings — where vitality meets vision.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-center justify-between mt-12 md:mt-20">
        <div className="w-full md:w-1/2 z-10 relative space-y-24 md:space-y-24 px-4 sm:px-6 md:px-0">
          <motion.div style={{ y: yText1 }} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="will-change-transform">
            <h3 className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-blue-400 font-bold mb-3 sm:mb-4">Dancing Aurora Design</h3>
            <p className="text-4xl sm:text-5xl font-display font-bold mb-4 sm:mb-6 tracking-tighter text-white">One Twist.<br/>Vibrant Life.</p>
            <p className="text-gray-400 leading-relaxed max-w-sm text-base sm:text-lg font-light">With every subtle turn, light comes alive, a surface alive with rhythm and renewal.</p>
          </motion.div>
          <motion.div style={{ y: yText2 }} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="will-change-transform">
            <h3 className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-blue-400 font-bold mb-3 sm:mb-4">Dynamic Stellar Ring</h3>
            <p className="text-4xl sm:text-5xl font-display font-bold mb-4 sm:mb-6 tracking-tighter text-white">Where Every Shot<br/>Finds Its Spark</p>
            <p className="text-gray-400 leading-relaxed max-w-sm text-base sm:text-lg font-light">A square halo of starlight frames the camera module, shimmering as light moves across its surface.</p>
          </motion.div>
        </div>
        <div className="w-full md:w-1/2 relative h-[450px] md:h-[800px] flex justify-center mt-20 md:mt-0">
          <motion.img 
            style={{ y: yPhone, rotate: rotatePhone }}
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            src={IMAGES.DESIGN_P} className="h-full object-contain z-10 drop-shadow-[0_0_60px_rgba(255,255,255,0.05)] will-change-transform" alt="Design Phone" 
          />
        </div>
      </div>
    </div>
  );
}

function Bezels() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const yPhone = useTransform(smoothProgress, [0, 1], [200, -200]);
  const scalePhone = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1, 1.1]);
  const textY = useTransform(smoothProgress, [0, 1], [120, -120]);
  const circleRotate = useTransform(smoothProgress, [0, 1], [0, 270]);

  return (
    <div ref={ref} className="py-24 md:py-48 px-4 sm:px-6 bg-[#f4f7fc] overflow-hidden relative z-20 border-t border-white/5">
      {/* Decorative background blur objects */}
      <div className="absolute top-0 right-0 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-blue-100/40 rounded-full blur-[100px] md:blur-[120px] mix-blend-multiply opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-[-20%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-slate-200/50 rounded-full blur-[80px] md:blur-[100px] mix-blend-multiply opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
        
        {/* Text Area */}
        <div className="md:col-span-5 md:col-start-8 order-1 md:order-2 px-4 sm:px-0 flex flex-col items-center md:items-start text-center md:text-left">
          <motion.div style={{ y: textY }} className="will-change-transform z-10 w-full">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut" }}>
              <h3 className="text-[10px] sm:text-xs font-semibold tracking-[0.3em] text-[#3b4c6b] mb-6 sm:mb-8 uppercase flex items-center justify-center md:justify-start">
                <span className="hidden md:inline-block w-8 h-[1px] bg-[#3b4c6b] mr-4 align-middle" />
                Ultra-thin Screen Bezels
              </h3>
            </motion.div>
            
            <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }} className="text-4xl sm:text-6xl md:text-[5rem] lg:text-[6rem] font-display font-medium mb-6 sm:mb-10 tracking-tighter text-[#1e293b] leading-[0.95]">
              Vision<br/><span className="text-[#6b96c7] font-light italic md:ml-8 lg:ml-12">Without</span><br/>Boundaries
            </motion.h2>
            
            <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }} className="text-[#475569] text-base sm:text-lg lg:text-xl font-light leading-relaxed max-w-sm sm:max-w-md mx-auto md:mx-0">
              When boundaries dissolve, beauty expands. The ultra-thin bezels flow in perfect balance, creating a screen that feels endless; a window where light, colour, and imagination move as one.
            </motion.p>
          </motion.div>
        </div>

        {/* Image Area */}
        <div className="md:col-span-7 md:col-start-1 relative h-[350px] sm:h-[500px] md:h-[800px] flex justify-center md:justify-end order-2 md:order-1 mt-8 sm:mt-12 md:mt-0 lg:-ml-20">
          <motion.div style={{ y: yPhone, scale: scalePhone }} className="relative w-full h-full flex items-center justify-center md:justify-start will-change-transform">
            <img src={IMAGES.BEZEL_PHONE} className="w-[80%] sm:w-[90%] md:w-[100%] lg:w-[120%] max-w-none object-contain drop-shadow-[0_40px_80px_rgba(30,41,59,0.15)] md:translate-x-[-10%]" alt="Bezel Phone" />
            
            <motion.svg style={{ rotate: circleRotate }} className="absolute -left-10 sm:-left-20 top-1/4 w-[250px] sm:w-[350px] md:w-[500px] h-[250px] sm:h-[350px] md:h-[500px] opacity-10 md:opacity-20 origin-center pointer-events-none mix-blend-multiply" viewBox="0 0 500 500">
               <path id="circle-path" d="M 50 250 A 200 200 0 0 1 450 250 A 200 200 0 0 1 50 250" fill="transparent" />
               <text width="500">
                 <textPath href="#circle-path" startOffset="0%" textAnchor="start" className="text-xl sm:text-2xl font-bold fill-[#1e293b] tracking-[0.3em] sm:tracking-[0.4em] uppercase">
                   • OPPO RENO15 5G • ENDLESS IMMERSION • OPPO RENO15 5G • ENDLESS IMMERSION 
                 </textPath>
               </text>
            </motion.svg>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

function Colors() {
  const [activeColor, setActiveColor] = useState(0);
  const colors = [
    { name: "Aurora White", img: IMAGES.C_WHITE, color: "#f8f9fa", desc: "Soft light awakens across a quiet sky. A luminous calm holding promise and possibility." },
    { name: "Aurora Blue", img: IMAGES.C_BLUE, color: "#8ab4f8", desc: "A living fragment of the northern lights, shimmering with vitality and wonder." },
    { name: "Twilight Blue", img: IMAGES.C_DARK, color: "#202124", desc: "A deep, contemplative shade where night meets the last whisper of blue." },
  ];

  return (
    <div id="colors" className="py-20 md:py-48 overflow-hidden flex flex-col items-center transition-colors duration-700 relative z-20 border-b border-white/10" style={{ backgroundColor: activeColor === 0 ? '#111' : activeColor === 1 ? '#0a101d' : '#000' }}>
      <div className="text-center mb-16 md:mb-20 px-4 sm:px-6 z-20">
        <h2 className={`text-4xl sm:text-6xl md:text-8xl font-display font-bold mb-4 sm:mb-6 tracking-tighter text-white`}>{colors[activeColor].name}</h2>
        <p className={`max-w-2xl mx-auto text-base sm:text-xl font-light leading-relaxed text-gray-400 px-2`}>{colors[activeColor].desc}</p>
      </div>

      <div className="relative w-full max-w-[100vw] md:max-w-3xl h-[450px] sm:h-[600px] md:h-[800px] flex justify-center items-center mb-16 z-10 pointer-events-none">
        {colors.map((c, i) => (
          <motion.img
            key={i}
            src={c.img}
            initial={false}
            animate={{ 
              opacity: activeColor === i ? 1 : 0,
              scale: activeColor === i ? 1 : 0.9,
              rotateY: activeColor === i ? 0 : (i < activeColor ? -15 : 15)
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-[110%] sm:h-[120%] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)] pointer-events-auto will-change-transform"
            alt={c.name}
          />
        ))}
      </div>

      <div className="flex flex-wrap sm:flex-nowrap justify-center gap-3 sm:gap-6 z-20 w-full px-4 shrink-0">
        {colors.map((c, i) => (
          <button
            key={i}
            onClick={() => setActiveColor(i)}
            className={`flex items-center gap-2 sm:gap-4 px-4 sm:px-8 py-3 sm:py-4 rounded-full border bg-white/5 backdrop-blur-xl transition-all duration-300 w-full sm:w-auto shrink-0 touch-manipulation
              ${activeColor === i ? 'border-white shadow-[0_0_20px_rgba(255,255,255,0.1)] sm:scale-105' : 'border-white/10 hover:border-white/30'}
            `}
          >
            <div className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 rounded-full shadow-inner border border-white/20" style={{ backgroundColor: c.color }} />
            <span className={`text-[10px] sm:text-sm tracking-wider uppercase font-semibold text-white whitespace-nowrap`}>{c.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Features() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  
  const bgY1 = useTransform(smoothProgress, [0, 1], ["-30%", "30%"]);
  const pY1 = useTransform(smoothProgress, [0, 1], ["30%", "-15%"]);
  
  const bgY2 = useTransform(smoothProgress, [0, 1], ["-25%", "25%"]);
  const pY2 = useTransform(smoothProgress, [0, 1], ["25%", "-10%"]);

  return (
    <div id="features" ref={ref} className="py-20 md:py-40 px-4 sm:px-6 bg-[#050505] relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden h-[450px] sm:h-[600px] md:h-[700px] text-white">
          <motion.img style={{ y: bgY1 }} src={IMAGES.WATER_BG} className="absolute inset-0 w-full h-[140%] -top-[20%] object-cover opacity-40 mix-blend-screen will-change-transform" />
          <div className="absolute top-8 sm:top-16 left-6 sm:left-12 z-20 pr-6 sm:pr-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <Droplets className="w-10 h-10 sm:w-12 sm:h-12 text-blue-400 mb-6 sm:mb-8 bg-blue-500/10 p-2.5 sm:p-3 rounded-2xl backdrop-blur-xl border border-blue-500/20" />
            </motion.div>
            <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl sm:text-5xl font-display font-bold mb-4 sm:mb-6 tracking-tighter">IP69 Water &<br/>Dust Resistance</motion.h3>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="text-gray-400 max-w-[250px] sm:max-w-sm text-base sm:text-lg font-light leading-relaxed">Engineered for the extraordinary. It thrives where others falter in rain or underwater.</motion.p>
          </div>
          <motion.img style={{ y: pY1 }} src={IMAGES.WATER_P} className="absolute inset-x-0 -bottom-6 sm:-bottom-10 max-h-[75%] sm:max-h-[85%] mx-auto object-contain z-10 will-change-transform" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="relative bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden h-[450px] sm:h-[600px] md:h-[700px] text-white">
          <motion.img style={{ y: bgY2 }} src={IMAGES.DISPLAY_BG} className="absolute inset-0 w-full h-[140%] -top-[20%] object-cover opacity-20 mix-blend-screen will-change-transform" />
          <div className="absolute top-8 sm:top-16 w-full text-center z-20 px-6 sm:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <Smartphone className="w-10 h-10 sm:w-12 sm:h-12 text-blue-400 mb-6 sm:mb-8 bg-blue-500/10 p-2.5 sm:p-3 rounded-2xl mx-auto backdrop-blur-xl border border-blue-500/20" />
            </motion.div>
            <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl sm:text-5xl font-display font-bold mb-4 sm:mb-6 tracking-tighter">120Hz Smart<br/>Adaptive Screen</motion.h3>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="text-gray-400 max-w-[280px] sm:max-w-sm mx-auto text-base sm:text-lg font-light leading-relaxed">Pure Motion. Perfect Clarity with 1.07 Billion Colors and HDR10+.</motion.p>
          </div>
          <motion.img style={{ y: pY2 }} src={IMAGES.DISPLAY_P} className="absolute inset-x-0 -bottom-10 sm:-bottom-20 max-h-[70%] sm:max-h-[80%] mx-auto object-contain z-10 drop-shadow-2xl will-change-transform" />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto mt-6 md:mt-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[400px] md:min-h-[600px]">
          <div className="p-8 sm:p-12 md:p-24 flex flex-col justify-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <Battery className="w-10 h-10 sm:w-12 sm:h-12 text-blue-400 mb-6 sm:mb-10 bg-blue-500/10 p-2.5 sm:p-3 rounded-2xl backdrop-blur-xl border border-blue-500/20" />
            </motion.div>
            <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-4 sm:mb-8 tracking-tighter text-white">6500mAh Large Battery <br className="hidden sm:block"/>+ 80W SUPERVOOC™</motion.h3>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="text-gray-400 text-base sm:text-lg font-light leading-relaxed mb-8 sm:mb-16">All-Day Play. Instant Power. Rockets you from 1% to 100% in just 50 minutes. No pauses, no power downs.</motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="flex gap-6 sm:gap-10 divide-x divide-white/10">
              <div>
                <p className="text-5xl font-display font-bold text-white mb-2">2.42 Days</p>
                <p className="text-gray-500 font-medium tracking-wide uppercase text-sm">DoU Battery Life</p>
              </div>
              <div className="pl-10">
                <p className="text-5xl font-display font-bold text-white mb-2">50 Mins</p>
                <p className="text-gray-500 font-medium tracking-wide uppercase text-sm">1% to 100% Charge</p>
              </div>
            </motion.div>
          </div>
          <div className="relative h-[300px] sm:h-[400px] md:h-auto border-t md:border-t-0 md:border-l border-white/10 overflow-hidden">
             <motion.img style={{ y: bgY1, scale: 1.1 }} src={IMAGES.BATTERY} className="absolute inset-0 w-full h-full object-contain p-8 sm:p-12 drop-shadow-[0_0_50px_rgba(255,255,255,0.05)] will-change-transform" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#020202] text-gray-500 py-16 md:py-24 px-4 sm:px-6 text-sm relative z-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 md:gap-10">
        <div className="text-center md:text-left space-y-3 md:space-y-4">
          <p className="text-base sm:text-lg text-gray-400 font-light tracking-wide">© 2026 OPPO. All rights reserved.</p>
          <p className="text-sm sm:text-base text-blue-400 font-bold tracking-widest uppercase">Created by Mohamed Ayman</p>
        </div>
        <div className="flex flex-wrap md:flex-nowrap justify-center gap-4 sm:gap-6 md:gap-10 text-[10px] sm:text-xs font-semibold tracking-widest uppercase mt-4 md:mt-0 px-4">
          <button onClick={() => alert('Privacy Policy coming soon')} className="hover:text-white transition-colors cursor-pointer">Privacy</button>
          <button onClick={() => alert('Terms of Use coming soon')} className="hover:text-white transition-colors cursor-pointer">Terms of Use</button>
          <button onClick={() => alert('Legal Info coming soon')} className="hover:text-white transition-colors cursor-pointer">Legal & Compliance</button>
        </div>
      </div>
    </footer>
  );
}

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-full transition-colors cursor-pointer shadow-lg"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-6 h-6 md:w-8 md:h-8" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500/30 overflow-x-hidden">
      <Navbar />
      <Hero />
      <KSP />
      <Design />
      <Bezels />
      <Colors />
      <Features />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
