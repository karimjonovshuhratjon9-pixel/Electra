import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Laptop, Smartphone, Keyboard, Sparkles, ChevronLeft, ChevronRight, Phone, MapPin, Send, HelpCircle } from 'lucide-react';
import { CategoryCode } from '../types';

interface HeroBannerProps {
  onSelectCategory: (category: CategoryCode | 'all') => void;
}

interface Slide {
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  category: CategoryCode | 'all';
  image: string;
  color: string;
  icon: any;
  isContact?: boolean;
}

export default function HeroBanner({ onSelectCategory }: HeroBannerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: Slide[] = [
    {
      title: 'Aqlli Robototexnika Dunyosi Hozirda',
      subtitle: 'KELAJAK SHU YERDA',
      description: 'Avtopilot navigatsiyali Roborock changyutgichlaridan tortib, o\'quv robotlari va datchikli aqlli Spot nusxalarigacha faqat bizda!',
      ctaText: 'Robotlarni ko\'rish',
      category: 'robots',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&auto=format&fit=crop&q=80',
      color: 'from-black via-zinc-900 to-blue-950',
      icon: Bot,
    },
    {
      title: 'Ultra Kuchli Professional Noutbuklar',
      subtitle: 'MAKSIMAL PARAMETRLAR',
      description: 'Apple M3 Pro chipli MacBook, daxshatli RTX 4090 grafikali ROG o\'yin noutbuklari. Har qanday murakkab vazifalar uchun.',
      ctaText: 'Noutbuklarni ko\'rish',
      category: 'notebooks',
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1200&auto=format&fit=crop&q=80',
      color: 'from-black via-zinc-900 to-zinc-950',
      icon: Laptop,
    },
    {
      title: 'Flagman Smartfonlar va Aksessuarlar',
      subtitle: 'CHEGARASIZ IMKONIYATLAR',
      description: 'Galaxy AI sun\'iy intellektiga ega Samsung S24 Ultra va titan korpusli iPhone 15 Pro Max. Sizga mos premium aloqa daxshatlari.',
      ctaText: 'Telefonlarni tanlash',
      category: 'phones',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&auto=format&fit=crop&q=80',
      color: 'from-black via-zinc-900 to-black',
      icon: Smartphone,
    },
    {
      title: 'Mexanik va Premium Klaviaturalar',
      subtitle: 'DAXSHTLI TAKTIL TUYG\'U',
      description: 'Keychron, Razer va Logitech mexanik klaviaturalari ulanish xavfsizligi va akustik ohang bilan.',
      ctaText: 'Klaviaturalarni ko\'rish',
      category: 'keyboards',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&auto=format&fit=crop&q=80',
      color: 'from-black via-zinc-900 to-blue-900',
      icon: Keyboard,
    },
    {
      title: 'Biz bilan bog\'lanish va Manzilimiz',
      subtitle: 'ALOQA VA GEOLOKATSIYA',
      description: 'Toshkent sh., Chilonzor tumani, Bunyodkor ko\'chasi, 24-bino. Savollar bormi? Buyurtmalarni rasmiylashtirish va maslahat olish mutlaqo bepul!',
      ctaText: '+998 90 998 12 40',
      category: 'all',
      image: 'https://images.unsplash.com/photo-1520607117444-173624241641?w=1200&auto=format&fit=crop&q=80',
      color: 'from-black via-zinc-900 to-zinc-950',
      icon: Phone,
      isContact: true,
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
      
      {/* Aspect ration visual card container */}
      <div className="relative overflow-hidden rounded-none h-[480px] sm:h-[420px] border-2 border-black dark:border-white/10 bg-black">
        
        {/* Animated Slide elements */}
        <AnimatePresence mode="wait">
          {slides.map((slide, index) => {
            if (index !== currentSlide) return null;
            const Icon = slide.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7 }}
                className={`absolute inset-0 bg-gradient-to-r ${slide.color} text-white flex flex-col md:flex-row justify-between items-center`}
              >
                {/* Background image overlay with soft mask */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-20 mix-blend-overlay filter blur-[1px] scale-102"
                  />
                  <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/60" />
                </div>

                {/* Left section: labels with smooth motion transitions */}
                <div className="relative z-10 p-8 sm:p-12 md:max-w-[55%] flex flex-col justify-center h-full text-left">
                  
                  <motion.span
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center gap-1.5 text-xs tracking-[0.2em] font-black text-blue-400 uppercase"
                  >
                    <Sparkles className="h-4 w-4 text-blue-400" />
                    {slide.subtitle}
                  </motion.span>

                  <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter italic uppercase leading-none"
                  >
                    {slide.title}
                  </motion.h1>

                  {slide.isContact ? (
                    <div className="mt-4 space-y-3">
                      <motion.div 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-start gap-2.5 text-zinc-300 font-semibold"
                      >
                        <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5 stroke-[2.5]" />
                        <span className="text-xs sm:text-sm uppercase tracking-wider">
                          Manzil: Toshkent sh., Chilonzor tumani, Bunyodkor shox ko'chasi, 24-bino
                        </span>
                      </motion.div>

                      <motion.div 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.45 }}
                        className="flex items-start gap-2.5 text-zinc-300 font-semibold"
                      >
                        <Phone className="h-5 w-5 text-blue-500 shrink-0 mt-0.5 stroke-[2.5]" />
                        <span className="text-xs sm:text-sm uppercase tracking-wider">
                          Ish vaqti: 09:00 - 20:00 (Har kuni)
                        </span>
                      </motion.div>

                      <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.48 }}
                        className="text-[11px] text-zinc-400 uppercase font-black tracking-wider"
                      >
                        Savollar bormi? Mutaxassislarimiz aloqada!
                      </motion.p>
                    </div>
                  ) : (
                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="mt-4 text-xs sm:text-sm text-zinc-300 leading-relaxed font-semibold uppercase tracking-wider"
                    >
                      {slide.description}
                    </motion.p>
                  )}

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-6 flex flex-wrap gap-3"
                  >
                    {slide.isContact ? (
                      <>
                        <a
                          href="tel:+998909981240"
                          title="Telefon orqali bog'lanish"
                          className="rounded-none bg-blue-600 text-white border-2 border-black px-5 py-3 text-xs font-black uppercase tracking-wider hover:bg-black transition-all flex items-center gap-2"
                        >
                          <Phone className="h-4 w-4 stroke-[2.5]" />
                          +998 90 998 12 40
                        </a>
                        
                        <a
                          href="https://t.me/electra_robot"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Telegram orqali bog'lanish"
                          className="rounded-none bg-zinc-900 text-white border-2 border-white/80 px-5 py-3 text-xs font-black uppercase tracking-wider hover:bg-white hover:text-black transition-all flex items-center gap-2"
                        >
                          <Send className="h-4 w-4 stroke-[2.5]" />
                          Telegram
                        </a>

                        <a
                          href="https://maps.google.com/?q=41.2858,69.2034"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Xaritada ko'rish"
                          className="rounded-none bg-transparent text-white border-2 border-white/85 hover:bg-white hover:text-black px-5 py-3 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2"
                        >
                          <MapPin className="h-4 w-4 stroke-[2.5]" />
                          Xaritada
                        </a>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => onSelectCategory(slide.category)}
                          className="rounded-none bg-white text-black border-2 border-black px-6 py-3 text-xs font-black uppercase tracking-wider hover:bg-zinc-200 transition-all flex items-center gap-2"
                        >
                          <Icon className="h-4.5 w-4.5 text-blue-600 stroke-[2.5]" />
                          {slide.ctaText}
                        </button>
                        
                        <button
                          onClick={() => onSelectCategory('all')}
                          className="rounded-none border-2 border-white/80 bg-transparent text-white px-5 py-3 text-xs font-black uppercase tracking-wider hover:bg-white hover:text-black transition-all"
                        >
                          Barcha tovarlar
                        </button>
                      </>
                    )}
                  </motion.div>

                </div>

                {/* Right section: gorgeous product render preview */}
                <div className="hidden md:flex relative z-10 pr-12 w-[35%] h-full items-center justify-center">
                  {slide.isContact ? (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0, rotate: 5 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      transition={{ delay: 0.3, type: 'spring', stiffness: 120 }}
                      className="relative w-72 h-72 rounded-none overflow-hidden border-2 border-white/20 bg-black/60 p-4 backdrop-blur-xs flex flex-col justify-between text-left"
                    >
                      <div className="border-b border-white/10 pb-3 flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-black">Tezkor Bog'lanish</span>
                        <HelpCircle className="h-4 w-4 text-blue-500" />
                      </div>
                      
                      <div className="space-y-2 mt-4 flex-1">
                        <div className="p-3 bg-white/5 border border-white/10 rounded-none text-left">
                          <p className="text-[9px] text-zinc-400 uppercase font-black">Call-Center & Aloqa</p>
                          <p className="text-sm font-black tracking-tight text-blue-400">+998 90 998 12 40</p>
                        </div>
                        <div className="p-3 bg-white/5 border border-white/10 rounded-none text-left">
                          <p className="text-[9px] text-zinc-400 uppercase font-black">Filial manzili</p>
                          <p className="text-[10px] font-black text-white leading-tight uppercase mt-0.5">Toshkent sh., Bunyodkor shox ko'chasi, 24</p>
                        </div>
                      </div>

                      <div className="border-t border-white/10 pt-2 text-[8px] text-zinc-500 uppercase font-black tracking-widest text-center mt-2">
                        ELECTRA TEXNOPARK SAVDO PLATFORMASI
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      transition={{ delay: 0.3, type: 'spring', stiffness: 120 }}
                      className="relative w-72 h-72 rounded-none overflow-hidden border-2 border-white/20 bg-black/40 p-2 backdrop-blur-xs"
                    >
                      <img
                        src={slide.image}
                        alt="Slick preview"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded-none"
                      />
                    </motion.div>
                  )}
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Navigation arrow buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-none bg-black/50 border border-white/10 hover:bg-blue-600 hover:border-white text-white p-2.5 transition"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-none bg-black/50 border border-white/10 hover:bg-blue-600 hover:border-white text-white p-2.5 transition"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Carousel indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 transition-all rounded-none ${
                idx === currentSlide ? 'w-8 bg-blue-500' : 'w-3 bg-white/40'
              }`}
            />
          ))}
        </div>

      </div>

    </div>
  );
}
