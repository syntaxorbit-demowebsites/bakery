import seed from '../../public/data/products.json';

export const CATEGORIES = ['Breads', 'Cakes', 'Pastries', 'Cookies', 'Donuts', 'Seasonal'];

export const CATEGORY_EMOJI = {
  Breads: '🍞',
  Cakes: '🎂',
  Pastries: '🥐',
  Cookies: '🍪',
  Donuts: '🍩',
  Seasonal: '🎄',
};

export const LOW_STOCK_THRESHOLD = 5;

export function getAllProducts() {
  return seed;
}

export function getProductById(id) {
  return seed.find((p) => p.id === id) || null;
}

export function getFeaturedProducts(limit = 8) {
  return seed.filter((p) => p.featured).slice(0, limit);
}

export function getTopPicks(limit = 5) {
  return seed
    .filter((p) => p.featured)
    .slice(0, limit)
    .map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      image: p.image,
      desc: p.description.split('.')[0],
    }));
}

export function getProductsByCategory(category) {
  if (!category || category === 'All') return seed;
  return seed.filter((p) => p.category === category);
}

export { formatPrice } from './contact';
