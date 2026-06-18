import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  MapPin, 
  CreditCard, 
  ShieldCheck, 
  Smartphone, 
  CheckCircle2, 
  Loader2, 
  Sparkles, 
  Lock, 
  ArrowLeft,
  Calendar
} from 'lucide-react';
import { CartItem, Order, UserProfile } from '../types';
import { formatPrice, UZBEK_CITIES } from '../data/products';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  discountPercent: number;
  promoApplied: string;
  onOrderCompleted: (order: Order, spentAmount: number, acquiredPoints: number) => void;
  userProfile: UserProfile;
}

type CheckoutStep = 'address' | 'payment-method' | 'card-details' | 'verification' | 'success';
type PaymentMethodType = 'click' | 'payme' | 'uzcard' | 'humo' | 'visa' | 'mastercard';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  discountPercent,
  promoApplied,
  onOrderCompleted,
  userProfile,
}: CheckoutModalProps) {
  const [step, setStep] = useState<CheckoutStep>('address');
  const [isLoading, setIsLoading] = useState(false);

  // Address State
  const [fullName, setFullName] = useState(userProfile.fullName || '');
  const [phone, setPhone] = useState(userProfile.phone || '');
  const [city, setCity] = useState(UZBEK_CITIES[0]);
  const [address, setAddress] = useState(userProfile.address || '');

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('click');

  // Card Details State
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState(userProfile.fullName || '');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  // OTP Verification State
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');

  // Final Order Response placeholder
  const [finalOrder, setFinalOrder] = useState<Order | null>(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const finalTotal = subtotal - discountAmount;

  // Formatting utilities for card details
  const formatCardNum = (val: string) => {
    const raw = val.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = raw.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return raw;
    }
  };

  const formatExp = (val: string) => {
    const clean = val.replace(/[^0-9]/g, '');
    if (clean.length >= 2) {
      return `${clean.slice(0, 2)}/${clean.slice(2, 4)}`;
    }
    return clean;
  };

  const handleNextStep = () => {
    if (step === 'address') {
      if (!fullName || !phone || !address) {
        alert('Iltimos, barcha yetkazish manzili ma\'lumotlarini kiriting.');
        return;
      }
      setStep('payment-method');
    } else if (step === 'payment-method') {
      setStep('card-details');
    } else if (step === 'card-details') {
      if (cardNumber.length < 15 || !cardHolder || expiry.length < 5) {
        alert('Iltimos, barcha karta ma\'lumotlarini to\'liq kiriting.');
        return;
      }
      // Open OTP Code confirmation and mock send sms
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setStep('verification');
      }, 1000);
    }
  };

  const handleVerifyOTP = () => {
    if (otpCode !== '2026' && otpCode.length !== 4) {
      setOtpError('Noto\'g\'ri tasdiqlash kodi! Sinab ko\'rish uchun "2026" kiriting.');
      return;
    }

    setIsLoading(true);
    setOtpError('');

    // Simulate Payment completion
    setTimeout(() => {
      setIsLoading(false);
      const generatedId = `ROBO-${Math.floor(1000000 + Math.random() * 9000000)}`;
      const newOrderObj: Order = {
        id: generatedId,
        date: new Date().toLocaleDateString('uz-UZ'),
        items: [...cartItems],
        totalAmount: finalTotal,
        paymentMethod: paymentMethod.toUpperCase(),
        status: 'Kutilmoqda',
        shippingAddress: {
          fullName,
          phone,
          city,
          address,
        }
      };

      const pointsAcquired = Math.round(finalTotal * 0.01 / 100); // 1% points
      setFinalOrder(newOrderObj);
      onOrderCompleted(newOrderObj, finalTotal, pointsAcquired);
      setStep('success');
    }, 1800);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={step === 'success' ? onClose : undefined}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md"
        />

        {/* Modal wrapper structure */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-950 dark:border dark:border-slate-800"
        >
          {/* Header step visual indicators */}
          {step !== 'success' && (
            <div className="border-b border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/20 px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Xaridni Rasmiylashtirish</h3>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                  <span className={step === 'address' ? 'font-bold text-indigo-600 dark:text-indigo-400' : ''}>Manzil</span>
                  <span>→</span>
                  <span className={step === 'payment-method' ? 'font-bold text-indigo-600 dark:text-indigo-400' : ''}>To'lov turi</span>
                  <span>→</span>
                  <span className={step === 'card-details' ? 'font-bold text-indigo-600 dark:text-indigo-400' : ''}>Karta</span>
                  <span>→</span>
                  <span className={step === 'verification' ? 'font-bold text-indigo-600 dark:text-indigo-400' : ''}>SMS Kod</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
          )}

          <div className="p-6">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Loader2 className="h-10 w-10 animate-spin text-indigo-600 dark:text-indigo-400" />
                <p className="mt-4 text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Tranzaksiya xavfsiz kanallar orqali yuklanmoqda...
                </p>
                <p className="text-xs text-slate-400 mt-1">Iltimos, sahifani yopmang.</p>
              </div>
            ) : (
              <>
                {/* STEP 1: Address and Contact information */}
                {step === 'address' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                      <MapPin className="h-5 w-5" />
                      <h4 className="text-xs font-bold uppercase tracking-wider">Yetkazib Berish Manzili</h4>
                    </div>

                    <div className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 mb-1">Mijoz Ism Familiyasi:</label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Shuhratjon Karimjonov"
                          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs focus:outline-none focus:border-indigo-500 dark:border-slate-850 dark:bg-slate-900 text-slate-950 dark:text-white font-medium"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1">Telefon raqam:</label>
                          <div className="relative">
                            <Smartphone className="absolute left-3 top-3 h-4 w-4 text-slate-300 pointer-events-none" />
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+998 90 123 45 67"
                              className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2.5 text-xs focus:outline-none focus:border-indigo-500 dark:border-slate-850 dark:bg-slate-900 text-slate-950 dark:text-white font-medium"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1">Viloyat / Shahar:</label>
                          <select
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs focus:outline-none focus:border-indigo-500 dark:border-slate-850 dark:bg-slate-900 text-slate-950 dark:text-white font-medium"
                          >
                            {UZBEK_CITIES.map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 mb-1">Aniq tuman, ko'cha va uy raqami:</label>
                        <textarea
                          rows={2}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Chilonzor tumani, Bunyodkor ko'chasi, 15-bino, 42-xonadon"
                          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs focus:outline-none focus:border-indigo-500 dark:border-slate-850 dark:bg-slate-900 text-slate-950 dark:text-white font-medium"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-900/70 flex justify-between items-center">
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase font-semibold">Umumiy to'lov miqdori</span>
                        <span className="text-base font-extrabold text-indigo-600 dark:text-indigo-400">{formatPrice(finalTotal)}</span>
                      </div>
                      <button
                        onClick={handleNextStep}
                        className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-indigo-700 active:scale-95 transition-all dark:bg-indigo-500 dark:hover:bg-indigo-600"
                      >
                        Davom etish
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Select Uzbekistan and Global Payment Gateway */}
                {step === 'payment-method' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                      <CreditCard className="h-5 w-5" />
                      <h4 className="text-xs font-bold uppercase tracking-wider">To'lov Tizimini Tanlang</h4>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* Click */}
                      <button
                        onClick={() => setPaymentMethod('click')}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                          paymentMethod === 'click'
                            ? 'border-indigo-500 bg-indigo-500/5 ring-1 ring-indigo-500'
                            : 'border-slate-100 hover:border-slate-200 dark:border-slate-900'
                        }`}
                      >
                        <div className="h-8 w-16 flex items-center justify-center font-black text-indigo-605 text-lg italic bg-slate-100 dark:bg-slate-900 rounded px-2">
                          CLICK
                        </div>
                        <span className="text-[10px] mt-2 font-bold text-slate-700 dark:text-slate-300">CLICK o'zbek to'lovi</span>
                      </button>

                      {/* Payme */}
                      <button
                        onClick={() => setPaymentMethod('payme')}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                          paymentMethod === 'payme'
                            ? 'border-cyan-500 bg-cyan-500/5 ring-1 ring-cyan-500'
                            : 'border-slate-100 hover:border-slate-200 dark:border-slate-900'
                        }`}
                      >
                        <div className="h-8 w-16 flex items-center justify-center font-black text-cyan-600 text-lg italic bg-slate-100 dark:bg-slate-900 rounded px-2">
                          payme
                        </div>
                        <span className="text-[10px] mt-2 font-bold text-slate-700 dark:text-slate-300">Payme elektron hamyon</span>
                      </button>

                      {/* Uzcard */}
                      <button
                        onClick={() => setPaymentMethod('uzcard')}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                          paymentMethod === 'uzcard'
                            ? 'border-indigo-600 bg-indigo-650/5 ring-1 ring-indigo-600'
                            : 'border-slate-100 hover:border-slate-200 dark:border-slate-900'
                        }`}
                      >
                        <div className="h-8 w-16 flex items-center justify-center font-bold text-blue-800 text-xs tracking-wider bg-slate-100 dark:bg-slate-900 rounded px-1">
                          UZCARD
                        </div>
                        <span className="text-[10px] mt-2 font-bold text-slate-700 dark:text-slate-300">Milliy UZCARD kartalari</span>
                      </button>

                      {/* Humo */}
                      <button
                        onClick={() => setPaymentMethod('humo')}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                          paymentMethod === 'humo'
                            ? 'border-orange-500 bg-orange-500/5 ring-1 ring-orange-500'
                            : 'border-slate-100 hover:border-slate-200 dark:border-slate-900'
                        }`}
                      >
                        <div className="h-8 w-16 flex items-center justify-center font-extrabold text-orange-600 text-sm tracking-widest bg-slate-100 dark:bg-slate-900 rounded px-2">
                          HUMO
                        </div>
                        <span className="text-[10px] mt-2 font-bold text-slate-700 dark:text-slate-300">Milliy HUMO kartalari</span>
                      </button>

                      {/* Visa */}
                      <button
                        onClick={() => setPaymentMethod('visa')}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                          paymentMethod === 'visa'
                            ? 'border-blue-700 bg-blue-700/5 ring-1 ring-blue-700'
                            : 'border-slate-100 hover:border-slate-200 dark:border-slate-900'
                        }`}
                      >
                        <span className="h-8 font-black text-blue-900 dark:text-blue-100 text-xl tracking-wider select-none">VISA</span>
                        <span className="text-[10px] mt-2 font-bold text-slate-700 dark:text-slate-300">Visa International</span>
                      </button>

                      {/* Mastercard */}
                      <button
                        onClick={() => setPaymentMethod('mastercard')}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                          paymentMethod === 'mastercard'
                            ? 'border-red-500 bg-red-500/5 ring-1 ring-red-500'
                            : 'border-slate-100 hover:border-slate-200 dark:border-slate-900'
                        }`}
                      >
                        <span className="h-8 font-extrabold text-red-500 text-lg tracking-tight select-none">Mastercard</span>
                        <span className="text-[10px] mt-2 font-bold text-slate-700 dark:text-slate-300">Mastercard Worldwide</span>
                      </button>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-900/70 flex justify-between items-center">
                      <button
                        onClick={() => setStep('address')}
                        className="flex items-center gap-1.2 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-700"
                      >
                        <ArrowLeft className="h-4 w-4" /> Manzilga qaytish
                      </button>
                      <button
                        onClick={handleNextStep}
                        className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-indigo-700 active:scale-95 transition-all dark:bg-indigo-500 dark:hover:bg-indigo-600"
                      >
                        Karta kiritishga o'tish
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: Enter Card Details */}
                {step === 'card-details' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                      <Lock className="h-5 w-5" />
                      <h4 className="text-xs font-bold uppercase tracking-wider">Karta Ma'lumotlarini Kiriting</h4>
                    </div>

                    {/* Deluxe CSS Card preview container */}
                    <div className="relative overflow-hidden w-full h-44 rounded-2xl p-5 text-white bg-gradient-to-br from-indigo-700 via-purple-700 to-indigo-950 flex flex-col justify-between shadow-xl">
                      <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 pointer-events-none" />
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] tracking-widest uppercase font-bold text-indigo-200">
                          {paymentMethod.toUpperCase()} KAFOLATI
                        </span>
                        <svg className="h-8 w-12 text-indigo-300 opacity-60" fill="currentColor" viewBox="0 0 24 24">
                          <rect width="20" height="12" x="2" y="6" rx="2" />
                          <path d="M12 12h.01M16 12h.01M12 16h.01M16 16h.01" />
                        </svg>
                      </div>

                      <div className="text-base tracking-widest font-mono font-medium py-3">
                        {cardNumber ? cardNumber : '•••• •••• •••• ••••'}
                      </div>

                      <div className="flex justify-between items-end">
                        <div>
                          <span className="block text-[8px] uppercase tracking-wider text-indigo-300">Karta egasi</span>
                          <span className="text-xs font-bold uppercase font-sans truncate max-w-[200px] block">
                            {cardHolder ? cardHolder : 'Karimjonov Shuhratjon'}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[8px] uppercase tracking-wider text-indigo-300">Muddati</span>
                          <span className="text-xs font-bold font-mono">
                            {expiry ? expiry : 'MM/YY'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 mb-1">Karta raqami (16 xonali):</label>
                        <input
                          type="text"
                          value={cardNumber}
                          maxLength={19}
                          onChange={(e) => setCardNumber(formatCardNum(e.target.value))}
                          placeholder="8600 1234 5678 9012"
                          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-950 dark:text-white font-mono focus:outline-none focus:border-indigo-500 dark:border-slate-850 dark:bg-slate-900"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1">Amal qilish muddati:</label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-3 h-4 w-4 text-slate-300 pointer-events-none" />
                            <input
                              type="text"
                              value={expiry}
                              maxLength={5}
                              onChange={(e) => setExpiry(formatExp(e.target.value))}
                              placeholder="12/28"
                              className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2.5 text-xs text-slate-950 dark:text-white font-mono focus:outline-none focus:border-indigo-500 dark:border-slate-850 dark:bg-slate-900"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1">CVV / CVV2 (orqa kod):</label>
                          <input
                            type="password"
                            value={cvv}
                            maxLength={3}
                            onChange={(e) => setCvv(e.target.value.replace(/[^0-9]/g, ''))}
                            placeholder="***"
                            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-950 dark:text-white font-mono focus:outline-none focus:border-indigo-500 dark:border-slate-850 dark:bg-slate-900"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 mb-1">Ism va familiya (Karta ustidagi):</label>
                        <input
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          placeholder="SHUHRATJON KARIMJONOV"
                          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-950 dark:text-white uppercase focus:outline-none focus:border-indigo-500 dark:border-slate-850 dark:bg-slate-900"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-900/70 flex justify-between items-center">
                      <button
                        onClick={() => setStep('payment-method')}
                        className="flex items-center gap-1.2 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-700"
                      >
                        <ArrowLeft className="h-4 w-4" /> To'lov shartiga qaytish
                      </button>
                      <button
                        onClick={handleNextStep}
                        className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-indigo-700 active:scale-95 transition-all dark:bg-indigo-500 dark:hover:bg-indigo-600"
                      >
                        To'lash / SMS kod olish
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 4: SMS OTP Verification */}
                {step === 'verification' && (
                  <div className="space-y-4 py-4 text-center">
                    <div className="mx-auto h-12 w-12 bg-indigo-55/10 text-indigo-600 rounded-full flex items-center justify-center dark:bg-indigo-950">
                      <ShieldCheck className="h-7 w-7 animate-pulse" />
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">Xavfsiz Tranzaksiyani Tasdiqlash</h4>
                      <p className="text-xs text-slate-400 max-w-sm mx-auto">
                        Kartangizga bog'langan {phone} hamyoniga 4 ta xonali maxfiy tasdiqlash kodi yuborildi.
                      </p>
                    </div>

                    <div className="max-w-xs mx-auto py-2">
                      <input
                        type="text"
                        maxLength={4}
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="Tasdiqlash kodi"
                        className="w-full text-center rounded-2xl border-2 border-dashed border-indigo-200 px-4 py-3 text-lg font-black tracking-widest text-slate-950 dark:text-white focus:outline-none focus:border-indigo-500 dark:border-slate-850 dark:bg-slate-900"
                      />
                      <p className="text-[10px] text-slate-450 mt-1.5 font-medium italic">
                        Tahrirlash / Simulyatsiya sinovi uchun kod: <strong className="text-indigo-600">2026</strong>
                      </p>
                      {otpError && <p className="text-xs text-rose-500 font-bold mt-2">{otpError}</p>}
                    </div>

                    <button
                      onClick={handleVerifyOTP}
                      className="w-full max-w-xs rounded-xl bg-indigo-600 py-3 text-xs tracking-widest font-extrabold uppercase text-white hover:bg-indigo-700 transition"
                    >
                      Kodni tasdiqlash
                    </button>
                  </div>
                )}

                {/* STEP 5: Success screen presentation page */}
                {step === 'success' && finalOrder && (
                  <div className="text-center py-6 space-y-5">
                    <div className="mx-auto h-16 w-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center dark:bg-emerald-950">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>

                    <div className="space-y-1">
                      <span className="flex items-center justify-center gap-1.5 text-xs text-emerald-500 font-bold uppercase">
                        <Sparkles className="h-4 w-4 animate-spin" />
                        Xarid muvaffaqiyatli amalga oshirildi!
                      </span>
                      <h3 className="text-xl font-bold text-slate-950 dark:text-white">Buyurtmangiz Rasmiylashtirildi!</h3>
                      <p className="text-xs text-slate-400 max-w-md mx-auto">
                        Hurmatli {finalOrder.shippingAddress.fullName}, buyurtmangiz tsexga tayyorlashga topshirildi. Operatorimiz tez orada telefoningizga ({finalOrder.shippingAddress.phone}) bog'lanadi.
                      </p>
                    </div>

                    {/* Receipt breakdown summary card */}
                    <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-900 rounded-2xl p-4.5 text-left text-xs max-w-sm mx-auto space-y-2">
                      <div className="flex justify-between font-semibold">
                        <span className="text-slate-400">Treking raqami (ID):</span>
                        <span className="text-indigo-600 dark:text-indigo-400 font-bold">{finalOrder.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">To'lov usuli:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{finalOrder.paymentMethod}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Yetkazish muddati:</span>
                        <span className="font-bold text-emerald-500">Bugun / 24 soat kuryer</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Manzil:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200 text-right truncate max-w-[200px]">{finalOrder.shippingAddress.city}, {finalOrder.shippingAddress.address}</span>
                      </div>
                      <div className="border-t border-slate-200 dark:border-slate-800 pt-2 flex justify-between font-bold text-sm">
                        <span className="text-slate-900 dark:text-white">To'langan jami:</span>
                        <span className="text-indigo-650 dark:text-indigo-400">{formatPrice(finalOrder.totalAmount)}</span>
                      </div>
                    </div>

                    <button
                      onClick={onClose}
                      className="w-full max-w-xs rounded-xl bg-slate-950 py-3 text-xs tracking-wider font-bold uppercase text-white hover:bg-slate-900 dark:bg-indigo-600 dark:hover:bg-indigo-700 transition"
                    >
                      Katalogga qaytish
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
