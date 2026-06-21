/**
 * Skeleton product data for the customer showcase.
 * Replace `image` with real product photography paths once the shoot is ready
 * (e.g. `/products/dress-01.jpg` placed in /frontend/public/products/).
 * Until then, each product renders a styled placeholder block with its category icon.
 */
export const CATEGORIES = [
  { id: 'dresses', label: 'Dresses', icon: 'dress' },
  { id: 'handbags', label: 'Handbags', icon: 'bag' },
  { id: 'shoes', label: 'Shoes', icon: 'shoe' },
];

export const PRODUCTS = [
  { id: 'd1', name: 'Amara Wrap Dress', category: 'dresses', price: 3200, image: null },
  { id: 'd2', name: 'Zuri Evening Dress', category: 'dresses', price: 4500, image: null },
  { id: 'd3', name: 'Nia Day Dress', category: 'dresses', price: 2800, image: null },
  { id: 'h1', name: 'Folasade Tote', category: 'handbags', price: 3500, image: null },
  { id: 'h2', name: 'Imani Clutch', category: 'handbags', price: 2200, image: null },
  { id: 'h3', name: 'Asha Shoulder Bag', category: 'handbags', price: 3900, image: null },
  { id: 's1', name: 'Lulu Block Heel', category: 'shoes', price: 2600, image: null },
  { id: 's2', name: 'Sade Sandal', category: 'shoes', price: 1900, image: null },
  { id: 's3', name: 'Tariro Flat', category: 'shoes', price: 2100, image: null },
];

export function formatPrice(amount) {
  return `KSh ${amount.toLocaleString('en-KE')}`;
}