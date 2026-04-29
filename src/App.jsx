import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import vishal from './assets/vishal.jpeg';
import image_1 from './assets/image1.jpeg';
import image_2 from './assets/image2.jpeg';
import image_3 from './assets/image3.jpeg';
import image_4 from './assets/image4.jpeg';
import image_5 from './assets/image5.jpeg';
import image_6 from './assets/image6.jpeg'; 
import video from './assets/video.mp4';

import { 
  Camera, 
  Video, 
  Film, 
  TrendingUp, 
  Instagram, 
  Youtube, 
  Mail, 
  Moon, 
  Sun, 
  ArrowUpRight, 
  Menu, 
  X,
  Play,
  Zap, 
  Share2,
  ChevronRight,
  Twitter,
  Linkedin,
  ExternalLink,
  Globe,
  Sparkles,
  Layers,
  MonitorPlay,
  Award,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  Clapperboard
} from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const videoRef = useRef(null);

  // --- ASSET URLS ---
  const profileImage = `${vishal}`;
  const showcaseVideo = `${video}`;
  
  // --- SOCIAL MEDIA LINKS ---
  const socialLinks = [
    { Icon: Instagram, url: 'https://www.instagram.com/vishall_goud?igsh=aHVhbDlobDJoYnpp&utm_source=qr', label: 'Instagram' },
    { Icon: Youtube, url: 'https://youtube.com/@vishalgajagowni?si=Ji_rdXo3teCqDY_S', label: 'YouTube' },
    { Icon: Linkedin, url: 'https://www.linkedin.com/in/vishal-gajagowni-19bba0392?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app', label: 'LinkedIn' },
  ];

  // --- FORM STATE ---
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    subject: 'New Portfolio Inquiry', 
    message: '' 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); 

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  // Responsive background animations (more subtle on mobile)
  const blob1Y = useTransform(smoothProgress, [0, 1], ["0%", "20%"]);
  const blob1X = useTransform(smoothProgress, [0, 1], ["0%", "10%"]);
  const blob2Y = useTransform(smoothProgress, [0, 1], ["0%", "-20%"]);
  const blob2X = useTransform(smoothProgress, [0, 1], ["0%", "-10%"]);

  // Video Section Animation
  const videoSectionRef = useRef(null);
  const { scrollYProgress: videoScrollProgress } = useScroll({
    target: videoSectionRef,
    offset: ["start end", "end start"]
  });
  const videoScale = useTransform(videoScrollProgress, [0, 0.4], [0.92, 1]);
  const videoOpacity = useTransform(videoScrollProgress, [0, 0.3], [0, 1]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => setDarkMode(!darkMode);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const FORMSPREE_ENDPOINT = "https://formspree.io/f/mojyorgp"; 

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: 'New Portfolio Inquiry', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const portfolioItems = [
    { id: 1, category: 'Photography', title: 'Urban Ethereal', img: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=800&q=80' },
    { id: 2, category: 'Videography', title: 'Midnight Pulse', img: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80' },
    { id: 3, category: 'Marketing', title: 'Brand Synergy', img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80' },
    { id: 4, category: 'YouTube', title: 'Editing Flow', img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80' },
    { id: 5, category: 'Photography', title: 'Vogue Chroma', img: `${image_1}` },
    { id: 6, category: 'Marketing', title: 'Product Aesthetics', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80' },
    { id: 7, category: 'Videography', title: 'Devotional Travel', img: `${image_2}` },
    { id: 8, category: 'Videography', title: 'Viral Growth', img: `${image_3}` },
    { id: 9, category: 'Photography', title: 'Street Soul', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80' },
    { id: 10, category: 'Photography', title: 'Urban Ethereal', img: `${image_4}` },
    { id: 11, category: 'Photography', title: 'Lord Shiva', img: `${image_5}` },
    { id: 12, category: 'Photography', title: 'Group Portrait', img: `${image_6}` },
  ];

  const filteredItems = activeFilter === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  const theme = {
    bg: darkMode ? 'bg-slate-950' : 'bg-slate-50',
    glass: darkMode ? 'bg-white/5 border-white/10 backdrop-blur-xl' : 'bg-white/40 border-slate-200/50 backdrop-blur-xl',
    text: darkMode ? 'text-slate-300' : 'text-slate-600',
    heading: darkMode ? 'text-white' : 'text-slate-900',
    accent: 'from-violet-500 to-fuchsia-500',
    cardHover: darkMode ? 'hover:bg-white/10' : 'hover:bg-white/60'
  };

  return (
    <div className={`${theme.bg} ${theme.text} min-h-screen transition-colors duration-700 font-sans selection:bg-fuchsia-500 selection:text-white overflow-x-hidden`}>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Plus+Jakarta+Sans:wght@300;400;600;800&display=swap');
        .font-outfit { font-family: 'Outfit', sans-serif; }
        .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(139, 92, 246, 0.3); border-radius: 10px; }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* Background Aura */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div style={{ y: blob1Y, x: blob1X }} className="absolute -top-[5%] -left-[10%] w-[100%] md:w-[80%] h-[60%] rounded-full bg-violet-600/10 md:bg-violet-600/20 blur-[60px] md:blur-[120px]" />
        <motion.div style={{ y: blob2Y, x: blob2X }} className="absolute -bottom-[5%] -right-[10%] w-[100%] md:w-[80%] h-[60%] rounded-full bg-fuchsia-600/10 md:bg-fuchsia-600/20 blur-[60px] md:blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-[100] transition-all duration-500 px-3 md:px-6 py-4`}>
        <div className={`container mx-auto max-w-7xl px-4 md:px-6 py-2.5 md:py-3 rounded-full border ${theme.glass} flex justify-between items-center shadow-xl`}>
          <a href="#" className="text-lg md:text-2xl font-black font-outfit tracking-tighter flex items-center gap-1.5 md:gap-2">
            <span className={`bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>VG</span>
            <span className={theme.heading}>VISHAL.</span>
          </a>
          
          <div className="hidden lg:flex items-center gap-8">
            {['Services', 'Portfolio', 'About', 'Contact'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-xs font-bold hover:text-fuchsia-500 transition-colors uppercase tracking-[0.2em]">{link}</a>
            ))}
            <button onClick={toggleTheme} className={`p-2 rounded-full transition-all ${darkMode ? 'bg-white/10 text-yellow-400' : 'bg-slate-900/10 text-slate-800'}`}>
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="#contact" className={`bg-gradient-to-r ${theme.accent} text-white px-6 py-2.5 rounded-full font-black text-[10px] tracking-widest shadow-lg shadow-fuchsia-500/20 hover:scale-105 transition-transform uppercase`}>Let's Talk</a>
          </div>

          <div className="flex lg:hidden items-center gap-1.5 md:gap-3">
             <button onClick={toggleTheme} className={`p-2 rounded-full transition-all ${darkMode ? 'bg-white/10 text-yellow-400' : 'bg-slate-900/10 text-slate-800'}`}>
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button className="p-2" onClick={() => setIsMenuOpen(true)}>
               <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Success Modal */}
      <AnimatePresence>
        {submitStatus && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className={`max-w-md w-full p-6 md:p-12 rounded-[32px] md:rounded-[40px] border shadow-2xl ${theme.glass} text-center`}>
              <div className={`w-16 h-16 md:w-20 md:h-20 rounded-[24px] md:rounded-3xl mx-auto mb-6 flex items-center justify-center ${submitStatus === 'success' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-rose-500/20 text-rose-500'}`}>
                {submitStatus === 'success' ? <CheckCircle2 size={32} /> : <AlertCircle size={32} />}
              </div>
              <h3 className={`text-xl md:text-3xl font-black font-outfit ${theme.heading} mb-3 tracking-tighter`}>{submitStatus === 'success' ? 'TRANSMITTED!' : 'ERROR'}</h3>
              <p className="opacity-70 mb-8 font-jakarta text-xs md:text-sm leading-relaxed px-2">
                {submitStatus === 'success' ? "Message safely received. I'll reach out within 24 hours." : "Something broke. Try again later or reach out via socials."}
              </p>
              <button onClick={() => setSubmitStatus(null)} className={`w-full py-3.5 md:py-4 rounded-2xl font-black text-xs md:text-sm text-white bg-gradient-to-r ${theme.accent} shadow-xl`}>DISMISS</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] md:min-h-screen flex items-center pt-24 md:pt-20 px-4 md:px-6 overflow-hidden">
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-3.5 py-1.5 md:px-4 md:py-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-500 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] mb-6 md:mb-8">
                <Sparkles size={12} /> Creative Visionary & YouTuber
              </motion.div>
              
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={`text-[clamp(2.2rem,8vw,6.5rem)] font-black leading-[1.05] md:leading-[0.9] font-outfit ${theme.heading} mb-6 md:mb-8 tracking-tighter`}>
                CRAFTING <br />
                <span className={`bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>AESTHETIC</span> <br />
                VISUAL IMPACT.
              </motion.h1>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[15px] md:text-2xl max-w-2xl lg:max-w-xl mx-auto lg:mx-0 font-light opacity-80 mb-8 md:mb-12 leading-relaxed font-jakarta px-2 md:px-0">
                I scale brands through cinematic videography, high-end photography, and viral digital marketing systems.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row flex-wrap gap-4 items-center justify-center lg:justify-start">
                <a href="#showreel" className={`w-full sm:w-auto bg-gradient-to-r ${theme.accent} text-white px-8 md:px-10 py-4.5 md:py-5 rounded-2xl font-black text-[11px] md:text-xs tracking-[0.2em] shadow-2xl shadow-fuchsia-500/40 hover:scale-105 transition-all flex items-center justify-center gap-3 group`}>
                   PLAY SHOWREEL <Play size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <div className="flex gap-3 mt-2 sm:mt-0">
                   {socialLinks.map(({ Icon, url, label }) => (
                     <a key={label} href={url} target="_blank" rel="noopener noreferrer" className={`p-4 md:p-5 border ${theme.glass} rounded-2xl hover:border-fuchsia-500/50 hover:text-fuchsia-500 transition-all shadow-lg`}>
                       <Icon size={18} />
                     </a>
                   ))}
                </div>
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="lg:col-span-5 hidden lg:block relative">
              <div className={`p-4 rounded-[48px] border ${theme.glass} shadow-2xl`}>
                <div className="rounded-[40px] overflow-hidden aspect-[4/5] relative">
                  <img src={profileImage} alt="Vishal Goud" className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                  <div className="absolute bottom-8 left-8">
                    <h2 className="text-white text-2xl font-black font-outfit uppercase tracking-tighter">Vishal Goud</h2>
                    <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest text-left">Photographer | Videographer | Marketer</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section id="services" className="py-16 md:py-32 px-4 md:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-10 md:mb-24">
            <motion.span {...fadeUp} className="text-fuchsia-500 font-bold tracking-[0.5em] uppercase text-[9px] md:text-[10px]">What I Offer</motion.span>
            <motion.h3 {...fadeUp} transition={{ delay: 0.1 }} className={`text-3xl md:text-6xl font-black font-outfit ${theme.heading} mt-3 tracking-tighter uppercase leading-[1.1]`}>Core Expertise</motion.h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {[
              { icon: <Camera />, title: "Photography", desc: "Premium product, fashion, and architectural photography with artistic framing." },
              { icon: <MonitorPlay />, title: "Video Editing", desc: "High-retention editing for YouTube, Instagram Reels, and professional commercials." },
              { icon: <TrendingUp />, title: "Digital Marketing", desc: "Data-driven strategies designed to grow brands and maximize ROI across platforms." },
              { icon: <Video />, title: "Videography", desc: "Cinematic 4K production for commercials, documentaries, and personal branding." },
              { icon: <Youtube />, title: "YouTube Growth", desc: "Expert channel management, SEO optimization, and audience retention analysis." },
              { icon: <Share2 />, title: "Social Content", desc: "Viral-focused content creation for modern platforms like TikTok and Instagram." }
            ].map((service, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.05 }} className={`p-7 md:p-10 rounded-[30px] md:rounded-[40px] border ${theme.glass} ${theme.cardHover} transition-all group text-left relative overflow-hidden`}>
                <div className={`w-11 h-11 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br ${theme.accent} flex items-center justify-center text-white mb-6 shadow-lg group-hover:rotate-6 transition-transform`}>
                  {React.cloneElement(service.icon, { size: 22 })}
                </div>
                <h4 className={`text-lg md:text-2xl font-black mb-3 font-outfit ${theme.heading} uppercase tracking-tight`}>{service.title}</h4>
                <p className="opacity-70 text-[13px] md:text-sm font-jakarta leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Full Width Video Showcase Section --- */}
      <section id="showreel" ref={videoSectionRef} className="py-16 md:py-32 relative overflow-hidden">
        <div className="container mx-auto px-0 md:px-6">
          <div className="text-center mb-10 md:mb-16 px-4">
             <motion.div style={{ opacity: videoOpacity }} className="inline-flex items-center gap-2 text-fuchsia-500 font-black uppercase tracking-[0.4em] text-[9px] md:text-[10px] mb-4">
                <Clapperboard size={14} /> REEL 2024
             </motion.div>
             <motion.h3 style={{ opacity: videoOpacity }} className={`text-3xl md:text-7xl font-black font-outfit ${theme.heading} tracking-tighter uppercase mb-4 leading-none`}>
                Cinema in <span className={`bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>Motion</span>
             </motion.h3>
          </div>
          
          <motion.div 
            style={{ 
              scale: videoScale,
              opacity: videoOpacity
            }}
            className="relative w-full aspect-video md:rounded-[60px] overflow-hidden shadow-2xl border-y md:border border-white/10 group bg-slate-900"
          >
            <video 
              ref={videoRef}
              src={showcaseVideo} 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/20 pointer-events-none" />
            
            <div className="absolute bottom-5 left-5 md:bottom-16 md:left-16 flex items-center gap-4 md:gap-6">
               <motion.div 
                 animate={{ scale: [1, 1.05, 1] }} 
                 transition={{ repeat: Infinity, duration: 3 }}
                 className="w-11 h-11 md:w-20 md:h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20"
               >
                  <Play size={20} fill="currentColor" className="md:ml-1" />
               </motion.div>
               <div className="text-left">
                  <p className="text-white font-black font-outfit text-sm md:text-3xl tracking-tight uppercase leading-none">Vishal Goud Showreel</p>
               </div>
            </div>

            <div className="absolute top-5 right-5 hidden md:block">
               <span className="px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-[9px] font-black tracking-widest text-white uppercase">4K Cinematic Quality</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Portfolio Grid --- */}
      <section id="portfolio" className="py-16 md:py-32 px-4 md:px-6 relative">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-20 gap-8">
            <div className="text-center md:text-left">
              <motion.span {...fadeUp} className="text-fuchsia-500 font-bold tracking-[0.5em] uppercase text-[9px] md:text-[10px]">Showcase</motion.span>
              <motion.h3 {...fadeUp} transition={{ delay: 0.1 }} className={`text-3xl md:text-7xl font-black font-outfit ${theme.heading} mt-3 tracking-tighter uppercase leading-[1.1]`}>Selected Work</motion.h3>
            </div>
            
            <div className={`flex flex-wrap justify-center gap-1 p-1 rounded-2xl border ${theme.glass} shadow-xl overflow-x-auto max-w-full`}>
              {['All', 'Photography', 'Videography', 'Marketing'].map(filter => (
                <button key={filter} onClick={() => setActiveFilter(filter)} className={`px-4 md:px-6 py-2 text-[8px] md:text-[9px] font-black uppercase tracking-widest rounded-xl transition-all whitespace-nowrap ${activeFilter === filter ? `bg-gradient-to-r ${theme.accent} text-white shadow-lg` : 'hover:text-fuchsia-500 text-slate-500'}`}>
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} key={item.id} className={`group relative aspect-[3/4] md:aspect-[4/5] rounded-[30px] md:rounded-[56px] overflow-hidden border ${theme.glass} shadow-2xl`}>
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-7 md:p-14">
                    <span className="text-fuchsia-400 font-black uppercase text-[8px] md:text-[9px] tracking-[0.3em] mb-2">{item.category}</span>
                    <h4 className="text-xl md:text-4xl font-black text-white font-outfit uppercase tracking-tighter mb-5 md:mb-6 leading-none">{item.title}</h4>
                    <button className={`w-fit bg-white text-slate-900 px-5 py-2 md:px-6 md:py-2.5 rounded-2xl font-black text-[9px] md:text-[10px] tracking-widest flex items-center gap-2 hover:bg-fuchsia-500 hover:text-white transition-all uppercase`}>
                       Explore <ArrowUpRight size={14} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* --- Stats Section --- */}
      <section className="py-12 md:py-24 px-4 md:px-6">
        <div className="container mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 text-center">
          {[
            { label: "Reach", val: "35M+" },
            { label: "Assets", val: "350+" },
            { label: "Viral", val: "120+" },
            { label: "Years", val: "06" }
          ].map((stat, i) => (
            <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.05 }} className={`p-7 md:p-14 rounded-[30px] md:rounded-[48px] border ${theme.glass} shadow-xl`}>
              <div className={`text-3xl md:text-7xl font-black font-outfit mb-2 bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>{stat.val}</div>
              <div className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.4em] opacity-50">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-16 md:py-32 px-3 md:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className={`rounded-[40px] md:rounded-[80px] overflow-hidden border ${theme.glass} shadow-2xl p-7 md:p-24 relative`}>
             <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-fuchsia-600/10 blur-[100px] pointer-events-none"></div>
            
            <div className="grid lg:grid-cols-12 gap-12 md:gap-16 relative z-10">
              <div className="lg:col-span-5 text-center lg:text-left">
                 <motion.span {...fadeUp} className="text-fuchsia-500 font-bold tracking-[0.5em] uppercase text-[9px] md:text-[10px]">Get in Touch</motion.span>
                 <motion.h3 {...fadeUp} className={`text-4xl md:text-9xl font-black font-outfit ${theme.heading} mt-4 tracking-tighter uppercase leading-[0.9] mb-10 md:mb-12`}>Start <br className="hidden md:block"/> Magic.</motion.h3>
                 <p className="text-[14px] md:text-xl font-light opacity-60 mt-6 mb-10 font-jakarta leading-relaxed max-w-sm mx-auto lg:mx-0">I'm currently accepting new brand partnerships and cinematic projects.</p>
                 
                 <div className="space-y-6 md:space-y-10 flex flex-col items-center lg:items-start">
                    <div className="flex items-center gap-5 md:gap-6 group cursor-pointer">
                       <div className={`w-11 h-11 md:w-14 md:h-14 rounded-2xl border ${theme.glass} flex items-center justify-center text-fuchsia-500 group-hover:bg-fuchsia-500 group-hover:text-white transition-all`}>
                          <Mail size={20} />
                       </div>
                       <span className={`text-[17px] md:text-2xl font-bold font-outfit ${theme.heading}`}>vishalgajagowni@gmail.com</span>
                    </div>
                 </div>
              </div>

              <div className="lg:col-span-7 mt-4 lg:mt-0">
                 <form className="space-y-7 md:space-y-12" onSubmit={handleSubmit}>
                    <input type="hidden" name="_subject" value={formData.subject} />
                    <div className="grid sm:grid-cols-2 gap-7 md:gap-12">
                      <div className="space-y-2.5 md:space-y-3">
                        <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest opacity-50 ml-1">Identity</label>
                        <input type="text" name="name" required value={formData.name} onChange={handleInputChange} className={`w-full bg-transparent border-b border-white/10 py-3 md:py-4 font-bold text-lg md:text-2xl focus:outline-none focus:border-fuchsia-500 transition-colors placeholder:opacity-10`} placeholder="Full Name" />
                      </div>
                      <div className="space-y-2.5 md:space-y-3">
                        <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest opacity-50 ml-1">Email</label>
                        <input type="email" name="email" required value={formData.email} onChange={handleInputChange} className={`w-full bg-transparent border-b border-white/20 py-3 md:py-4 font-bold text-lg md:text-2xl focus:outline-none focus:border-fuchsia-500 transition-colors placeholder:opacity-10`} placeholder="Email Address" />
                      </div>
                    </div>
                    <div className="space-y-2.5 md:space-y-3">
                      <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest opacity-50 ml-1">Vision</label>
                      <textarea name="message" required value={formData.message} onChange={handleInputChange} className={`w-full bg-transparent border-b border-white/20 py-3 md:py-4 font-bold text-lg md:text-2xl focus:outline-none focus:border-fuchsia-500 transition-colors h-32 resize-none placeholder:opacity-10`} placeholder="Tell me about your project..."></textarea>
                    </div>
                    <button type="submit" disabled={isSubmitting} className={`w-full bg-gradient-to-r ${theme.accent} text-white py-5 md:py-8 rounded-[24px] md:rounded-[40px] font-black text-[15px] md:text-2xl tracking-widest shadow-2xl shadow-fuchsia-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-4 disabled:opacity-70`}>
                      {isSubmitting ? <Loader2 className="animate-spin" size={24} /> : <>SEND MESSAGE <Send size={20} /></>}
                    </button>
                 </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-24 px-4 md:px-6 border-t border-white/5">
        <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
             <div className="text-2xl md:text-3xl font-black font-outfit tracking-tighter mb-2">VISHAL <span className="text-fuchsia-500">GOUD.</span></div>
             <p className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] opacity-40">Cinema • Strategy • Growth</p>
          </div>

          <div className="flex gap-4">
             {socialLinks.map(({ Icon, url, label }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" className={`p-4 border ${theme.glass} rounded-2xl hover:text-fuchsia-500 hover:border-fuchsia-500 transition-all shadow-xl`}>
                   <Icon size={20} />
                </a>
             ))}
          </div>

          <div className="text-[9px] font-black uppercase tracking-[0.4em] opacity-20 text-center">
             &copy; 2026 VISHAL GOUD CREATIVE STUDIO.
          </div>
        </div>
      </footer>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, y: '-100%' }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: '-100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }} className={`fixed inset-0 z-[150] ${theme.bg} flex flex-col p-6 md:p-8`}>
            <div className="flex justify-between items-center mb-12">
               <div className="text-xl font-black font-outfit tracking-tighter flex items-center gap-1.5">
                  <span className={`bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>VG</span>
                  <span className={theme.heading}>VISHAL.</span>
               </div>
               <button onClick={() => setIsMenuOpen(false)} className="p-2.5 bg-white/10 rounded-full text-white"><X size={28} /></button>
            </div>
            <div className="flex flex-col gap-6 md:gap-10">
              {['Services', 'Portfolio', 'About', 'Contact'].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className={`text-[14vw] md:text-6xl font-black font-outfit uppercase tracking-tighter ${theme.heading} leading-[0.9]`}>{l}</a>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-8 pb-4">
               <div className="flex gap-3">
                  {socialLinks.map(({ Icon, url, label }) => (
                     <a key={label} href={url} className="p-5 bg-white/10 rounded-[28px] text-white"><Icon size={26} /></a>
                  ))}
               </div>
               <p className="text-[10px] opacity-30 font-bold uppercase tracking-[0.3em]">© 2024 VISHAL GOUD STUDIO</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;