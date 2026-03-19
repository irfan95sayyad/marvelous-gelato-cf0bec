import { Link, createFileRoute, useSearch } from '@tanstack/react-router'
import { useState, useMemo } from 'react'
import products from '@/data/products'
import type { Product } from '@/data/products'
import { WhatsAppButton } from '@/components/WhatsAppButton'

export const Route = createFileRoute('/shop')({
  component: ShopPage,
  validateSearch: (search: Record<string, unknown>) => ({
    category: (search.category as string) || '',
    filter: (search.filter as string) || '',
    q: (search.q as string) || '',
  }),
})

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="product-card bg-white border border-[#f0ebe4]">
      <Link to="/products/$productId" params={{ productId: product.id.toString() }} className="block no-underline">
        <div className="relative overflow-hidden aspect-[3/4] bg-[#f5f0eb]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            <span className="discount-badge text-xs px-2 py-0.5 font-bold tracking-wide">
              {product.discount}% OFF
            </span>
            {product.isNew && (
              <span className="bg-[#0a0a0a] text-white text-xs px-2 py-0.5 font-medium tracking-wide">
                NEW
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-[#f9e4e8] text-[#0a0a0a] text-xs px-2 py-0.5 font-medium tracking-wide">
                BESTSELLER
              </span>
            )}
          </div>
        </div>
        <div className="p-4">
          <p className="text-xs text-[#c9a96e] tracking-[0.12em] uppercase mb-1">{product.category}</p>
          <h3 className="text-sm font-semibold text-[#0a0a0a] mb-2 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            {product.name}
          </h3>
          <p className="text-xs text-[#6b6560] mb-3 leading-relaxed line-clamp-2">{product.shortDescription}</p>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#0a0a0a]">${product.price}</span>
            <span className="text-xs text-[#9e9890] line-through">${product.originalPrice}</span>
            <span className="text-xs text-[#c9a96e] ml-auto">Save ${product.originalPrice - product.price}</span>
          </div>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <WhatsAppButton productName={product.name} size="sm" className="w-full justify-center text-xs" />
      </div>
    </div>
  )
}

const categories = ['All', 'Abaya', 'Hijab', 'Scarf', 'Burqa']
const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $30', min: 0, max: 30 },
  { label: '$30 – $60', min: 30, max: 60 },
  { label: '$60 – $100', min: 60, max: 100 },
  { label: 'Over $100', min: 100, max: Infinity },
]

function ShopPage() {
  const search = useSearch({ from: '/shop' })
  const [selectedCategory, setSelectedCategory] = useState(search.category || 'All')
  const [selectedPrice, setSelectedPrice] = useState(0)
  const [query, setQuery] = useState(search.q || '')
  const [sortBy, setSortBy] = useState('default')

  const filtered = useMemo(() => {
    let list = [...products]

    if (search.filter === 'new') list = list.filter((p) => p.isNew)
    if (search.filter === 'bestseller') list = list.filter((p) => p.isBestSeller)

    if (selectedCategory && selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory)
    }

    const range = priceRanges[selectedPrice]
    list = list.filter((p) => p.price >= range.min && p.price <= range.max)

    if (query) {
      const q = query.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sortBy === 'discount') list.sort((a, b) => b.discount - a.discount)

    return list
  }, [selectedCategory, selectedPrice, query, sortBy, search.filter])

  const pageTitle =
    search.filter === 'new'
      ? 'New Arrivals'
      : search.filter === 'bestseller'
        ? 'Best Sellers'
        : 'All Products'

  return (
    <div className="min-h-screen bg-white">
      {/* Page Hero */}
      <div className="bg-[#f5f0eb] py-14 px-4 text-center">
        <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-3">ModestFlow</p>
        <h1 className="text-4xl text-[#0a0a0a]" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
          {pageTitle}
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#e8ddd0] bg-white text-sm placeholder-[#9e9890] focus:border-[#c9a96e]"
            />
          </div>
          {/* Category */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2.5 border border-[#e8ddd0] bg-white text-sm text-[#0a0a0a] min-w-[160px]"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c === 'All' ? 'All Categories' : c + 's'}</option>
            ))}
          </select>
          {/* Price */}
          <select
            value={selectedPrice}
            onChange={(e) => setSelectedPrice(Number(e.target.value))}
            className="px-4 py-2.5 border border-[#e8ddd0] bg-white text-sm text-[#0a0a0a] min-w-[160px]"
          >
            {priceRanges.map((r, i) => (
              <option key={i} value={i}>{r.label}</option>
            ))}
          </select>
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2.5 border border-[#e8ddd0] bg-white text-sm text-[#0a0a0a] min-w-[160px]"
          >
            <option value="default">Sort By: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
          </select>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-4 py-1.5 text-xs font-medium tracking-[0.1em] uppercase border transition-colors duration-200 ${
                selectedCategory === c
                  ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                  : 'bg-white text-[#6b6560] border-[#e8ddd0] hover:border-[#c9a96e] hover:text-[#c9a96e]'
              }`}
            >
              {c === 'All' ? 'All' : c + 's'}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <p className="text-xs text-[#9e9890] mb-6 tracking-wide">
          Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-4xl mb-4">🔍</p>
            <h3 className="text-xl font-medium text-[#0a0a0a] mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              No products found
            </h3>
            <p className="text-sm text-[#9e9890]">Try adjusting your filters or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
