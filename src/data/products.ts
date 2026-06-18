import { Product, CategoryCode } from '../types';

// Category titles translation
export const CATEGORY_LABELS: Record<CategoryCode, string> = {
  notebooks: 'Noutbuklar',
  keyboards: 'Klaviaturalar',
  mice: 'Mishkalar',
  phones: 'Telefonlar',
  tablets: 'Planshetlar',
  robots: 'Aqlli Robotlar',
};

// Category descriptions
export const CATEGORY_DESCS: Record<CategoryCode, string> = {
  notebooks: 'Zamonaviy, kuchli va ixcham noutbuklar nufuzli brendlardan',
  keyboards: 'Mexanik va simsiz yuqori darajadagi klaviaturalar',
  mice: 'Geymerlar va korporativ ishchilar uchun maksimal qulay sichqonchalar',
  phones: 'Eng so\'nggi avlod flagman smartfonlari va byudjet modellar',
  tablets: 'Dizayn, o\'qish va ijod qilish uchun professional planshetlar',
  robots: 'Kelajak texnologiyalari: aqlli changyutgichlar, datchikli robotlar',
};

// Curated high quality Unsplash images for each category to ensure visual fidelity
const IMAGES: Record<CategoryCode, string[]> = {
  notebooks: [
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&auto=format&fit=crop&q=80'
  ],
  keyboards: [
    'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1626958390898-162d3577f593?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1601445638532-3c6f6c3aa1d6?w=600&auto=format&fit=crop&q=80'
  ],
  mice: [
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1625600243103-1dc6824c6c8a?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1613141411244-0e4ac259d217?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop&q=80'
  ],
  phones: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1565849902687-0df1f440c5d5?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1573148195900-7845dcb9b127?w=600&auto=format&fit=crop&q=80'
  ],
  tablets: [
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1527698266440-12104e498b76?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1589739900243-4b52cd9b1224?w=600&auto=format&fit=crop&q=80'
  ],
  robots: [
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1546776310-eef45dd6d63c?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?w=600&auto=format&fit=crop&q=80'
  ]
};

// Programmatic Generator for 1000+ items (exactly 1010 items)
export function generateProducts(): Product[] {
  const products: Product[] = [];
  
  // Specific elite custom products first (approx 10 products per category for highlighted showcase)
  const eliteSpecs: Partial<Product>[] = [
    // Notebooks
    {
      name: 'Apple MacBook Pro 16" M3 Max',
      category: 'notebooks',
      brand: 'Apple',
      price: 45999000,
      description: 'Dizaynerlar va og\'ir kod yozuvchi dasturchilar uchun maxsus flagman noutbuki.',
      rating: 4.9,
      reviewsCount: 148,
      stock: 12,
      specs: { 'Protsessor': 'Apple M3 Max (16-core)', 'RAM': '48GB Unified', 'Xotira': '1TB SSD', 'Ekran': '16.2" Liquid Retina XDR (120Hz)' },
      isFeatured: true,
      isHot: true,
    },
    {
      name: 'ASUS ROG Strix SCAR 18',
      category: 'notebooks',
      brand: 'ASUS',
      price: 39999000,
      description: 'Eng qiyin o\'yinlar va 3D renderlash uchun mo\'ljallangan super o\'yin monstari.',
      rating: 4.8,
      reviewsCount: 92,
      stock: 8,
      specs: { 'Protsessor': 'Intel Core i9-14900HX', 'Video karta': 'NVIDIA RTX 4090 16GB', 'RAM': '32GB DDR5', 'Xotira': '2TB NVMe PCIe 4.0' },
      isFeatured: true,
    },
    {
      name: 'Lenovo ThinkPad X1 Carbon Gen 11',
      category: 'notebooks',
      brand: 'Lenovo',
      price: 26500000,
      description: 'Biznes ruhan mustahkam, ultra yupqa korpus va daxshatli batareya chidamliligi.',
      rating: 4.7,
      reviewsCount: 204,
      stock: 25,
      specs: { 'Protsessor': 'Intel Core i7-1365U vPro', 'RAM': '32GB LPDDR5', 'Xotira': '1TB NVMe Gen4', 'Og\'irligi': '1.12 kg' },
    },
    
    // Keyboards
    {
      name: 'Keychron Q1 Pro RGB Wireless',
      category: 'keyboards',
      brand: 'Keychron',
      price: 2490000,
      description: 'To\'liq alyuminiy korpusli, simsiz va qorishiq o\'rnatishga mos mexanik klaviatura.',
      rating: 4.9,
      reviewsCount: 312,
      stock: 30,
      specs: { 'Ulanish': 'Bluetooth 5.1 / Type-C', 'Svitgichlar': 'Keychron K Pro Red', 'Korpus': 'CNC Aluminium', 'Moslik': 'Mac, Windows, Linux' },
      isFeatured: true,
    },
    {
      name: 'Razer BlackWidow V4 Pro',
      category: 'keyboards',
      brand: 'Razer',
      price: 2890000,
      description: 'RGB yoritgich, multimedia g\'ildiragi va maxsus makros tugmalarga ega premium geymer klaviaturasi.',
      rating: 4.8,
      reviewsCount: 167,
      stock: 18,
      specs: { 'Ulanish': 'Simli ultra high speed', 'Svitgichlar': 'Razer Green Mechanical', 'Yorug\'lik': 'Razer Chroma RGB', 'Qulaylik': 'Magnitli bilak taqgichi' },
      isFeatured: true,
      isHot: true,
    },

    // Mice
    {
      name: 'Logitech MX Master 3S',
      category: 'mice',
      brand: 'Logitech',
      price: 1450000,
      description: 'Rassomlar, dasturchilar va ofis ustalari uchun eng qulay ergonomik sichqoncha.',
      rating: 4.9,
      reviewsCount: 512,
      stock: 45,
      specs: { 'DPI': '8000 (shisha ustida ham ishlaydi)', 'Tugmalar': '7 ta jim tugmalar', 'G\'ildirak': 'MagSpeed Elektromagnit', 'Ulanish': 'Logi Bolt / Bluetooth' },
      isFeatured: true,
    },
    {
      name: 'Razer DeathAdder V3 Pro Wireless',
      category: 'mice',
      brand: 'Razer',
      price: 1890000,
      description: 'Atigi 63 gramm og\'irlikdagi e-sport chempionlari uchun daxshatli sichqoncha.',
      rating: 4.8,
      reviewsCount: 228,
      stock: 35,
      specs: { 'Og\'irligi': '63 gramm', 'DPI': '30000 Optical Pro', 'Ulanish': 'HyperSpeed Wireless 4KHz', 'Batareya': '90 soatgacha' },
      isHot: true,
    },

    // Phones
    {
      name: 'Apple iPhone 15 Pro Max 256GB',
      category: 'phones',
      brand: 'Apple',
      price: 15499000,
      description: 'Titan korpus, yangicha Action Button va mislsiz kameralarga ega titan smartfon.',
      rating: 4.9,
      reviewsCount: 890,
      stock: 50,
      specs: { 'Protsessor': 'Apple A17 Pro (3nm)', 'Ekran': '6.7" Super Retina XDR OLED (120Hz)', 'Kamera': '48MP + 12MP + 12MP (5x Zoom)', 'Korpus': 'Aerokosmik Titan' },
      isFeatured: true,
      isHot: true,
    },
    {
      name: 'Samsung Galaxy S24 Ultra 512GB',
      category: 'phones',
      brand: 'Samsung',
      price: 16290000,
      description: 'Galaxy AI sun\'iy intellekti, o\'rnatilgan S Pen ruchkasi va 200MP kameralik texno-shedevr.',
      rating: 4.8,
      reviewsCount: 654,
      stock: 42,
      specs: { 'Protsessor': 'Snapdragon 8 Gen 3 for Galaxy', 'Ekran': '6.8" Dynamic AMOLED X2 (2600 nits)', 'Kamera': '200MP + 50MP + 12MP + 10MP', 'Ruchka': 'S Pen (0.7mm uchi)' },
      isFeatured: true,
    },

    // Tablets
    {
      name: 'Apple iPad Pro 13" M4 LTE',
      category: 'tablets',
      brand: 'Apple',
      price: 19800000,
      description: 'Inqilobiy ultra yupqa korpusli tandem OLED displeyli super professional planshet.',
      rating: 4.9,
      reviewsCount: 114,
      stock: 15,
      specs: { 'Protsessor': 'Apple M4 iPad chip', 'Xotira': '512GB', 'Ekran': '13.0" Ultra Retina XDR OLED (1600 nits)', 'Qalinligi': '5.1 mm' },
      isFeatured: true,
    },

    // Robots
    {
      name: 'Roborock S8 Pro Ultra',
      category: 'robots',
      brand: 'Roborock',
      price: 14500000,
      description: 'To\'liq avtomatlashtirilgan stansiyaga ega dunyodagi eng ilg\'or changyutgich robot.',
      rating: 4.9,
      reviewsCount: 304,
      stock: 20,
      specs: { 'Tortish kuchi': '6000 Pa', 'Stansiya': 'O\'zini yuvadigan, quritadigan va tozalaydigan', 'Navigatsiya': 'PreciSense LiDAR + AI 3D', 'Nam tozalash': 'VibraRise 2.0 (ikki marta tebranish)' },
      isFeatured: true,
      isHot: true,
    },
    {
      name: 'DJI RoboMaster S1',
      category: 'robots',
      brand: 'DJI',
      price: 8900000,
      description: 'Dasturlash va robototexnika asoslarini o\'rganish uchun mo\'ljalli intellektual jangovar robot.',
      rating: 4.8,
      reviewsCount: 74,
      stock: 14,
      specs: { 'Dasturlash tili': 'Scratch 3.0 & Python', 'Datchiklar': '31 ta sensor va AI kameralar', 'G\'ildiraklar': 'Omni-directional Mecanum', 'Snaorl': 'Infraqizil nurlar va fizikalik gilzalar' },
      isFeatured: true,
    },
    {
      name: 'Boston Dynamics Spot Alpha Toy',
      category: 'robots',
      brand: 'Boston Dynamics',
      price: 12500000,
      description: 'Mashhur to\'rt oyoqli Spot robotining kamayish dizayniga ega, to\'liq datchikli aqlli nusxasi.',
      rating: 4.7,
      reviewsCount: 45,
      stock: 5,
      specs: { 'Harakat': 'To\'rt oyoqli murakkab algoritmlar', 'Kameralar': '360 darajali to\'siqlardan qochish', 'Sun\'iy intellekt': 'Yuzlarni va nutq buyruqlarini tanish', 'Batareya': '150 daqiqa faol sho\'xlik' },
    }
  ];

  // Load elite specs directly
  eliteSpecs.forEach((spec, i) => {
    const category = spec.category as CategoryCode;
    const catImages = IMAGES[category];
    const originalPrice = spec.price ? Math.round(spec.price * 1.15) : undefined;
    const discount = 15;
    
    products.push({
      id: `p-elite-${i}`,
      name: spec.name || 'Rich Device',
      category: category,
      brand: spec.brand || 'Premium',
      price: spec.price || 1000000,
      originalPrice: originalPrice,
      discount: discount,
      description: spec.description || 'Premium maxsulot',
      rating: spec.rating || 4.8,
      reviewsCount: spec.reviewsCount || 45,
      image: catImages[i % catImages.length],
      specs: spec.specs || { 'Sifat': 'Premium' },
      stock: spec.stock || 10,
      isFeatured: spec.isFeatured || false,
      isHot: spec.isHot || false,
    });
  });

  // Now, dynamically generate the remaining products up to 1024 products to satisfy "kamida 1000+ tovar" requirement!
  const targetTotal = 1024;
  const categories: CategoryCode[] = ['notebooks', 'keyboards', 'mice', 'phones', 'tablets', 'robots'];
  
  const brandsByCategory: Record<CategoryCode, string[]> = {
    notebooks: ['Apple', 'ASUS', 'Lenovo', 'HP', 'Dell', 'Acer', 'Xiaomi', 'MSI', 'Gigabyte', 'Huawei'],
    keyboards: ['Keychron', 'Razer', 'Logitech', 'SteelSeries', 'Redragon', 'Royal Kludge', 'Corsair', 'HyperX', 'KeyDiy', 'Epomaker'],
    mice: ['Logitech', 'Razer', 'SteelSeries', 'A4Tech Blooody', 'Corsair', 'Glorious', 'ASUS', 'HyperX', 'Redragon', 'Rapoo'],
    phones: ['Apple', 'Samsung', 'Xiaomi', 'OnePlus', 'Google Pixel', 'Realme', 'Vivo', 'Oppo', 'Honor', 'Tecno'],
    tablets: ['Apple', 'Samsung', 'Xiaomi', 'Lenovo', 'Huawei', 'Honor', 'Realme', 'Teclast', 'Chuwi', 'Nokia'],
    robots: ['Roborock', 'Xiaomi', 'DJI', 'Sphero', 'Cozmo', 'Anki', 'ECOVACS', 'Eufy', 'Boston Dynamics', 'Lego Technology'],
  };

  const modelNames: Record<CategoryCode, string[]> = {
    notebooks: ['Pro Air', 'Ultra Book', 'ROG Strix', 'ThinkPad Extreme', 'Victus Gamer', 'Legion Pro', 'ZenBook Duo', 'MateBook X', 'RedmiBook Slate', 'Predator Helios', 'Latitude Core', 'Aspire Slim', 'Gram Super', 'Inspirion Pro', 'Blade Ultimate', 'Sword Edition', 'Katana Stealth'],
    keyboards: ['Mechanical K10', 'Mini RGB K61', 'Apex Pro Ultra', 'BlackWidow X', 'Wireless G915', 'RK61 Dual Mode', 'Alloy FPS Gaming', 'V3 Custom Pro', 'Retro Typewriter', 'Aura Quiet Pro', 'Quantum Click', 'Shift Classic', 'Forge Compact', 'Ghost Soundless', 'Vulcan Titan'],
    mice: ['G502 Hero Pulse', 'DeathAdder Ultimate', 'Master MX Gen', 'Rival RGB Pro', 'Model O Superlight', 'Viper Mini Viper', 'Chakram Wireless', 'Pulsefire Core', 'Rival 3', 'Basilisk Razer', 'Vertical Ergonomic', 'Aero Classic', 'M65 Elite', 'Harpoon Wireless', 'Ironclaw Command'],
    phones: ['Y15 Turbo', 'Note 30 Ultra', 'Nord CE 4', 'Pixel 9 Apex', 'Lite Gold Edition', 'GT Neo Pro', '14 Ultra Classic', 'F6 Pro Max', 'Redmi Note Pro', 'X100 Premium', 'Reno Pro X', 'Magic 6 Ultimate', 'Spark 20 Pro', 'Pova SuperPower', 'A55 Neo'],
    tablets: ['Tab S10 Ultra', 'Pad 6 Premium', 'MatePad Air', 'Xiaoxin Pad Pro', 'Creative X1', 'Lepad Lite', 'S9 Neo Pro', 'SmartPad Student', 'DrawPad Plus', 'Aura Reader', 'Slate Pro 11', 'FlexTab 12', 'XPad Classic', 'Book Tab Air'],
    robots: ['Vacuum Air S12', 'Sweep Clean Bot', 'RoboMaster Max', 'Bolt Sphere', 'Vektor Smart Assistant', 'Sphero Turbo', 'DEEBOT Hybrid Duo', 'Eufy RoboVac S', 'CyberDog Companion', 'EduArm Coding Bot', 'Aibo Quadruped', 'Cody AI Caster', 'DustBuster Master', 'Rover Explorer AI'],
  };

  const specKeysByCategory: Record<CategoryCode, string[]> = {
    notebooks: ['Protsessor', 'RAM', 'Xotira', 'Ekran', 'Video karta'],
    keyboards: ['Ulanish', 'Svitgichlar', 'Format', 'Batareya', 'Yoritish'],
    mice: ['DPI', 'Datchik', 'Og\'irligi', 'Tugmalar', 'Kabel yuzasi'],
    phones: ['Ekran', 'Kamera', 'Xotira', 'Protsessor', 'Batareya'],
    tablets: ['Displey', 'Xotira', 'Protsessor', 'Batareya', 'Simsiz tarmoq'],
    robots: ['Tortish kuchi', 'Batareya sig\'imi', 'Datchiklar', 'Boshqaruv', 'Shovqin darajasi'],
  };

  const specValuesByCategory: Record<CategoryCode, string[][]> = {
    notebooks: [
      ['Intel Core i9-14900H', 'AMD Ryzen 9 7940HS', 'Intel Core Ultra 7', 'Apple M3 Pro', 'Intel Core i7-13650HX', 'Intel Core Ultra 5'],
      ['16GB DDR5 5600MHz', '32GB LPDDR5X', '64GB Dual Channel', '8GB Unified RAM', '128GB Monster RAM'],
      ['512GB NVMe PCIe 4.0', '1TB High Speed SSD', '2TB Gen4 x4', '4TB Ultimate Raid'],
      ['15.6" Full HD IPS', '16" 2.5K OLED 120Hz', '14" 3K Touchscreen', '16.2" Liquid Retina XDR', '17.3" 4K HDR 144Hz'],
      ['NVIDIA RTX 4080 12GB', 'NVIDIA RTX 4060 8GB', 'Intel Integrated Graphics', 'Apple GPU 18-core', 'AMD Radeon RX 7600S']
    ],
    keyboards: [
      ['Bluetooth 5.1 & Wireless 2.4GHz & Type-C', 'Faqatgina USB Type-C simsiz', 'Vite High Speed USB Simli'],
      ['Gateron G Pro Brown', 'Cherry MX Blue Clicky', 'Razer Yellow Linear', 'Optical Red Silent', 'Outemu Outlaw Swift'],
      ['100% Full-size', '75% Kompakt', '65% Minimalist', '60% Ultra-kompakt', '80% TKL Ergonomik'],
      ['4000 mAh (200 soatgacha)', '2000 mAh (80 soatgacha)', 'Yo\'q (Simli quvvat)', '6000 mAh (Dunyodagi eng katta)'],
      ['Full RGB customizable', 'Bir xil oq nafis chiroq', 'Ko\'k muzli yoritgich', 'Yoritgichsiz minimalist']
    ],
    mice: [
      ['16000 DPI Hero', '30000 Optical Pro', '8000 Silent DPI', '26000 AimPoint', '12000 Pro Level'],
      ['Logitech Hero 25K', 'Focus Pro 30K', 'DarkField Laser Laser', 'PixArt PMW3389', 'ROG AimPoint'],
      ['63g Ultra yengil', '85g Balanslangan', '110g Og\'ir geymerlik', '135g Qo\'shimcha vaznlarli', '50g E-sport super engil'],
      ['5 ta dasturlanadigan tugma', '11 ta to\'liq tugma', '8 ta makroli tugma Desk master', '2 ta minimalist'],
      ['Ultra premium o‘ralgan sim', 'Simsiz (Log Bolt)', 'SpeedFlex yumshoq o‘ramli sim', 'Type-C olinadigan']
    ],
    phones: [
      ['6.7" Super Retina OLED', '6.8" 120Hz AMOLED X2', '6.5" IPS 90Hz Tekislik', '6.67" AMOLED Curved HDR10+'],
      ['50MP Triple Pro + 4K Video', '200MP Quad AI Camera', '108MP Studio Portrait', '64MP Dual UltraHD'],
      ['256GB LPDDR5X', '512GB UFS 4.0 Pro', '128GB High Energy', '1TB Titan Drive'],
      ['A17 Pro Titanium', 'Snapdragon 8 Gen 3', 'MediaTek Dimensity 9300', 'Apple A16 Bionic', 'Snapdragon 7+ Gen 2'],
      ['5000 mAh + 120W SuperCharge', '4500 mAh + 15W Qi2 Wireless', '6000 mAh Haqiqiy akkumulyator', '4800 mAh yupqa batareya']
    ],
    tablets: [
      ['11.0" Liquid Retina IPS', '12.4" Super AMOLED 120Hz', '10.9" IPS FullView DISPLAY', '13.0" 3K Ultra-Duo OLED'],
      ['128GB Flash Drive', '256GB SuperFast', '512GB Enterprise Option', '64GB Byudjet variant'],
      ['Apple M2', 'Snapdragon 8+ Gen 1', 'MediaTek Dimensity 9000 Pro', 'Intel Alder Lake N100', 'Snapdragon 870 Pro'],
      ['8000 mAh batareya', '10000 mAh FastCharge', '7000 mAh Slim design', '12000 mAh Megatank'],
      ['Faqat Wi-Fi 6E', 'SIM dual 5G + Wi-Fi 7', 'Wi-Fi 5 Classic', 'SIM LTE + 5G Advanced']
    ],
    robots: [
      ['5000 Pa o\'ta kuchli', '4000 Pa samaradorlik', '8000 Pa HyperSuck daxshatli kuch', '1500 Pa oddiy o\'yinchoq rejim'],
      ['5200 mAh (180 daqiqa)', '6400 mAh ultra chidamli (240 daqiqa)', '3200 mAh (100 daqiqa)', '2000 mAh (60 daqiqa)'],
      ['Laser LiDAR + 3D ToF kameralar', 'Doppler sensor va datchiklar', 'Infraqizil to\'qnashuv sensorlari', 'Akustik joy aniqlagich'],
      ['Smartfon mobil ilovasi + Ovozli yordamchi', 'Masofadan boshqarish pulti + Touch panel', 'Avtonom harakat rejim', 'Dasturlanadigan Python skriptlari'],
      ['45 dB juda jim', '58 dB normal rejim', '65 dB maksimal rejim', '35 dB deyarli eshitilmaydi']
    ]
  };

  let count = products.length;
  
  while (count < targetTotal) {
    const categoryIndex = count % categories.length;
    const category = categories[categoryIndex];
    
    const brandList = brandsByCategory[category];
    const brand = brandList[Math.floor(Math.sin(count) * brandList.length + brandList.length) % brandList.length];
    
    const modelList = modelNames[category];
    const baseModel = modelList[Math.floor(Math.sin(count * 2) * modelList.length + modelList.length) % modelList.length];
    
    // Create unique product names
    const numberSuffix = 10 + (count % 990);
    const productName = `${brand} ${baseModel} v${numberSuffix}`;
    
    // Generate logical prices
    let basePriceRange = 1000000;
    if (category === 'notebooks') basePriceRange = 8000000 + (count % 35) * 800000;
    else if (category === 'keyboards') basePriceRange = 400000 + (count % 25) * 80000;
    else if (category === 'mice') basePriceRange = 250000 + (count % 20) * 50000;
    else if (category === 'phones') basePriceRange = 3000000 + (count % 40) * 350000;
    else if (category === 'tablets') basePriceRange = 2500000 + (count % 30) * 400000;
    else if (category === 'robots') basePriceRange = 1500000 + (count % 30) * 500000;

    // Apply random-looking discount to some items
    const isDiscounted = count % 7 === 0;
    const discountPercent = isDiscounted ? (10 + (count % 3) * 5) : undefined;
    const price = isDiscounted ? Math.round(basePriceRange * (1 - (discountPercent || 0) / 100)) : basePriceRange;
    const originalPrice = isDiscounted ? basePriceRange : undefined;

    // Pick visual assets iteratively
    const catImages = IMAGES[category];
    const image = catImages[count % catImages.length];

    // Ratings & reviews counts
    const rating = Math.round((4.0 + (count % 11) * 0.1) * 10) / 10;
    const reviewsCount = 5 + (count % 150);

    // Create unique specs from matrices
    const specsMap: Record<string, string> = {};
    const keys = specKeysByCategory[category];
    const valuesMatrix = specValuesByCategory[category];
    
    keys.forEach((key, keyIdx) => {
      const valList = valuesMatrix[keyIdx];
      const selectedVal = valList[(count + keyIdx) % valList.length];
      specsMap[key] = selectedVal;
    });

    const isFeatured = count % 19 === 0;
    const isHot = count % 27 === 0;

    products.push({
      id: `p-${count}`,
      name: productName,
      category: category,
      brand: brand,
      price: price,
      originalPrice: originalPrice,
      discount: discountPercent,
      description: `Ushbu yangi ${productName} maksimal darajada ishonchli materiallardan ishlab chiqarilgan. Kundalik extiyojlaringiz, og'ir vazifalaringiz hamda foydalanish qulayligi uchun maxsus tanlovdir. To'liq kafolat va 24/7 mijozlar xizmati bilan birga taqdim etiladi.`,
      rating: rating,
      reviewsCount: reviewsCount,
      image: image,
      specs: specsMap,
      stock: 5 + (count % 85),
      isFeatured: isFeatured,
      isHot: isHot,
    });

    count++;
  }

  return products;
}

// Format prices in Uzbek Soum (so'm)
export function formatPrice(amount: number): string {
  return amount.toLocaleString('uz-UZ') + " so'm";
}

// 12 Major Cities of Uzbekistan for checkout
export const UZBEK_CITIES = [
  'Toshkent sh.',
  'Samarqand v.',
  'Buxoro v.',
  'Andijon v.',
  'Namangan v.',
  'Farg\'ona v.',
  'Qashqadaryo v. (Qarshi)',
  'Surxondaryo v. (Termiz)',
  'Xorazm v. (Urganch)',
  'Navoiy v.',
  'Jizzax v.',
  'Sirdaryo v. (Guliston)',
  'Qoraqalpog\'iston Res. (Nukus)'
];

// Active mock coupon list
export const PROMO_COUPONS: Record<string, number> = {
  'ROBO2026': 15, // 15% discount
  'YANGI': 10,    // 10% discount
  'BEPUL': 5,     // 5% discount
};
