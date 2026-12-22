// Sayt kontenti: sharhlar, tariflar, jamoa, statistika, galereya
const d = (uz, ru, en) => ({ uz, ru, en });
export const reviews = [
  { name: 'Aziza', stars: 5, text: d('Ko‘zoynak juda qulay, rahmat!', 'Очки очень удобные, спасибо!', 'Very comfortable glasses, thank you!') },
  { name: 'Bekzod', stars: 5, text: d('Tez yetkazib berishdi.', 'Быстро доставили.', 'Fast delivery.') },
  { name: 'Dilnoza', stars: 4, text: d('Tanlov katta, maslahat yaxshi.', 'Большой выбор, хорошие советы.', 'Great choice and good advice.') },
];
export const plans = [
  { id: 'Start', price: 190000, features: d(['Oddiy ramka', 'Standart linza', 'G‘ilof'], ['Базовая оправа', 'Стандартные линзы', 'Футляр'], ['Basic frame', 'Standard lenses', 'Case']) },
  { id: 'Comfort', price: 350000, best: true, features: d(['Yengil ramka', 'Himoya qoplamali linza', 'G‘ilof va salfetka'], ['Лёгкая оправа', 'Линзы с покрытием', 'Футляр и салфетка'], ['Light frame', 'Coated lenses', 'Case and cloth']) },
  { id: 'Premium', price: 590000, features: d(['Premium ramka', 'Yupqa linza', 'Bepul sozlash'], ['Премиум оправа', 'Тонкие линзы', 'Бесплатная подгонка'], ['Premium frame', 'Thin lenses', 'Free fitting']) },
];
export const team = [
  { name: 'Ibrohim', role: d('Asoschi', 'Основатель', 'Founder'), photo: '/images/founder.jpg' },
  { name: 'Malika', role: d('Optometrist', 'Оптометрист', 'Optometrist'), photo: '/images/team-malika.jpg' },
  { name: 'Sardor', role: d('Usta', 'Мастер', 'Technician'), photo: '/images/team-sardor.jpg' },
  { name: 'Madina', role: d('Stilist-konsultant', 'Стилист-консультант', 'Style Consultant'), photo: '/images/team-madina.jpg' },
  { name: 'Jasur', role: d('Yetkazib berish', 'Доставка', 'Delivery Lead'), photo: '/images/team-jasur.jpg' },
  { name: 'Nilufar', role: d('Mijozlar xizmati', 'Забота о клиентах', 'Customer Care'), photo: '/images/team-nilufar.jpg' },
];
// Namunaviy raqamlar — haqiqiylariga almashtiring
export const stats = [
  { value: '5+', label: d('yillik tajriba', 'лет опыта', 'years of experience') },
  { value: '3000+', label: d('mijoz', 'клиентов', 'customers') },
  { value: '200+', label: d('model', 'моделей', 'models') },
  { value: '1', label: d('yil kafolat', 'год гарантии', 'year warranty') },
];
export const gallery = [
  { src: '/images/gallery-1.jpg', width: 1200, height: 900, alt: 'PREMIUM GLASSES vitrina va interyer' },
  { src: '/images/gallery-2.jpg', width: 1200, height: 900, alt: 'PREMIUM GLASSES quyosh va optik ko‘zoynaklar' },
  { src: '/images/gallery-3.jpg', width: 1200, height: 900, alt: 'PREMIUM GLASSES mijoz tanlovi' },
  { src: '/images/founder.jpg', width: 1000, height: 1000, alt: 'PREMIUM GLASSES asoschisi Ibrohim' },
  ...['linza', 'dokon', 'quyosh', 'model'].map((seed, i) => ({
    src: `https://picsum.photos/seed/${seed}/1200/${i % 2 === 0 ? 1400 : 800}`,
    width: 1200,
    height: i % 2 === 0 ? 1400 : 800,
    alt: `PREMIUM GLASSES ${i + 5}`,
  })),
];
