import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Wallet, 
  Award, 
  Clock, 
  CreditCard, 
  MapPin, 
  Settings, 
  Plus, 
  Trash2, 
  Compass, 
  CheckCircle2, 
  Sparkles,
  RefreshCw,
  Gift
} from 'lucide-react';
import { UserProfile, Order } from '../types';
import { formatPrice } from '../data/products';

interface ProfileCabinetProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  orders: Order[];
  onUpdateProfile: (updated: UserProfile) => void;
}

export default function ProfileCabinet({
  isOpen,
  onClose,
  userProfile,
  orders,
  onUpdateProfile,
}: ProfileCabinetProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'history' | 'cards' | 'settings'>('dashboard');
  
  // Profile inputs state
  const [fullName, setFullName] = useState(userProfile.fullName);
  const [phone, setPhone] = useState(userProfile.phone);
  const [email, setEmail] = useState(userProfile.email);
  const [address, setAddress] = useState(userProfile.address);

  // New card model inputs
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardType, setNewCardType] = useState<'click' | 'payme' | 'uzcard' | 'humo' | 'visa'>('uzcard');
  const [newCardNumber, setNewCardNumber] = useState('');
  const [newCardExpiry, setNewCardExpiry] = useState('');

  const [topUpAmount, setTopUpAmount] = useState('');
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);

  const handleSaveSettings = () => {
    onUpdateProfile({
      ...userProfile,
      fullName,
      phone,
      email,
      address,
    });
    alert('Shaxsiy ma\'lumotlar muvaffaqiyatli saqlandi!');
  };

  const handleAddCard = () => {
    if (newCardNumber.length < 16) {
      alert('Karta raqami to\'liq bo\'lishi kerak!');
      return;
    }
    const updatedCards = [...userProfile.savedCards, {
      id: `card-${Date.now()}`,
      type: newCardType,
      cardNumber: newCardNumber.replace(/(\d{4})/g, '$1 ').trim(),
      holder: userProfile.fullName.toUpperCase(),
      expiry: newCardExpiry || '12/29'
    }];
    onUpdateProfile({ ...userProfile, savedCards: updatedCards });
    setNewCardNumber('');
    setNewCardExpiry('');
    setIsAddingCard(false);
  };

  const handleDeleteCard = (cardId: string) => {
    const updated = userProfile.savedCards.filter(c => c.id !== cardId);
    onUpdateProfile({ ...userProfile, savedCards: updated });
  };

  const handleTopUp = () => {
    const parsed = parseInt(topUpAmount);
    if (!parsed || parsed <= 0) return;
    onUpdateProfile({
      ...userProfile,
      balance: userProfile.balance + parsed,
    });
    setTopUpAmount('');
    setIsTopUpOpen(false);
    alert(`${formatPrice(parsed)} balansingizga muvaffaqiyatli qo'shildi!`);
  };

  if (!isOpen) return null;

  const totalSpent = orders.reduce((sum, current) => sum + current.totalAmount, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left column sidebar for profile summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="overflow-hidden rounded-3xl bg-white border border-slate-200 p-6 text-center dark:bg-slate-900 dark:border-slate-800 shadow-sm relative group">
            {/* Visual background gradient blur element */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
            
            <div className="mx-auto mt-4 h-20 w-20 rounded-2xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-black text-2xl uppercase border-2 border-indigo-100 dark:border-indigo-900 shadow-inner">
              {userProfile.fullName ? userProfile.fullName.charAt(0) : 'E'}
            </div>

            <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white truncate">
              {userProfile.fullName || 'Hurmatli Mehmon'}
            </h3>
            <p className="text-[11px] text-slate-400 font-medium">{userProfile.phone || '+998'}</p>

            {/* Bronze/Gold Status Card details loyalty tier */}
            <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border dark:border-slate-800 text-left space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400 flex items-center gap-1.5 uppercase tracking-wider font-bold">
                  <Award className="h-4 w-4 text-indigo-500" /> STATUS REYTINQI
                </span>
                <span className="font-extrabold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                  {userProfile.loyaltyPoints > 200 ? 'OLTIN' : 'KUMUSH (BRONZA)'}
                </span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (userProfile.loyaltyPoints / 500) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span>{userProfile.loyaltyPoints} ball to'plandi</span>
                <span>Katta sovrinlar yaqin</span>
              </div>
            </div>

            {/* Simulated Balance with Add action */}
            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/70 text-left">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Tizim Balansingiz:</span>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-lg font-black text-slate-900 dark:text-white">
                  {formatPrice(userProfile.balance)}
                </span>
                <button
                  onClick={() => setIsTopUpOpen(true)}
                  className="rounded-lg bg-indigo-50 text-indigo-600 px-2.5 py-1 text-[10px] font-bold hover:bg-indigo-600 hover:text-white transition-all dark:bg-indigo-950/40 dark:text-indigo-400"
                >
                  To'ldirish +
                </button>
              </div>
            </div>
          </div>

          {/* Vertical Menu controllers */}
          <div className="rounded-3xl bg-white border border-slate-200 p-2.5 dark:bg-slate-900 dark:border-slate-800 shadow-sm space-y-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-xs font-bold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10 bg-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-950'
              }`}
            >
              <Compass className="h-4 w-4" /> Boshqaruv paneli
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-xs font-bold transition-all ${
                activeTab === 'history'
                  ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10 bg-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-950'
              }`}
            >
              <Clock className="h-4 w-4" /> Buyurtmalar tarixi ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('cards')}
              className={`w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-xs font-bold transition-all ${
                activeTab === 'cards'
                  ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10 bg-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-950'
              }`}
            >
              <CreditCard className="h-4 w-4" /> Saqlangan kartalar ({userProfile.savedCards.length})
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-xs font-bold transition-all ${
                activeTab === 'settings'
                  ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10 bg-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-950'
              }`}
            >
              <Settings className="h-4 w-4" /> Profil ma'lumotlari
            </button>

            {/* Back action */}
            <button
              onClick={onClose}
              className="w-full flex items-center justify-center gap-2 mt-4 rounded-xl border border-dashed border-slate-200 p-2.5 text-[10px] uppercase font-bold text-slate-400 hover:text-indigo-600 cursor-pointer dark:border-slate-800"
            >
              Katalogga qaytish
            </button>
          </div>
        </div>

        {/* Right column: content tabs wrapper */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Top Up Overlay modal */}
          {isTopUpOpen && (
            <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-5 flex flex-col sm:flex-row items-center gap-4 justify-between animate-fade-in shadow-inner">
              <div className="flex gap-3 items-center text-emerald-600 dark:text-emerald-400">
                <Wallet className="h-8 w-8 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider">Demoviy Balansingizni To'ldiring!</h4>
                  <p className="text-[11px] opacity-80 mt-0.5">Xaridlarni rasmiylashtirish va sinash uchun virtual so'm kiriting.</p>
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <input
                  type="number"
                  value={topUpAmount}
                  onChange={(e) => setTopUpAmount(e.target.value)}
                  placeholder="Summa, UZS"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                />
                <button
                  onClick={handleTopUp}
                  className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-600 transition"
                >
                  To'ldirish
                </button>
                <button
                  onClick={() => setIsTopUpOpen(false)}
                  className="rounded-xl bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-200 px-3 text-xs"
                >
                  Yopish
                </button>
              </div>
            </div>
          )}

          {/* TAB 1: Dashboard with dynamic widgets */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Dynamic stats list widgets bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-slate-200 p-5 bg-white dark:bg-slate-900 dark:border-slate-800 shadow-xs flex items-center gap-4">
                  <div className="rounded-xl p-3 bg-indigo-50 dark:bg-indigo-950 text-indigo-500">
                    <Wallet className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Barcha Xaridlar:</span>
                    <span className="text-base font-extrabold text-slate-950 dark:text-white">{formatPrice(totalSpent)}</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-5 bg-white dark:bg-slate-900 dark:border-slate-800 shadow-xs flex items-center gap-4">
                  <div className="rounded-xl p-3 bg-emerald-50 dark:bg-emerald-950 text-emerald-500">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Buyurtmalar soni:</span>
                    <span className="text-base font-extrabold text-slate-950 dark:text-white">{orders.length} ta yetkazilgan</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-5 bg-white dark:bg-slate-900 dark:border-slate-800 shadow-xs flex items-center gap-4">
                  <div className="rounded-xl p-3 bg-rose-50 dark:bg-rose-950 text-rose-500">
                    <Gift className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Yaroqli kupon kodi:</span>
                    <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded uppercase">ROBO2026</span>
                  </div>
                </div>
              </div>

              {/* Recent Orders Overview */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:bg-slate-900 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Oxirgi Joylashtirilgan Buyurtma</h4>
                  <span className="text-xs text-indigo-650 dark:text-indigo-400 font-semibold hover:underline cursor-pointer" onClick={() => setActiveTab('history')}>
                    Barchasini ko'rish
                  </span>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-10">
                    <p className="text-xs text-slate-400">Hozircha hech qanday buyurtma amalga oshirilmagan.</p>
                  </div>
                ) : (
                  (() => {
                    const lastOrder = orders[orders.length - 1];
                    return (
                      <div className="p-4 border border-indigo-100 rounded-2xl dark:border-indigo-900 bg-slate-50/50 dark:bg-slate-950/20 text-xs text-slate-700 dark:text-slate-300 space-y-3">
                        <div className="flex justify-between font-bold">
                          <span>Buyurtma ID: <span className="text-indigo-600">{lastOrder.id}</span></span>
                          <span className="text-emerald-500">Holati: {lastOrder.status}</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Sana: {lastOrder.date}</span>
                          <span>Summa: <strong className="text-slate-905 dark:text-white">{formatPrice(lastOrder.totalAmount)}</strong></span>
                        </div>
                        <div className="border-t border-slate-200 dark:border-slate-800/80 pt-2.5">
                          <p className="font-semibold mb-1 text-[10px] uppercase text-slate-400">Savat tarkibi:</p>
                          <div className="space-y-1">
                            {lastOrder.items.map((it) => (
                              <div key={it.product.id} className="flex justify-between text-[11px]">
                                <span className="truncate max-w-[280px] font-medium">{it.product.name}</span>
                                <span className="text-slate-400 font-mono">{it.quantity} x {formatPrice(it.product.price)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()
                )}
              </div>

              {/* Dynamic System Instructions checklist box */}
              <div className="rounded-2xl border border-emerald-500/15 bg-emerald-500/5 p-6 space-y-3 dark:border-emerald-500/10">
                <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
                  <Sparkles className="h-4 w-4" /> INTERNET DO'KON MAQOMI VA INTEGRATSIYALAR
                </h4>
                <p className="text-xs text-emerald-700 dark:text-emerald-400/90 leading-relaxed">
                  Tizimda Click, Payme elektron hamyonlari orqali, shuningdek milliy Humo va Uzcard hamda Visa va Mastercard xalqaro tizimlari integratsiyalangan. Siz shaxsiy profilingizni to'liq yangilashingiz, xaritada yetkazib berish koordinatalarini tanlashingiz va loyalty reyting ballarini to'plashingiz mumkin.
                </p>
              </div>

            </div>
          )}

          {/* TAB 2: Order History List */}
          {activeTab === 'history' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:bg-slate-900 dark:border-slate-800 shadow-sm space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-indigo-500" /> Barcha Cheklar va Buyurtmalar Royxati
              </h4>

              {orders.length === 0 ? (
                <div className="text-center py-16 text-slate-400 text-xs">
                  Siz hali sotib olishni amalga oshirmadingiz.
                </div>
              ) : (
                <div className="space-y-5">
                  {orders.map((ord, idx) => (
                    <div 
                      key={ord.id} 
                      className="border border-slate-200 rounded-3xl p-5 dark:border-slate-850 bg-slate-50/20 space-y-3 text-xs"
                    >
                      <div className="flex flex-col sm:flex-row justify-between gap-2 border-b border-slate-100 dark:border-slate-900 pb-2.5">
                        <div>
                          <span className="font-extrabold text-slate-950 dark:text-white">Buyurtma ID: <span className="text-indigo-650 dark:text-indigo-400">{ord.id}</span></span>
                          <p className="text-[10px] text-slate-400 font-medium mt-0.5">Sana: {ord.date} • To'landi via {ord.paymentMethod}</p>
                        </div>
                        <div className="sm:text-right">
                          <span className="rounded-full bg-indigo-50 text-indigo-600 px-3 py-1 font-bold text-[10px] dark:bg-indigo-950/40 dark:text-indigo-400 uppercase">
                            ⚙️ {ord.status}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 py-1">
                        {ord.items.map((it) => (
                          <div key={it.product.id} className="flex justify-between items-center text-[11px] text-slate-700 dark:text-slate-300">
                            <span className="truncate max-w-[320px] font-medium">{it.product.name}</span>
                            <span className="font-mono text-slate-400">{it.quantity} x {formatPrice(it.product.price)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-slate-100 dark:border-slate-900/60 pt-2.5 flex justify-between font-black text-sm">
                        <span className="text-slate-900 dark:text-white">Jami summa:</span>
                        <span className="text-indigo-600 dark:text-indigo-400 text-base">{formatPrice(ord.totalAmount)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Saved Credit Cards list + creation form */}
          {activeTab === 'cards' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:bg-slate-900 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4 text-indigo-500" /> To'lov Kartalari Portfeli
                </h4>
                <button
                  onClick={() => setIsAddingCard(!isAddingCard)}
                  className="rounded-xl bg-slate-900 px-3 py-1.5 text-[10px] font-bold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 uppercase"
                >
                  {isAddingCard ? "Yopish" : "Karta qo'shish +"}
                </button>
              </div>

              {/* Add card form overlay */}
              {isAddingCard && (
                <div className="p-5 border border-dashed border-indigo-200 rounded-3xl dark:border-indigo-900 bg-indigo-500/5 space-y-4">
                  <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Yangi Virtual Karta Bog'lash</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1">Turi:</label>
                      <select 
                        value={newCardType} 
                        onChange={(e: any) => setNewCardType(e.target.value)}
                        className="w-full px-2.5 py-2 border rounded-xl dark:bg-slate-900 dark:border-slate-850 text-slate-950 dark:text-white"
                      >
                        <option value="uzcard">UZCARD</option>
                        <option value="humo">HUMO</option>
                        <option value="click">CLICK CARD</option>
                        <option value="payme">PAYME WALLET</option>
                        <option value="visa">VISA</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1">Karta raqami (16 xonali):</label>
                      <input 
                        type="text" 
                        maxLength={16}
                        value={newCardNumber}
                        onChange={(e) => setNewCardNumber(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="8600123456789012"
                        className="w-full px-2.5 py-2 border rounded-xl dark:bg-slate-900 dark:border-slate-850 font-mono text-slate-950 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1">Muddati (MM/YY):</label>
                      <input 
                        type="text" 
                        maxLength={5}
                        value={newCardExpiry}
                        onChange={(e) => setNewCardExpiry(e.target.value)}
                        placeholder="12/29"
                        className="w-full px-2.5 py-2 border rounded-xl dark:bg-slate-900 dark:border-slate-850 font-mono text-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleAddCard}
                    className="rounded-xl bg-indigo-650 hover:bg-indigo-700 text-xs text-white font-bold px-4 py-2 bg-indigo-600"
                  >
                    Tizimga bog'lash
                  </button>
                </div>
              )}

              {/* Cards layout showcase */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {userProfile.savedCards.map((card) => (
                  <div 
                    key={card.id} 
                    className="relative overflow-hidden h-36 rounded-2xl p-4.5 text-white bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 flex flex-col justify-between shadow-md border border-slate-800"
                  >
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold tracking-widest text-indigo-300 uppercase">{card.type} CARD</span>
                      <button 
                        onClick={() => handleDeleteCard(card.id)}
                        className="text-slate-400 hover:text-rose-500 hover:scale-105"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    </div>

                    <div className="text-sm font-mono font-bold tracking-widest">{card.cardNumber}</div>

                    <div className="flex justify-between text-[10px]">
                      <div>
                        <span className="block opacity-40">EGASI</span>
                        <span className="uppercase font-semibold tracking-wide truncate max-w-[150px] block">{card.holder}</span>
                      </div>
                      <div>
                        <span className="block opacity-40">MUDDATI</span>
                        <span className="font-semibold">{card.expiry}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Profile Settings Contacts form */}
          {activeTab === 'settings' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:bg-slate-900 dark:border-slate-800 shadow-sm space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Settings className="h-4 w-4 text-indigo-500" /> Profil Aloqa Ma'lumotlarini Tahrirlash
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div>
                  <label className="block text-slate-500 mb-1">Toliq Ism Familiyangiz:</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2.5 border rounded-xl dark:bg-slate-950 dark:border-slate-850 text-slate-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 mb-1">Tizimli Telefon raqam:</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2.5 border rounded-xl dark:bg-slate-950 dark:border-slate-850 text-slate-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 mb-1">E-pochta manzili (Email):</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 border rounded-xl dark:bg-slate-950 dark:border-slate-850 text-slate-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 mb-1">Doimiy yetkazish manzili:</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2.5 border rounded-xl dark:bg-slate-950 dark:border-slate-850 text-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <button
                onClick={handleSaveSettings}
                className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-black text-white px-5 py-3 transition shadow-md"
              >
                Tahrirlarni saqlash
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
