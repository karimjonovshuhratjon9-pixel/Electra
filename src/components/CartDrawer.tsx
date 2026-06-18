import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, Percent, Tag, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';
import { formatPrice, PROMO_COUPONS } from '../data/products';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: (appliedPromo: string, discountPercent: number) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const finalTotal = subtotal - discountAmount;

  const handleApplyPromo = () => {
    setPromoError('');
    const code = promoCode.trim().toUpperCase();
    if (PROMO_COUPONS[code] !== undefined) {
      setAppliedPromo(code);
      setDiscountPercent(PROMO_COUPONS[code]);
      setPromoCode('');
    } else {
      setPromoError('Ushbu promo-kod mavjud emas yoki muddati o\'tgan!');
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo('');
    setDiscountPercent(0);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
        />

        {/* Sliding Panel sheet */}
        <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="w-screen max-w-md bg-white dark:bg-slate-950 dark:border-l dark:border-slate-800 flex flex-col shadow-2xl h-full"
          >
            {/* Header section */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white">
                <ShoppingBag className="h-5 w-5 text-indigo-500" />
                <h2 className="text-lg font-bold">Sizning Savatingiz</h2>
                <span className="rounded-full bg-indigo-50 dark:bg-indigo-950 px-2.5 py-0.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {cartItems.reduce((acc, current) => acc + current.quantity, 0)} ta
                </span>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-700 dark:hover:text-white transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cart list content scrollable space */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-10">
                  <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-400 mb-4">
                    <ShoppingBag className="h-10 w-10" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">Savat bo'sh!</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-[280px]">
                    Katalogimizdan daxshatli va aqlli robotlar, noutbuklar hamda telefonlarni qo'shing.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-indigo-700 transition-all"
                  >
                    Xarid qilishni boshlash
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <motion.div
                    layout
                    key={item.product.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center gap-4 p-3 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-900/50"
                  >
                    <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-white p-1 border dark:border-slate-800">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover rounded-lg"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate" title={item.product.name}>
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-medium uppercase mt-0.5">{item.product.brand}</p>
                      <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-xs font-black text-slate-900 dark:text-white">
                          {formatPrice(item.product.price)}
                        </span>
                        {item.product.originalPrice && (
                          <span className="text-[10px] line-through text-slate-400">
                            {formatPrice(item.product.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2.5">
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-slate-400 hover:text-rose-500 p-1"
                        title="O'chirish"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>

                      <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-800 p-0.5 bg-white dark:bg-slate-950">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                          className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center font-bold text-xs text-slate-800 dark:text-slate-100">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, Math.min(item.product.stock, item.quantity + 1))}
                          className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Calculations, Promo-codes application & action buttons */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-4">
                
                {/* Promo application block */}
                {!appliedPromo ? (
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => { setPromoCode(e.target.value); setPromoError(''); }}
                        placeholder="PROMO-KOD (Masalan: ROBO2026)"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs uppercase tracking-wider focus:outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 text-slate-950 dark:text-white"
                      />
                      <Tag className="absolute right-3 top-2.5 h-3.5 w-3.5 text-slate-300 pointer-events-none" />
                    </div>
                    <button
                      onClick={handleApplyPromo}
                      className="rounded-xl bg-slate-900 px-4 text-xs font-bold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 transition"
                    >
                      Kiritish
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between rounded-xl bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 text-xs text-emerald-600 dark:text-emerald-400">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <Percent className="h-4 w-4" />
                      Promo-kod faollashdi: <strong>{appliedPromo}</strong> (-{discountPercent}%)
                    </div>
                    <button onClick={handleRemovePromo} className="text-rose-500 hover:underline font-bold text-[10px] uppercase">
                      Bekor qilish
                    </button>
                  </div>
                )}
                {promoError && <p className="text-[10px] text-rose-500 font-semibold">{promoError}</p>}

                {/* Bill breakdown prices */}
                <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex justify-between">
                    <span>Maxsulotlar summasi:</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(subtotal)}</span>
                  </div>
                  {discountPercent > 0 && (
                    <div className="flex justify-between text-rose-500">
                      <span>Promo-kod chegirmasi ({discountPercent}%):</span>
                      <span>-{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Etkazish xizmati:</span>
                    <span className="font-semibold text-emerald-500">Bepul (Mavsumiy aksiya)</span>
                  </div>
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-3 flex justify-between text-sm">
                    <span className="font-bold text-slate-900 dark:text-white">Jami to'lov:</span>
                    <span className="font-black text-indigo-600 dark:text-indigo-400 text-lg">
                      {formatPrice(finalTotal)}
                    </span>
                  </div>
                </div>

                {/* Delivery safe guarantee info icon */}
                <div className="flex items-center gap-2 rounded-lg bg-indigo-500/5 px-3 py-2 text-[10px] text-indigo-500 dark:text-indigo-400">
                  <ShieldCheck className="h-4 w-4 flex-shrink-0" />
                  Maksimal tez va 100% xavfsiz to'lov tizimi Click, Payme orqali integratsiyalangan.
                </div>

                {/* Proceed trigger button */}
                <button
                  onClick={() => onCheckout(appliedPromo, discountPercent)}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-4 text-xs tracking-wider font-extrabold uppercase text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-700 active:scale-98 transition-all dark:bg-indigo-500 dark:hover:bg-indigo-600"
                >
                  Sotib olishni rasmiylashtirish
                  <ArrowRight className="h-4 w-4" />
                </button>

              </div>
            )}
          </motion.div>
        </div>

      </div>
    </AnimatePresence>
  );
}
