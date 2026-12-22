// Mahsulotlar katalogi (84 ta model). shape: round | square | aviator | cat ; frame/lens: ranglar
const d = (uz, ru, en) => ({ uz, ru, en });
export const categories = ['all', 'sun', 'optic', 'kids', 'unisex'];

const images = [
  '/images/product-aviator.jpg',
  '/images/product-night.jpg',
  '/images/product-cat.jpg',
  '/images/product-smart.jpg',
  '/images/product-office.jpg',
  '/images/product-kids.jpg',
  '/images/product-uni.jpg',
  '/images/user-1.jpg',
  '/images/user-2.png',
  '/images/user-3.png',
  '/images/user-4.png',
  '/images/user-5.png',
  '/images/user-6.jpg',
  '/images/user-7.png',
  '/images/product-sunset.svg',
];

const base = [
  { id: 'sunny', name: 'Sunny Aviator', category: 'sun', shape: 'aviator', frame: '#c9a227', lens: '#3f2d1d', price: 390000, image: '/images/product-aviator.jpg', text: d('Klassik quyosh ko‘zoynagi', 'Классические солнцезащитные очки', 'Classic sunglasses') },
  { id: 'night', name: 'Night Square', category: 'sun', shape: 'square', frame: '#111827', lens: '#1f2937', price: 320000, image: '/images/product-night.jpg', text: d('Qalin ramka, to‘q linza', 'Широкая оправа, тёмные линзы', 'Bold frame, dark lenses') },
  { id: 'cat', name: 'Ruby Cat', category: 'sun', shape: 'cat', frame: '#9f1239', lens: '#4c1d24', price: 350000, image: '/images/product-cat.jpg', text: d('Nafis uslub', 'Изящный стиль', 'Elegant style') },
  { id: 'sunset', name: 'Sunset Shield', category: 'sun', shape: 'aviator', frame: '#c2410c', lens: '#9a3412', price: 410000, image: '/images/product-sunset.svg', text: d('Quyosh botishi rangidagi linza', 'Линзы цвета заката', 'Warm sunset-tinted lenses') },
  { id: 'velvet', name: 'Velvet Cat', category: 'sun', shape: 'cat', frame: '#7e22ce', lens: '#3b0764', price: 370000, image: '/images/user-3.png', text: d('Yorqin va zamonaviy mushuk ko‘z', 'Яркий трендовый «кошачий глаз»', 'Bold modern cat-eye') },
  { id: 'smart', name: 'Smart Round', category: 'optic', shape: 'round', frame: '#7c4a21', lens: '#bfe3ff', price: 280000, image: '/images/product-smart.jpg', text: d('Ko‘rish uchun yengil ramka', 'Лёгкая оправа для зрения', 'Light optical frame') },
  { id: 'office', name: 'Office Line', category: 'optic', shape: 'square', frame: '#334155', lens: '#cfe8ff', price: 300000, image: '/images/product-office.jpg', text: d('Ish va o‘qish uchun', 'Для работы и учёбы', 'For work and study') },
  { id: 'crystal', name: 'Crystal Clear', category: 'optic', shape: 'round', frame: '#0284c7', lens: '#e0f2fe', price: 310000, image: '/images/user-2.png', text: d('Kompyuter nurlaridan himoya', 'Защита от синего света', 'Blue-light filter frame') },
  { id: 'titanium', name: 'Titanium Pro', category: 'optic', shape: 'square', frame: '#475569', lens: '#dbeafe', price: 450000, image: '/images/user-5.png', text: d('O‘ta yengil titan ramka', 'Сверхлёгкая титановая оправа', 'Ultra-light titanium frame') },
  { id: 'kiddo', name: 'Kiddo Fun', category: 'kids', shape: 'round', frame: '#0f766e', lens: '#d5f5ff', price: 190000, image: '/images/product-kids.jpg', text: d('Bolalar uchun egiluvchan ramka', 'Гибкая детская оправа', 'Flexible frame for kids') },
  { id: 'star', name: 'Little Star', category: 'kids', shape: 'cat', frame: '#ea580c', lens: '#ffe3c2', price: 210000, image: '/images/user-4.png', text: d('Yorqin va qulay', 'Яркие и удобные', 'Bright and comfy') },
  { id: 'berry', name: 'Berry Kid', category: 'kids', shape: 'square', frame: '#db2777', lens: '#fce7f3', price: 220000, image: '/images/user-6.jpg', text: d('Maktab va o‘yinlar uchun', 'Для школы и игр', 'For school and play') },
  { id: 'uni', name: 'Uni Flex', category: 'unisex', shape: 'square', frame: '#14532d', lens: '#cdeadb', price: 260000, image: '/images/product-uni.jpg', text: d('Hammaga mos model', 'Подходит всем', 'Fits everyone') },
  { id: 'retro', name: 'Retro Uni', category: 'unisex', shape: 'round', frame: '#1f2937', lens: '#854d0e', price: 290000, image: '/images/user-1.jpg', text: d('Retro ko‘rinish', 'Ретро-образ', 'Retro look') },
  { id: 'mint', name: 'Mint Breeze', category: 'unisex', shape: 'round', frame: '#059669', lens: '#d1fae5', price: 275000, image: '/images/user-7.png', text: d('Yengil yalpiz rangli dizayn', 'Лёгкий мятный дизайн', 'Fresh mint-green design') },
];

const prefixes = ['Milan', 'Tokyo', 'Nordic', 'Aura', 'Velo', 'Solstice', 'Luna', 'Metro', 'Nova', 'Breeze', 'Apex', 'Zen', 'Sienna', 'Cobalt', 'Amber', 'Velvet', 'Aero', 'Prism', 'Soho', 'Oslo', 'Monaco', 'Kyoto', 'Napa'];
const shapes = ['round', 'square', 'aviator', 'cat'];
const frames = ['#1e293b', '#9a3412', '#0f766e', '#b45309', '#4338ca', '#be123c', '#334155', '#15803d'];
const sunLenses = ['#1f2937', '#3f2d1d', '#7c2d12', '#4c1d24', '#312e81'];
const clearLenses = ['#dbeafe', '#e0f2fe', '#d1fae5', '#fef3c7', '#fce7f3'];
const catList = ['sun', 'optic', 'kids', 'unisex'];

const generated = Array.from({ length: 69 }, (_, i) => {
  const category = catList[i % 4];
  const shape = shapes[i % 4];
  const frame = frames[i % frames.length];
  const lens = category === 'sun' ? sunLenses[i % sunLenses.length] : clearLenses[i % clearLenses.length];
  const prefix = prefixes[i % prefixes.length];
  const series = Math.floor(i / prefixes.length) + 1;
  const price = 180000 + ((i * 25000) % 450000);
  return {
    id: `model-${i + 16}`,
    name: `${prefix} ${shape[0].toUpperCase()}${shape.slice(1)} ${series}`,
    category,
    shape,
    frame,
    lens,
    price,
    image: images[(i + 3) % images.length],
    text: d(
      `Zamonaviy ${category === 'sun' ? 'quyosh' : category === 'kids' ? 'bolalar' : category === 'optic' ? 'optik' : 'uniseks'} modeli`,
      `Современная ${category === 'sun' ? 'солнцезащитная' : category === 'kids' ? 'детская' : category === 'optic' ? 'оптическая' : 'унисекс'} модель`,
      `Modern ${category} eyewear edition`,
    ),
  };
});

export const products = [...base, ...generated];
