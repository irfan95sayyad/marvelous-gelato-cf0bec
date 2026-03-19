import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { WhatsAppButton } from '@/components/WhatsAppButton'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const WHATSAPP_NUMBER = '923001234567'
const WHATSAPP_GENERAL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, I want to browse ModestFlow collections')}`

const categories = [
  { name: 'Abayas', slug: 'Abaya', description: 'Flowing & Elegant', emoji: '🕌' },
  { name: 'Hijabs', slug: 'Hijab', description: 'Soft & Versatile', emoji: '🌸' },
  { name: 'Scarves', slug: 'Scarf', description: 'Luxurious Layers', emoji: '✨' },
  { name: 'Burqas', slug: 'Burqa', description: 'Grace & Coverage', emoji: '🌙' },
]

const testimonials = [
  {
    name: 'Fatima Al-Hassan',
    location: 'Dubai, UAE',
    text: 'ModestFlow has completely transformed my wardrobe. Every piece is crafted with such care — the quality is unmatched and I receive compliments every time I wear my Midnight Elegance Abaya.',
    rating: 5,
  },
  {
    name: 'Aisha Rahman',
    location: 'London, UK',
    text: 'I was searching for modest fashion that truly felt premium and this is exactly what ModestFlow delivers. The Rose Petal Hijab drapes like a dream. I have ordered three times already!',
    rating: 5,
  },
  {
    name: 'Noor Khalid',
    location: 'Karachi, Pakistan',
    text: 'The packaging alone made me feel special. Inside was the most beautiful Cashmere Scarf I have ever owned. ModestFlow understands that modest dressing is an art form.',
    rating: 5,
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-[#c9a96e] text-sm">★</span>
      ))}
    </div>
  )
}

function ProductCard({ product }: { product: typeof products[0] }) {
  return (
    <div className="product-card bg-white border border-[#f0ebe4]">
      <Link to="/products/$productId" params={{ productId: product.id.toString() }} className="block no-underline">
        <div className="relative overflow-hidden aspect-[3/4] bg-[#f5f0eb]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          {/* Badges */}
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
          </div>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <WhatsAppButton productName={product.name} size="sm" className="w-full justify-center text-xs" />
      </div>
    </div>
  )
}

function HomePage() {
  const featuredProducts = products.filter((p) => p.isBestSeller).slice(0, 4)
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4)

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#c9a96e] blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#c9a96e] blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <p className="text-xs tracking-[0.3em] text-[#c9a96e] uppercase mb-6 animate-on-load animate-fade-in">
            Premium Modest Fashion
          </p>
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight animate-on-load animate-fade-in-up animate-delay-100"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 }}
          >
            Grace in Modesty,
            <br />
            <span className="gold-text italic">Flow in Style</span>
          </h1>
          <p className="text-[#9e9890] text-lg max-w-xl mx-auto mb-10 leading-relaxed animate-on-load animate-fade-in-up animate-delay-200">
            Discover our curated collection of Abayas, Hijabs, Scarves and Burqas — where elegance meets cultural grace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-on-load animate-fade-in-up animate-delay-300">
            <Link
              to="/shop"
              className="px-8 py-4 bg-[#c9a96e] text-[#0a0a0a] font-medium tracking-[0.1em] uppercase text-sm no-underline hover:bg-[#e8d5a3] transition-colors duration-200"
            >
              Explore Collection
            </Link>
            <a
              href={WHATSAPP_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white text-white font-medium tracking-[0.1em] uppercase text-sm no-underline hover:bg-white hover:text-[#0a0a0a] transition-colors duration-200"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Limited-Time Offer Banner */}
      <section className="offer-banner py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-center">
            <div className="animate-float">
              <span className="text-[#c9a96e] text-2xl">✦</span>
            </div>
            <p className="text-white text-sm tracking-widest uppercase font-medium">
              Limited Time Offer — Up to 31% OFF on selected pieces
            </p>
            <Link
              to="/shop"
              className="text-xs bg-[#c9a96e] text-[#0a0a0a] px-4 py-2 font-bold tracking-[0.12em] uppercase no-underline hover:bg-[#e8d5a3] transition-colors"
            >
              Shop Now
            </Link>
            <div className="animate-float animate-delay-300">
              <span className="text-[#c9a96e] text-2xl">✦</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-3">Browse By Category</p>
          <h2 className="text-4xl text-[#0a0a0a]" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
            Our Collections
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to="/shop"
              search={{ category: cat.slug } as any}
              className="no-underline group"
            >
              <div className="category-card relative bg-[#f5f0eb] aspect-[3/4] flex items-end overflow-hidden transition-transform duration-300 group-hover:scale-[1.02]">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50"></div>
                <div className="relative p-5 w-full">
                  <div className="text-3xl mb-2">{cat.emoji}</div>
                  <h3 className="text-white font-semibold text-lg" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {cat.name}
                  </h3>
                  <p className="text-white/70 text-xs tracking-wide">{cat.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <hr className="section-divider mx-8" />

      {/* Best Sellers */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-3">Most Loved</p>
          <h2 className="text-4xl text-[#0a0a0a]" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
            Best Sellers
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/shop"
            search={{ filter: 'bestseller' } as any}
            className="inline-block px-8 py-3 border border-[#0a0a0a] text-[#0a0a0a] text-sm font-medium tracking-[0.1em] uppercase no-underline hover:bg-[#0a0a0a] hover:text-white transition-colors duration-200"
          >
            View All Best Sellers
          </Link>
        </div>
      </section>

      <hr className="section-divider mx-8" />

      {/* New Arrivals */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-3">Fresh In</p>
          <h2 className="text-4xl text-[#0a0a0a]" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
            New Arrivals
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/shop"
            search={{ filter: 'new' } as any}
            className="inline-block px-8 py-3 border border-[#0a0a0a] text-[#0a0a0a] text-sm font-medium tracking-[0.1em] uppercase no-underline hover:bg-[#0a0a0a] hover:text-white transition-colors duration-200"
          >
            View All New Arrivals
          </Link>
        </div>
      </section>

      {/* Offer Banner Mid */}
      <section className="bg-[#f5f0eb] py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-4">Exclusive Offer</p>
          <h2 className="text-3xl sm:text-4xl text-[#0a0a0a] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
            Order on WhatsApp & Get<br />
            <span style={{ color: '#c9a96e' }}>Free Express Shipping</span>
          </h2>
          <p className="text-[#6b6560] mb-8 text-sm leading-relaxed max-w-md mx-auto">
            Place your order directly through WhatsApp and receive personalised styling assistance along with complimentary express shipping on orders above $60.
          </p>
          <a
            href={WHATSAPP_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white font-medium tracking-wide no-underline hover:bg-[#128C7E] transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat & Order on WhatsApp
          </a>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-3">Our Community</p>
          <h2 className="text-4xl text-[#0a0a0a]" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
            What Our Customers Say
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card p-7">
              <StarRating count={t.rating} />
              <p className="text-[#3a3530] text-sm leading-relaxed mt-4 mb-5 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-semibold text-[#0a0a0a] text-sm">{t.name}</p>
                <p className="text-xs text-[#9e9890]">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values Strip */}
      <section className="bg-[#0a0a0a] py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: '🌿', title: 'Premium Quality', desc: 'Finest fabrics, ethically sourced' },
            { icon: '📦', title: 'Fast Shipping', desc: 'Worldwide delivery within 5-7 days' },
            { icon: '🔄', title: 'Easy Returns', desc: '30-day hassle-free return policy' },
            { icon: '💬', title: 'Personal Styling', desc: 'WhatsApp assistance available' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <span className="text-2xl">{item.icon}</span>
              <h4 className="text-white text-sm font-semibold tracking-wide">{item.title}</h4>
              <p className="text-[#6b6560] text-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
