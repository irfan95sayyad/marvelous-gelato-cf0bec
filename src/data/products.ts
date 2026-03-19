export interface Product {
  id: number
  name: string
  image: string
  images: string[]
  description: string
  shortDescription: string
  price: number
  originalPrice: number
  discount: number
  category: 'Abaya' | 'Hijab' | 'Scarf' | 'Burqa'
  isNew?: boolean
  isBestSeller?: boolean
  colors: string[]
  sizes: string[]
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Midnight Elegance Abaya',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'Draped in the finest chiffon, the Midnight Elegance Abaya embodies grace and sophistication. Its flowing silhouette is tailored for the modern modest woman who values both comfort and style. The delicate embroidery at the cuffs adds a touch of luxury, making this piece perfect for both daily wear and special occasions.',
    shortDescription: 'Flowing chiffon abaya with delicate embroidered cuffs.',
    price: 89,
    originalPrice: 120,
    discount: 26,
    category: 'Abaya',
    isBestSeller: true,
    colors: ['Black', 'Midnight Blue', 'Charcoal'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 2,
    name: 'Rose Petal Hijab',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'The Rose Petal Hijab is crafted from premium jersey fabric that drapes beautifully and stays in place all day. Breathable and soft against the skin, it wraps with ease and effortless elegance. Available in a palette of soft hues inspired by blooming gardens.',
    shortDescription: 'Premium jersey hijab, breathable and elegantly draped.',
    price: 24,
    originalPrice: 32,
    discount: 25,
    category: 'Hijab',
    isNew: true,
    colors: ['Dusty Rose', 'Ivory', 'Sage Green', 'Lavender'],
    sizes: ['One Size'],
  },
  {
    id: 3,
    name: 'Desert Sand Scarf',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'Inspired by the warmth of desert dunes, this luxurious scarf is woven from a silk-blend fabric that shimmers softly in the light. Versatile enough to be styled as a hijab, wrap, or accessory, it adds an understated opulence to any modest ensemble.',
    shortDescription: 'Silk-blend scarf with a soft shimmer, infinitely versatile.',
    price: 38,
    originalPrice: 55,
    discount: 31,
    category: 'Scarf',
    isBestSeller: true,
    colors: ['Sand', 'Champagne', 'Blush', 'Cream'],
    sizes: ['One Size'],
  },
  {
    id: 4,
    name: 'Royal Nida Abaya',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'The Royal Nida Abaya is tailored from structured Nida fabric that holds its form beautifully throughout the day. Featuring a subtle front-button opening and a modest fit, it reflects understated royalty. The clean lines and minimal design make it a wardrobe essential.',
    shortDescription: 'Structured Nida abaya with clean lines and royal poise.',
    price: 105,
    originalPrice: 140,
    discount: 25,
    category: 'Abaya',
    isNew: true,
    colors: ['Black', 'Deep Maroon', 'Forest Green'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 5,
    name: 'Pearl Georgette Hijab',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'Luxuriously light, the Pearl Georgette Hijab cascades with a natural flow that photographs beautifully. Its semi-sheer quality is layered for modesty, with a subtle pearlescent finish that catches the light gracefully. A signature piece for occasions that call for quiet glamour.',
    shortDescription: 'Light georgette hijab with a delicate pearlescent finish.',
    price: 29,
    originalPrice: 42,
    discount: 31,
    category: 'Hijab',
    isBestSeller: true,
    colors: ['Pearl White', 'Champagne', 'Soft Lilac', 'Sky Blue'],
    sizes: ['One Size'],
  },
  {
    id: 6,
    name: 'Classic Full Niqab',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'The Classic Full Niqab is designed for the woman who chooses full coverage with comfort in mind. Made from soft, breathable crepe fabric, it sits lightly on the face without slipping. The adjustable eye flap and elastic band ensure a secure and dignified fit throughout the day.',
    shortDescription: 'Breathable crepe niqab with adjustable fit for all-day comfort.',
    price: 35,
    originalPrice: 48,
    discount: 27,
    category: 'Burqa',
    colors: ['Black', 'Navy', 'Dark Brown'],
    sizes: ['One Size'],
  },
  {
    id: 7,
    name: 'Blossom Chiffon Scarf',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'The Blossom Chiffon Scarf carries the lightness of petals in every fold. Printed with an abstract floral motif in muted pastels, this scarf adds a poetic softness to any outfit. Its generous length allows for creative styling, from loose wraps to elegant drapes.',
    shortDescription: 'Floral chiffon scarf in dreamy pastel tones.',
    price: 32,
    originalPrice: 45,
    discount: 29,
    category: 'Scarf',
    isNew: true,
    colors: ['Blush & Ivory', 'Mint & White', 'Lavender & Beige'],
    sizes: ['One Size'],
  },
  {
    id: 8,
    name: 'Modern Fit Abaya',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'For the contemporary modest woman, the Modern Fit Abaya combines a tailored silhouette with traditional values. Cut slightly slimmer through the body with a subtle flare at the hem, it moves gracefully without excess volume. Crafted from premium suede fabric for a rich, matte finish.',
    shortDescription: 'Tailored suede abaya with a contemporary silhouette.',
    price: 115,
    originalPrice: 155,
    discount: 26,
    category: 'Abaya',
    isBestSeller: true,
    colors: ['Black', 'Camel', 'Dusty Rose'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 9,
    name: 'Velvet Luxe Hijab',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'The Velvet Luxe Hijab brings opulence to modest dressing. Crafted from premium crushed velvet, it offers a rich texture that is both striking and tasteful. The fabric has a beautiful drape and holds its style throughout the day, making it ideal for evening occasions and celebrations.',
    shortDescription: 'Crushed velvet hijab for evenings of elegant occasions.',
    price: 44,
    originalPrice: 60,
    discount: 27,
    category: 'Hijab',
    isNew: true,
    colors: ['Deep Burgundy', 'Emerald', 'Midnight Black', 'Antique Gold'],
    sizes: ['One Size'],
  },
  {
    id: 10,
    name: 'Heritage Embroidered Burqa',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'The Heritage Embroidered Burqa is a celebration of artisanal craftsmanship. Intricate floral embroidery adorns the border and eye panel, paying homage to traditional modest dress while remaining wearable in the modern world. Made from pure cotton voile for maximum breathability.',
    shortDescription: 'Artisan-embroidered burqa in breathable cotton voile.',
    price: 72,
    originalPrice: 98,
    discount: 27,
    category: 'Burqa',
    colors: ['Black with Gold', 'White with Silver', 'Beige with Copper'],
    sizes: ['One Size', 'Plus Size'],
  },
  {
    id: 11,
    name: 'Cashmere Comfort Scarf',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'Unrivalled in softness, the Cashmere Comfort Scarf is a winter essential for the discerning modest dresser. Woven from a cashmere blend, it wraps luxuriously around the shoulders, providing warmth without bulk. The neutral palette ensures versatile pairing with any outfit.',
    shortDescription: 'Cashmere-blend scarf for warm, effortless winter styling.',
    price: 65,
    originalPrice: 90,
    discount: 28,
    category: 'Scarf',
    isBestSeller: true,
    colors: ['Camel', 'Oatmeal', 'Slate Grey', 'Warm White'],
    sizes: ['One Size'],
  },
  {
    id: 12,
    name: 'Graceful Open Abaya',
    image: '/placeholder.png',
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    description:
      'The Graceful Open Abaya is designed to layer beautifully over any outfit. Its open-front silhouette with wide sleeves creates an effortlessly modest look that flows with every step. Made from lightweight crepe, it is ideal for warmer climates and all-year styling.',
    shortDescription: 'Lightweight open-front abaya, perfect for layering.',
    price: 78,
    originalPrice: 105,
    discount: 26,
    category: 'Abaya',
    isNew: true,
    colors: ['Black', 'Nude Beige', 'Dove Grey'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
]

export default products
