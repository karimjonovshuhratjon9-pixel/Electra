import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShoppingCart, ShieldCheck, Truck, RotateCcw, X, Plus, Minus, BadgeCheck, MessageCircle } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../data/products';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews'>('specs');

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    onClose();
    setQuantity(1); // Reset
  };

  // Static high quality reviews related to the electronic product rating
  const mockReviews = [
    { name: 'Shuhratjon K.', rating: 5, date: '2026-05-12', text: 'Ushbu tovar kutilganimdandaxam yaxshiroq chiqdi! Yetkazib berish daxshatli tez, Toshkent shahriga bor-yo\'g\'i 3 soatda olib kelishdi.' },
    { name: 'Diana R.', rating: 4, date: '2026-06-01', text: 'Dizayni juda chiroyli, ranglari va yoritgichlari daxshatli ishlaydi. Narxi sifatiga mos!' },
    { name: 'Jasur B.', rating: 5, date: '2026-06-15', text: 'Menga eng yoqgani kafolat shartlari va mijozlar xizmati bo\'ldi. Tavsiya qilaman, eng zo\'r do\'kon!' }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        
        {/* Backdrop glass cover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Modal body Content container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-950 dark:border dark:border-slate-800"
        >
          {/* Close trigger button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-all"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Left section: Large image representation and tag indicator */}
            <div className="relative p-6 bg-slate-50 dark:bg-slate-900/50 flex flex-col justify-center items-center">
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                {product.discount && (
                  <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white uppercase">
                    -{product.discount}% Chegirma
                  </span>
                )}
                {product.isHot && (
                  <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white uppercase">
                    🔥 Hamma olyapti
                  </span>
                )}
              </div>

              <div className="w-full aspect-square max-w-[360px] overflow-hidden rounded-2xl bg-white dark:bg-slate-950 p-2 shadow-sm">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center rounded-xl"
                />
              </div>

              {/* Badges of trust */}
              <div className="mt-6 w-full grid grid-cols-3 gap-2 text-center text-[10px]">
                <div className="flex flex-col items-center p-2 bg-white dark:bg-slate-900 rounded-xl shadow-xs">
                  <Truck className="h-5 w-5 text-indigo-500 mb-1" />
                  <span className="font-bold text-slate-700 dark:text-slate-300">Tezkor yetkazish</span>
                  <span className="text-slate-400">1 kun ichida bepul</span>
                </div>
                <div className="flex flex-col items-center p-2 bg-white dark:bg-slate-900 rounded-xl shadow-xs">
                  <ShieldCheck className="h-5 w-5 text-emerald-500 mb-1" />
                  <span className="font-bold text-slate-700 dark:text-slate-300">1 yillik Kafolat</span>
                  <span className="text-slate-400">100% original</span>
                </div>
                <div className="flex flex-col items-center p-2 bg-white dark:bg-slate-900 rounded-xl shadow-xs">
                  <RotateCcw className="h-5 w-5 text-rose-500 mb-1" />
                  <span className="font-bold text-slate-700 dark:text-slate-300">Xavfsiz xarid</span>
                  <span className="text-slate-400">14 kun qaytarish</span>
                </div>
              </div>
            </div>

            {/* Right section: details, specs and controls */}
            <div className="p-6 md:p-8 flex flex-col h-full overflow-y-auto max-h-[90vh]">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                  {product.brand}
                </span>
                <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white leading-tight">
                  {product.name}
                </h2>

                <div className="mt-2.5 flex items-center gap-3">
                  <div className="flex items-center text-amber-400 gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-200 dark:text-slate-800'
                        }`}
                      />
                    ))}
                    <span className="ml-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">{product.rating}</span>
                  </div>
                  <span className="text-xs text-slate-400">|</span>
                  <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{product.reviewsCount} ta professional munosabat</span>
                </div>
              </div>

              {/* Pricing section with local state */}
              <div className="mt-5 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl">
                {product.originalPrice && (
                  <span className="text-xs line-through text-slate-400 dark:text-slate-500 block">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-950 dark:text-white">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">
                    Omborda bor ({product.stock} ta)
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Tabs for specs vs customer reviews */}
              <div className="mt-6 flex border-b border-slate-100 dark:border-slate-900">
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-2.5 text-xs font-bold uppercase tracking-wider transition-all border-b-2 mr-6 ${
                    activeTab === 'specs'
                      ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  Texnik xarakteristikalar
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`flex items-center gap-1.5 pb-2.5 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
                    activeTab === 'reviews'
                      ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  Xaridorlar fikri ({mockReviews.length})
                </button>
              </div>

              {/* Tab Content render */}
              <div className="mt-4 flex-1">
                {activeTab === 'specs' ? (
                  <div className="space-y-2 text-xs">
                    {Object.entries(product.specs).map(([key, val]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-slate-50 dark:border-slate-900/40">
                        <span className="text-slate-400 font-medium">{key}</span>
                        <span className="text-slate-800 dark:text-slate-200 font-semibold text-right max-w-[70%]">{val ?? 'Tasdiqlanmagan'}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
                    {mockReviews.map((rev, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-100 dark:border-slate-900/50">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                            <BadgeCheck className="h-3.5 w-3.5 text-emerald-500" />
                            {rev.name}
                          </span>
                          <span className="text-[10px] text-slate-400">{rev.date}</span>
                        </div>
                        <div className="mt-1 flex text-amber-400">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current" />
                          ))}
                        </div>
                        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 italic">
                          "{rev.text}"
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quantity management & adding actions */}
              <div className="mt-7 pt-4 border-t border-slate-100 dark:border-slate-900/80 flex flex-col sm:flex-row items-center gap-4">
                
                {/* Quantity Incrementor */}
                <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 p-1">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-2 text-slate-500 hover:text-slate-800 dark:hover:text-white"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-bold text-slate-800 dark:text-slate-100 text-sm">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                    className="p-2 text-slate-500 hover:text-slate-800 dark:hover:text-white"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Confirm additions */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 active:scale-98 transition-all dark:bg-indigo-500 dark:hover:bg-indigo-600"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Savatga solish — {formatPrice(product.price * quantity)}
                </button>

              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
