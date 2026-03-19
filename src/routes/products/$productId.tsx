import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'
import { BuyButton } from '@/components/BuyButton'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { useState } from 'react'

export const Route = createFileRoute('/products/$productId')({
  component: ProductDetailPage,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Product not found')
    return product
  },
})

function ProductDetailPage() {
  const product = Route.useLoaderData()
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-[#f5f0eb] py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-[#9e9890]">
          <Link to="/" className="no-underline hover:text-[#c9a96e] transition-colors">Home</Link>
          <span>›</span>
          <Link to="/shop" className="no-underline hover:text-[#c9a96e] transition-colors">Shop</Link>
          <span>›</span>
          <span className="text-[#0a0a0a]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="aspect-[3/4] bg-[#f5f0eb] overflow-hidden mb-3">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-square w-20 border-2 overflow-hidden transition-colors ${
                      selectedImage === i ? 'border-[#c9a96e]' : 'border-[#e8ddd0]'
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            {/* Badges */}
            <div className="flex gap-2 mb-4">
              <span className="discount-badge text-xs px-2 py-0.5 font-bold tracking-wide">
                {product.discount}% OFF
              </span>
              {product.isNew && (
                <span className="bg-[#0a0a0a] text-white text-xs px-2 py-0.5 font-medium tracking-wide">NEW</span>
              )}
              {product.isBestSeller && (
                <span className="bg-[#f9e4e8] text-[#0a0a0a] text-xs px-2 py-0.5 font-medium tracking-wide">BESTSELLER</span>
              )}
            </div>

            <p className="text-xs text-[#c9a96e] tracking-[0.2em] uppercase mb-2">{product.category}</p>
            <h1
              className="text-3xl sm:text-4xl text-[#0a0a0a] mb-4 leading-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 }}
            >
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-[#0a0a0a]">${product.price}</span>
              <span className="text-lg text-[#9e9890] line-through">${product.originalPrice}</span>
              <span className="text-sm text-[#c9a96e] font-medium">
                You save ${product.originalPrice - product.price}
              </span>
            </div>

            <p className="text-[#3a3530] leading-relaxed mb-8 text-sm">{product.description}</p>

            <hr className="section-divider mb-6" />

            {/* Color Selection */}
            {product.colors.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-medium tracking-[0.15em] uppercase text-[#0a0a0a] mb-3">
                  Color: <span className="text-[#c9a96e]">{selectedColor || 'Select'}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 text-xs border transition-colors duration-200 ${
                        selectedColor === color
                          ? 'border-[#c9a96e] bg-[#f5f0eb] text-[#0a0a0a]'
                          : 'border-[#e8ddd0] text-[#6b6560] hover:border-[#c9a96e]'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes.length > 1 && (
              <div className="mb-8">
                <p className="text-xs font-medium tracking-[0.15em] uppercase text-[#0a0a0a] mb-3">
                  Size: <span className="text-[#c9a96e]">{selectedSize || 'Select'}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-10 text-xs border transition-colors duration-200 ${
                        selectedSize === size
                          ? 'border-[#c9a96e] bg-[#f5f0eb] text-[#0a0a0a]'
                          : 'border-[#e8ddd0] text-[#6b6560] hover:border-[#c9a96e]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3">
              <WhatsAppButton productName={product.name} size="lg" className="w-full justify-center" />
              <BuyButton productId={product.id} className="w-full" />
            </div>

            <hr className="section-divider my-6" />

            {/* Perks */}
            <div className="grid grid-cols-2 gap-4 text-xs text-[#6b6560]">
              {[
                { icon: '🚚', text: 'Free shipping over $60' },
                { icon: '🔄', text: '30-day returns' },
                { icon: '🔒', text: 'Secure payment' },
                { icon: '🌿', text: 'Premium quality fabrics' },
              ].map((p, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span>{p.icon}</span>
                  <span>{p.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <div className="text-center mb-10">
              <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-3">You Might Also Love</p>
              <h2 className="text-3xl text-[#0a0a0a]" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
                Related {product.category}s
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {relatedProducts.map((rp) => (
                <div key={rp.id} className="product-card bg-white border border-[#f0ebe4]">
                  <Link to="/products/$productId" params={{ productId: rp.id.toString() }} className="block no-underline">
                    <div className="aspect-[3/4] bg-[#f5f0eb] overflow-hidden">
                      <img src={rp.image} alt={rp.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-semibold text-[#0a0a0a] mb-1 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                        {rp.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#0a0a0a] text-sm">${rp.price}</span>
                        <span className="text-xs text-[#9e9890] line-through">${rp.originalPrice}</span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
