import { motion } from 'motion/react';
import { Star, ShoppingCart, Info, Flame, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../data/products';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const specSnippets = Object.entries(product.specs).slice(0, 2);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col overflow-hidden rounded-none bg-white border-2 border-zinc-900 shadow-none hover:-translate-y-1 dark:bg-zinc-950 dark:border-white/15 dark:hover:border-blue-500 transition-all duration-350"
    >
      {/* Product Tag/Badges */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
        {product.discount && (
          <span className="flex items-center gap-1 rounded-none bg-red-655 bg-red-600 px-2 py-0.5 text-[9px] font-black tracking-widest text-white uppercase">
            <Flame className="h-3 w-3" />
            -{product.discount}% CHEGIRMA
          </span>
        )}
        {product.isHot && (
          <span className="flex items-center gap-1 rounded-none bg-yellow-500 px-2 py-0.5 text-[9px] font-black tracking-widest text-black uppercase">
            🔥 TOP SOTUV
          </span>
        )}
        {product.isFeatured && (
          <span className="flex items-center gap-1 rounded-none bg-blue-600 px-2 py-0.5 text-[9px] font-black tracking-widest text-white uppercase">
            <Sparkles className="h-3 w-3" />
            TAVSIYA
          </span>
        )}
      </div>

      {/* Stock warning */}
      {product.stock <= 8 && (
        <span className="absolute top-2 right-2 z-10 rounded-none bg-black text-white border border-white/20 px-2 py-0.5 text-[8px] font-black tracking-wider uppercase">
          FAQAT {product.stock} DONA!
        </span>
      )}

      {/* Product Image section with zoom on hover */}
      <div className="relative aspect-square overflow-hidden bg-zinc-50 dark:bg-zinc-900 border-b-2 border-zinc-900 dark:border-white/10">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10 dark:bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Quick actions overlay */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <button
            onClick={() => onViewDetails(product)}
            className="flex items-center gap-1 bg-white text-black border-2 border-black px-4 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-none"
          >
            <Info className="h-3.5 w-3.5 stroke-[2.5]" />
            BATAFSIL
          </button>
        </div>
      </div>

      {/* Product content */}
      <div className="flex flex-1 flex-col p-4">
        <span className="text-[10px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500">
          {product.brand}
        </span>
        <h3
          onClick={() => onViewDetails(product)}
          className="mt-1 line-clamp-2 min-h-[40px] text-sm font-black tracking-tight leading-snug text-zinc-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400 cursor-pointer transition-colors uppercase"
        >
          {product.name}
        </h3>

        {/* Dynamic Spec Badges mini drawer */}
        <div className="mt-2.5 flex flex-wrap gap-1">
          {specSnippets.map(([key, val], idx) => (
            <span
              key={idx}
              className="rounded-none bg-zinc-100 border border-zinc-200 px-2 py-0.5 text-[9px] font-semibold text-zinc-650 dark:bg-zinc-900 dark:border-white/5 dark:text-zinc-400"
            >
              <strong className="text-black dark:text-white font-black">{key}:</strong> {val}
            </span>
          ))}
        </div>

        {/* Rating and review summary */}
        <div className="mt-3 flex items-center gap-1">
          <div className="flex items-center text-yellow-500">
            <Star className="h-4 w-4 fill-current stroke-[2]" />
          </div>
          <span className="text-xs font-black text-zinc-800 dark:text-white">{product.rating}</span>
          <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 tracking-wider">({product.reviewsCount} SHARH)</span>
        </div>

        {/* Price & Cart button layout */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-zinc-200 dark:border-white/10">
          <div>
            {product.originalPrice && (
              <span className="block text-[10px] line-through font-bold text-zinc-400 dark:text-zinc-500 tracking-tighter decoration-1">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-base font-black italic tracking-tighter text-zinc-950 dark:text-white">
              {formatPrice(product.price)}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="flex h-10 w-10 items-center justify-center bg-blue-600 text-white hover:bg-black dark:hover:bg-white dark:hover:text-black transition-all rounded-none border border-transparent"
            title="Savatga qo'shish"
          >
            <ShoppingCart className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
