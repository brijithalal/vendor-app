import type { Product } from '@/types/product';

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=900&h=900&fit=crop&q=80&fm=jpg`;

export const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 2499,
    description: 'Over-ear Bluetooth headphones with deep bass and 30-hour battery life.',
    image: photo('1505740420928-5e560c06d30e'),
    status: 'active',
  },
  {
    id: '2',
    name: 'Minimalist Smart Watch',
    price: 4999,
    description: 'Lightweight smart watch with heart-rate tracking and a soft silicone strap.',
    image: photo('1523275335684-37898b6baf30'),
    status: 'active',
  },
  {
    id: '3',
    name: 'Running Shoes',
    price: 3799,
    description: 'Breathable knit running shoes with responsive cushioning for daily training.',
    image: photo('1542291026-7eec264c27ff'),
    status: 'inactive',
  },
  {
    id: '4',
    name: 'Urban Laptop Backpack',
    price: 1899,
    description: 'Water-resistant 25 L backpack with a padded 15.6-inch laptop compartment.',
    image: photo('1553062407-98eeb64c6a62'),
    status: 'active',
  },
  {
    id: '5',
    name: 'Insulated Steel Bottle',
    price: 799,
    description: '750 ml stainless steel bottle that keeps drinks cold for 24 hours.',
    image: photo('1602143407151-7111542de6e8'),
    status: 'inactive',
  },
];
