import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  Grid, 
  Bot, 
  Laptop, 
  Smartphone, 
  Keyboard as KeyboardIcon, 
  MousePointer, 
  Tablet, 
  Percent, 
  SlidersHorizontal,
  ChevronDown,
  ShoppingBag
} from 'lucide-react';

import { Product, CartItem, Order, UserProfile, CategoryCode } from './types';
import { generateProducts, formatPrice, CATEGORY_LABELS, CATEGORY_DESCS } from './data/products';

import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import ProfileCabinet from './components/ProfileCabinet';

// Default User Profile loaded on startup
const DEFAULT_PROFILE: UserProfile = {
  fullName: 'Shuhratjon Karimjonov',
  phone: '+998 90 998 12 40',
  email: 'karimjonovshuhratjon9@gmail.com',
  address: 'Toshkent sh., Chilonzor tumani, Bunyodkor ko\'chasi, 24-bino',
  balance: 35000000, // 35 Million virtual soums
  loyaltyPoints: 150,
  couponCode: 'ROBO2026',
  savedCards: [
    {
      id: 'c-pre-1',
      type: 'uzcard',
      cardNumber: '8600 9876 5432 1010',
      holder: 'SHUHRATJON KARIMJONOV',
      expiry: '12/28',
    },
    {
      id: 'c-pre-2',
      type: 'click',
      cardNumber: '9860 0101 2233 4400',
      holder: 'SHUHRATJON KARIMJONOV',
      expiry: '06/29',
    }
  ]
};

export default function App() {
  // Generate our massive catalog of exactly 1024 high fidelity items
  const allProducts = useMemo(() => generateProducts(), []);

  // Theme & Layout state
  const [bgTheme, setBgTheme] = useState<'dark' | 'white' | 'yellow' | 'blue'>(() => {
    const saved = localStorage.getItem('robo_bg_theme');
    if (saved && ['dark', 'white', 'yellow', 'blue'].includes(saved)) {
      return saved as any;
    }
    const savedDark = localStorage.getItem('robo_theme');
    return savedDark === 'dark' ? 'dark' : 'white';
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(bgTheme === 'dark');

  // User details & Orders states sync
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('robo_profile');
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('robo_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Navigation / active modules state
  const [isCabinetActive, setIsCabinetActive] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<CategoryCode | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtering states
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(50000000); // 50 million Max
  const [sortBy, setSortBy] = useState<'rating' | 'price-asc' | 'price-desc'>('rating');

  // Shopping cart system state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Detail Modal & checkout wizards states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutPromo, setCheckoutPromo] = useState('');
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24; // 24 Products per page is beautiful

  // Synchronize dynamic states in localStorage
  useEffect(() => {
    localStorage.setItem('robo_bg_theme', bgTheme);
    localStorage.setItem('robo_theme', bgTheme === 'dark' ? 'dark' : 'light');
    setIsDarkMode(bgTheme === 'dark');
    if (bgTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [bgTheme]);

  useEffect(() => {
    localStorage.setItem('robo_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('robo_orders', JSON.stringify(orders));
  }, [orders]);

  // Dynamic lists of unique Brands appearing in active Category to feed the checklist filter
  const availableBrands = useMemo(() => {
    const brandsSet = new Set<string>();
    allProducts.forEach(p => {
      if (currentCategory === 'all' || p.category === currentCategory) {
        brandsSet.add(p.brand);
      }
    });
    return Array.from(brandsSet).sort();
  }, [allProducts, currentCategory]);

  // Reset page and brand when category changes
  const handleSelectCategory = (category: CategoryCode | 'all') => {
    setCurrentCategory(category);
    setSelectedBrand('all');
    setCurrentPage(1);
    setIsCabinetActive(false); // Close Cabinet to show products
  };

  // Perform massive search & filter algorithm programmatically across 1000+ items
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // 1. Category Filter Choice
    if (currentCategory !== 'all') {
      result = result.filter(p => p.category === currentCategory);
    }

    // 2. Text Search Match
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        p => p.name.toLowerCase().includes(q) || 
             p.brand.toLowerCase().includes(q) || 
             p.description.toLowerCase().includes(q)
      );
    }

    // 3. Brand Picker Filter
    if (selectedBrand !== 'all') {
      result = result.filter(p => p.brand === selectedBrand);
    }

    // 4. Slide Price boundaries
    result = result.filter(p => p.price >= minPrice && p.price <= maxPrice);

    // 5. Sort Algorithms
    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [allProducts, currentCategory, searchQuery, selectedBrand, minPrice, maxPrice, sortBy]);

  // Paginated partition view
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prevItems => {
      const existingIdx = prevItems.findIndex(i => i.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prevItems];
        updated[existingIdx].quantity = Math.min(product.stock, updated[existingIdx].quantity + quantity);
        return updated;
      }
      return [...prevItems, { product, quantity }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    setCartItems(prev => prev.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  // Checkout launcher from Drawer Sheet
  const handleCheckoutLaunch = (appliedPromo: string, discountPercent: number) => {
    setCheckoutPromo(appliedPromo);
    setCheckoutDiscount(discountPercent);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Checkout complete callback
  const handleOrderCompleted = (newOrder: Order, spentAmount: number, acquiredPoints: number) => {
    setOrders(prev => [...prev, newOrder]);
    
    // Deduct user balance and add loyalty points
    setUserProfile(prev => ({
      ...prev,
      balance: Math.max(0, prev.balance - spentAmount),
      loyaltyPoints: prev.loyaltyPoints + acquiredPoints,
    }));

    // Reset shopping cart items list
    setCartItems([]);
  };

  const handleResetFilters = () => {
    setSelectedBrand('all');
    setMinPrice(0);
    setMaxPrice(50000000);
    setSortBy('rating');
    setSearchQuery('');
  };

  const getThemeBackgroundClass = () => {
    switch (bgTheme) {
      case 'white':
        return 'bg-white text-zinc-900';
      case 'yellow':
        return 'bg-[#FEF08A] text-zinc-900';
      case 'blue':
        return 'bg-[#BAE6FD] text-zinc-900';
      case 'dark':
      default:
        return 'bg-[#0A0A0A] text-zinc-100 dark';
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-250 font-sans ${getThemeBackgroundClass()}`}>
      
      {/* 1. Universal sticky header Navbar */}
      <Navbar
        currentCategory={currentCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={(q) => { setSearchQuery(q); setCurrentPage(1); setIsCabinetActive(false); }}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCabinet={() => setIsCabinetActive(!isCabinetActive)}
        bgTheme={bgTheme}
        onChangeBgTheme={(theme) => setBgTheme(theme)}
        isCabinetOpen={isCabinetActive}
      />

      {/* 2. Main content router */}
      <AnimatePresence mode="wait">
        {isCabinetActive ? (
          /* Profile Personal Cabinet block layout space */
          <motion.div
            key="profile-cabinet"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <ProfileCabinet
              isOpen={isCabinetActive}
              onClose={() => setIsCabinetActive(false)}
              userProfile={userProfile}
              orders={orders}
              onUpdateProfile={(updated) => setUserProfile(updated)}
            />
          </motion.div>
        ) : (
          /* Main E-Commerce Catalog layout standard showcase space */
          <motion.main
            key="catalog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pb-16"
          >
            {/* Show Featured hero banner slides only on "All Products" start page */}
            {currentCategory === 'all' && searchQuery === '' && (
              <HeroBanner onSelectCategory={handleSelectCategory} />
            )}

            {/* Catalog Grid Structure */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
              
              {/* Category label block */}
              <div className="border-b-2 border-zinc-900 dark:border-white/10 pb-5 mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-3">
                <div>
                  <h2 className="text-3xl font-black tracking-tighter italic text-black dark:text-white uppercase flex items-center gap-2">
                    {currentCategory === 'all' ? 'Zamonaviy Elektronika Kolleksiyasi' : CATEGORY_LABELS[currentCategory]}
                    <span className="text-[10px] bg-blue-600 text-white font-black px-2.5 py-1 rounded-none border border-black uppercase tracking-wider">
                      {filteredProducts.length} TOVAR
                    </span>
                  </h2>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-450 dark:text-zinc-400 mt-1 max-w-xl">
                    {currentCategory === 'all' 
                      ? 'Noutbuklar, mexanik klaviaturalar, sichqonchalar, flagman telefonlar, planshetlar va eng so\'nggi avlod aqlli robotlari bitta do\'konda!'
                      : CATEGORY_DESCS[currentCategory]}
                  </p>
                </div>

                {/* Reset Filters Option if filters apply */}
                {(selectedBrand !== 'all' || minPrice > 0 || maxPrice < 50000000 || searchQuery !== '') && (
                  <button
                    onClick={handleResetFilters}
                    className="flex items-center gap-1.5 text-xs font-black text-red-500 uppercase hover:underline hover:scale-103 transition tracking-wider"
                  >
                    <RotateCcw className="h-4 w-4 stroke-[2.5]" /> Saralashlarni tozalash
                  </button>
                )}
              </div>

              {/* Grid content columns containing Sidebar + Product Gallery */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
                {/* A. Sidebar filter controls panel */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="rounded-none bg-white border-2 border-black p-6 dark:bg-[#111111] dark:border-white/10 shadow-none space-y-5">
                    <div className="flex items-center gap-2 border-b border-black/10 dark:border-white/10 pb-3">
                      <SlidersHorizontal className="h-4 w-4 text-blue-500 stroke-[2.5]" />
                      <h3 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-900 dark:text-white">Filtr va Saralash</h3>
                    </div>

                    {/* Filter 1: Sort selector */}
                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5">Saralash usuli:</label>
                      <select
                        value={sortBy}
                        onChange={(e: any) => setSortBy(e.target.value)}
                        className="w-full rounded-none border-2 border-black dark:border-white/20 px-3 py-2 text-xs font-bold uppercase tracking-wider focus:outline-none bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white"
                      >
                        <option value="rating">Reyting (Ommabopligi)</option>
                        <option value="price-asc">Narx: Arzonidan qimmatiga</option>
                        <option value="price-desc">Narx: Qimmatidan arzoniga</option>
                      </select>
                    </div>

                    {/* Filter 2: Brand Checklist dropdown */}
                    <div>
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5">Brend tanlang:</label>
                      <select
                        value={selectedBrand}
                        onChange={(e) => { setSelectedBrand(e.target.value); setCurrentPage(1); }}
                        className="w-full rounded-none border-2 border-black dark:border-white/20 px-3 py-2 text-xs font-bold uppercase tracking-wider focus:outline-none bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white"
                      >
                        <option value="all">Barcha brendlar</option>
                        {availableBrands.map(b => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>

                    {/* Filter 3: Range Slider prices */}
                    <div className="space-y-3">
                      <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Narx oralig'i (UZS):</label>
                      <div className="space-y-2">
                        <div>
                          <span className="text-[10px] font-bold text-zinc-450 dark:text-zinc-500 block">Kichik: {formatPrice(minPrice)}</span>
                          <input
                            type="range"
                            min="0"
                            max="20000000"
                            step="250000"
                            value={minPrice}
                            onChange={(e) => { setMinPrice(parseInt(e.target.value)); setCurrentPage(1); }}
                            className="w-full h-1.5 rounded-none appearance-none cursor-pointer bg-zinc-200 dark:bg-zinc-800 accent-blue-600"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-zinc-450 dark:text-zinc-500 block">Katta: {formatPrice(maxPrice)}</span>
                          <input
                            type="range"
                            min="1000000"
                            max="50000000"
                            step="250000"
                            value={maxPrice}
                            onChange={(e) => { setMaxPrice(parseInt(e.target.value)); setCurrentPage(1); }}
                            className="w-full h-1.5 rounded-none appearance-none cursor-pointer bg-zinc-200 dark:bg-zinc-800 accent-blue-600"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Interactive Promotion code badge list */}
                    <div className="pt-4 border-t border-black/10 dark:border-white/10 text-left">
                      <span className="text-[9px] uppercase font-black text-zinc-400 dark:text-zinc-500 tracking-wider block">Amaldagi chegirma kodlari:</span>
                      <div className="mt-2.5 space-y-2">
                        <div className="flex items-center justify-between text-[11px] bg-red-600/5 hover:bg-red-600/10 transition rounded-none p-2.5 border-2 border-red-600/10">
                          <span className="font-mono font-black text-red-600 bg-red-600/10 px-1.5 py-0.5 rounded-none uppercase">ROBO2026</span>
                          <span className="text-zinc-500 dark:text-zinc-400 text-[10px] font-bold">-15% Chegirma</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] bg-indigo-650/5 hover:bg-blue-600/10 transition rounded-none p-2.5 border-2 border-blue-600/10">
                          <span className="font-mono font-black text-blue-600 bg-blue-600/10 px-1.5 py-0.5 rounded-none uppercase">YANGI</span>
                          <span className="text-zinc-500 dark:text-zinc-400 text-[10px] font-bold">-10% Chegirma</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* B. Main Catalog Product Card grid */}
                <div className="lg:col-span-3 space-y-8">
                  {paginatedProducts.length === 0 ? (
                    <div className="rounded-none border-2 border-zinc-900 dark:border-white/15 bg-white dark:bg-zinc-900 p-16 text-center space-y-4">
                      <Bot className="h-12 w-12 text-zinc-400 mx-auto animate-bounce opacity-40 stroke-[2.5]" />
                      <h4 className="text-xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">Hech narsa topilmadi!</h4>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto uppercase tracking-wide font-semibold">
                        Afsuski kiritilgan maxlumotlaringiz bo'yicha bizning 1000 dan ortiq tovarlarimiz ichida mos keladigani topilmadi. Qitiruv kodi yoki narx filtrini biroz o'zgartirib ko'ring.
                      </p>
                      <button
                        onClick={handleResetFilters}
                        className="rounded-none bg-blue-600 text-white border-2 border-black px-6 py-3 text-xs font-black uppercase tracking-wider"
                      >
                        Barcha filtrlarni tozalash
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Products Cards container */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {paginatedProducts.map((prod) => (
                          <ProductCard
                            key={prod.id}
                            product={prod}
                            onAddToCart={(p) => { handleAddToCart(p); alert(`${p.name} savatga solindi!`); }}
                            onViewDetails={(p) => setSelectedProduct(p)}
                          />
                        ))}
                      </div>

                      {/* Pagination Controller list */}
                      {totalPages > 1 && (
                        <div className="flex items-center justify-center gap-2 pt-8 border-t border-zinc-900/10 dark:border-white/10 mt-6">
                          <button
                            onClick={() => { setCurrentPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 380, behavior: 'smooth' }); }}
                            disabled={currentPage === 1}
                            className="rounded-none border-2 border-zinc-900 bg-white p-2.5 text-xs font-black uppercase text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-zinc-800 transition disabled:opacity-40 disabled:pointer-events-none"
                          >
                            <ChevronLeft className="h-4.5 w-4.5 stroke-[2.5]" />
                          </button>

                          {/* Dynamic page sequence markers to avoid overflowing */}
                          {(() => {
                            const pages = [];
                            const maxVisible = 5;
                            let start = Math.max(1, currentPage - 2);
                            let end = Math.min(totalPages, start + maxVisible - 1);

                            if (end - start < maxVisible - 1) {
                              start = Math.max(1, end - maxVisible + 1);
                            }

                            for (let i = start; i <= end; i++) {
                              pages.push(
                                <button
                                  key={i}
                                  onClick={() => { setCurrentPage(i); window.scrollTo({ top: 380, behavior: 'smooth' }); }}
                                  className={`h-9 w-9 text-xs font-black rounded-none transition ${
                                    i === currentPage
                                      ? 'bg-blue-600 text-white border-2 border-black'
                                      : 'border-2 border-zinc-900 bg-white text-zinc-900 hover:bg-zinc-100 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                                  }`}
                                >
                                  {i}
                                </button>
                              );
                            }
                            return pages;
                          })()}

                          <button
                            onClick={() => { setCurrentPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 380, behavior: 'smooth' }); }}
                            disabled={currentPage === totalPages}
                            className="rounded-none border-2 border-zinc-900 bg-white p-2.5 text-xs font-black uppercase text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-zinc-800 transition disabled:opacity-40 disabled:pointer-events-none"
                          >
                            <ChevronRight className="h-4.5 w-4.5 stroke-[2.5]" />
                          </button>
                        </div>
                      )}

                      {/* Muddatli To'lov block from Design HTML */}
                      <div className="mt-12 group h-auto sm:h-32 flex flex-col sm:flex-row border-2 border-blue-500/50 bg-blue-500/5 relative overflow-hidden rounded-none">
                        <div className="flex-1 flex flex-col justify-center p-8 sm:px-10 text-left">
                          <h4 className="text-3xl sm:text-4xl font-black uppercase italic tracking-tighter text-blue-600 dark:text-blue-400">Muddatli To'lov 0%</h4>
                          <p className="text-[10px] sm:text-xs uppercase tracking-widest font-black text-zinc-500 dark:text-zinc-400 mt-1">Barcha bank kartalari: UzCard, Humo, Visa, Mastercard integratsiyasi tizmga ulangan</p>
                        </div>
                        <div className="w-full sm:w-48 bg-blue-600 flex items-center justify-center font-black text-lg sm:text-2xl text-white uppercase tracking-wider py-4 sm:py-0 select-none">
                          Chegirma -50% GACHA
                        </div>
                      </div>
                    </>
                  )}
                </div>

              </div>

            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* 3. Sliding Shopping Cart components */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleCheckoutLaunch}
      />

      {/* 4. Complete multi-step Checkout wizards modal wrapper */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        discountPercent={checkoutDiscount}
        promoApplied={checkoutPromo}
        onOrderCompleted={handleOrderCompleted}
        userProfile={userProfile}
      />

      {/* 5. Product Detailed Modal component */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, qty) => { handleAddToCart(p, qty); alert(`${qty} ta ${p.name} savatga solindi!`); }}
      />

      {/* 6. Simple elegant Footer representation */}
      <footer className="mt-16 border-t-2 border-zinc-900 bg-white py-12 dark:border-white/10 dark:bg-[#0A0A0A] text-xs text-zinc-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="flex justify-center items-center gap-3 select-none">
            <div className="flex h-9 w-9 items-center justify-center bg-blue-600 text-white border-2 border-black dark:border-white">
              <Bot className="h-5 w-5 stroke-[2.5]" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter italic leading-none text-black dark:text-white uppercase">
              ELECTRA<span className="text-blue-500">.</span>
            </h1>
          </div>
          <p className="max-w-md mx-auto text-[11px] font-bold uppercase tracking-wider leading-relaxed text-zinc-400 dark:text-zinc-500">
            Bizda 1000+ so'nggi rusmdagi aqlli uskunalar, telefonlar, klaviaturalar va robot texnikasi. To'liq litsenziyalangan va o'zbekiston bo'ylab 1 kunda yetkaziladi.
          </p>
          <div className="pt-6 border-t border-zinc-100 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase font-black tracking-wider">
            <span>© 2026 ELECTRA Inc. BARCHA HUQUQLAR HIMOYALANGAN.</span>
            <div className="flex gap-4 text-zinc-400 dark:text-zinc-500">
              <span className="hover:text-blue-600 cursor-pointer">XAVFSIZLIK SIYOSATI</span>
              <span className="hover:text-blue-600 cursor-pointer">KAFOLAT SHARTLARI</span>
              <span className="hover:text-blue-650 hover:text-blue-600 cursor-pointer">QO'LLAB-QUVVATLASH</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
