import { useState } from 'react';
import { 
  Laptop, 
  Keyboard as KeyboardIcon, 
  MousePointer, 
  Smartphone, 
  Tablet, 
  Bot, 
  Search, 
  ShoppingBag, 
  User, 
  Sun, 
  Moon, 
  Cpu
} from 'lucide-react';
import { CategoryCode } from '../types';
import { CATEGORY_LABELS } from '../data/products';

interface NavbarProps {
  currentCategory: CategoryCode | 'all';
  onSelectCategory: (category: CategoryCode | 'all') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenCabinet: () => void;
  bgTheme: 'dark' | 'white' | 'yellow' | 'blue';
  onChangeBgTheme: (theme: 'dark' | 'white' | 'yellow' | 'blue') => void;
  isCabinetOpen: boolean;
}

export default function Navbar({
  currentCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  onOpenCabinet,
  bgTheme,
  onChangeBgTheme,
  isCabinetOpen,
}: NavbarProps) {
  const isDarkMode = bgTheme === 'dark';
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const categoriesList: { code: CategoryCode | 'all'; label: string; icon: any }[] = [
    { code: 'all', label: 'Barcha maxsulotlar', icon: Cpu },
    { code: 'notebooks', label: CATEGORY_LABELS.notebooks, icon: Laptop },
    { code: 'phones', label: CATEGORY_LABELS.phones, icon: Smartphone },
    { code: 'tablets', label: CATEGORY_LABELS.tablets, icon: Tablet },
    { code: 'keyboards', label: CATEGORY_LABELS.keyboards, icon: KeyboardIcon },
    { code: 'mice', label: CATEGORY_LABELS.mice, icon: MousePointer },
    { code: 'robots', label: CATEGORY_LABELS.robots, icon: Bot },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur-md transition-all duration-200 border-black/10 bg-white/95 text-black dark:border-white/10 dark:bg-[#0A0A0A]/95 dark:text-white">
      {/* Top Warning/Promo banner bar */}
      <div className="bg-blue-600 text-white px-4 py-2 text-center text-[10px] font-black tracking-[0.15em] uppercase border-b border-white/10">
        ⚡️ YANGI MAVSUM FAQAT BIZDA: <span className="underline decoration-2">ROBO2026</span> PROMO-KODI BILAN 15% GACHA CHEGIRMA! 24/7 YETKAZISH!
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          
          {/* Brand/Logo */}
          <div 
            onClick={() => { onSelectCategory('all'); }} 
            className="flex cursor-pointer items-center gap-3 select-none"
          >
            <div className="flex h-11 w-11 items-center justify-center bg-blue-600 text-white border-2 border-black dark:border-white">
              <Bot className="h-6 w-6 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter italic leading-none text-black dark:text-white uppercase">
                ELECTRA<span className="text-blue-500">.</span>
              </h1>
              <p className="text-[8px] uppercase font-black tracking-[0.25em] text-zinc-500 dark:text-zinc-400 mt-1">FUTURE DIGITAL</p>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative flex-1 max-w-md hidden md:block">
            <div className={`flex items-center gap-2 border px-4 py-2 transition-all duration-200 ${
              isSearchFocused 
                ? 'border-blue-500 ring-4 ring-blue-500/10 bg-white dark:bg-zinc-900' 
                : 'border-zinc-300 dark:border-white/20 bg-zinc-50 dark:bg-zinc-900/50'
            }`}>
              <Search className="h-4 w-4 text-zinc-400 stroke-[3]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="TOVARLARNI IZLASH..."
                className="w-full bg-transparent text-xs font-bold tracking-wider focus:outline-none text-black dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 uppercase"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
              <span className="text-[9px] font-black px-1.5 py-0.5 bg-zinc-200 dark:bg-zinc-800 text-zinc-500">⌘K</span>
              {searchQuery && (
                <button 
                  onClick={() => onSearchChange('')}
                  className="p-1 text-xs text-zinc-400 hover:text-black dark:hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            
            {/* Theme switcher */}
            <div className="flex items-center gap-1 border border-zinc-200 dark:border-white/10 p-0.5 bg-zinc-50 dark:bg-zinc-950/40">
              {/* Oq (White) */}
              <button
                onClick={() => onChangeBgTheme('white')}
                className={`w-7 h-7 flex items-center justify-center transition-all cursor-pointer ${
                  bgTheme === 'white'
                    ? 'bg-white border-2 border-black scale-110 shadow-xs'
                    : 'bg-white border border-zinc-200 hover:border-zinc-400'
                }`}
                title="Oq fon (Yorug' rejim)"
              >
                <div className="w-3 h-3 rounded-full bg-white border border-zinc-400" />
              </button>

              {/* Sariq (Yellow) */}
              <button
                onClick={() => onChangeBgTheme('yellow')}
                className={`w-7 h-7 flex items-center justify-center transition-all cursor-pointer ${
                  bgTheme === 'yellow'
                    ? 'bg-amber-50 border-2 border-black scale-110 shadow-xs'
                    : 'bg-[#FEF08A] border border-yellow-300 hover:border-yellow-500'
                }`}
                title="Sariq fon"
              >
                <div className="w-3 h-3 rounded-full bg-[#EAB308]" />
              </button>

              {/* Ko'k (Blue) */}
              <button
                onClick={() => onChangeBgTheme('blue')}
                className={`w-7 h-7 flex items-center justify-center transition-all cursor-pointer ${
                  bgTheme === 'blue'
                    ? 'bg-sky-100 border-2 border-black scale-110 shadow-xs'
                    : 'bg-[#BAE6FD] border border-sky-300 hover:border-sky-500'
                }`}
                title="Ko'k fon"
              >
                <div className="w-3 h-3 rounded-full bg-[#38BDF8]" />
              </button>

              {/* Qorong'u (Dark) */}
              <button
                onClick={() => onChangeBgTheme('dark')}
                className={`w-7 h-7 flex items-center justify-center transition-all cursor-pointer ${
                  bgTheme === 'dark'
                    ? 'bg-black border-2 border-white scale-110 shadow-xs'
                    : 'bg-zinc-900 border border-zinc-800 hover:border-zinc-700'
                }`}
                title="Qorong'u fon (Tungi rejim)"
              >
                <div className="w-3 h-3 rounded-full bg-black border border-zinc-600" />
              </button>
            </div>

            {/* Shaxsiy Kabinet button */}
            <button
              onClick={onOpenCabinet}
              className={`flex items-center gap-1.5 border px-4 py-2 text-xs font-black uppercase tracking-wider transition-all ${
                isCabinetOpen 
                  ? 'bg-blue-600 text-white border-blue-600' 
                  : 'border-zinc-300 dark:border-white/20 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-black dark:text-white'
              }`}
            >
              <User className="h-4 w-4 stroke-[2.5]" />
              <span className="hidden sm:inline">KABINET</span>
            </button>

            {/* Shopping Cart button with badge */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center justify-center bg-white text-black dark:bg-white dark:text-black border-2 border-black dark:border-white p-2.5 font-bold hover:bg-zinc-200 dark:hover:bg-zinc-150 transition-all shadow-none"
            >
              <ShoppingBag className="h-5 w-5 stroke-[2.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center bg-blue-600 text-[10px] font-black text-white ring-2 ring-white dark:ring-[#0A0A0A]">
                  {cartCount}
                </span>
              )}
            </button>

          </div>

        </div>

        {/* Categories ribbon menu */}
        <div className="flex items-center space-x-2 overflow-x-auto py-3 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none scroll-smooth border-t border-zinc-100 dark:border-white/5">
          {categoriesList.map((cat) => {
            const Icon = cat.icon;
            const isActive = currentCategory === cat.code;
            return (
              <button
                key={cat.code}
                onClick={() => onSelectCategory(cat.code)}
                className={`flex items-center gap-2 px-4 py-2 text-[11px] font-black uppercase tracking-widest transition-all duration-150 ${
                  isActive
                    ? 'bg-blue-600 text-white border-b-4 border-black dark:border-white'
                    : 'text-zinc-500 border border-zinc-200 dark:border-white/10 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white bg-transparent'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 stroke-[2.5] ${isActive ? 'scale-110' : 'opacity-70'}`} />
                {cat.label}
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
}
