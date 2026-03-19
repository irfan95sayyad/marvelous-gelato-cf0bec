import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  const values = [
    {
      icon: '🌿',
      title: 'Ethically Sourced',
      text: 'Every fabric we use is carefully selected for its quality, sustainability, and comfort against the skin.',
    },
    {
      icon: '✂️',
      title: 'Artisan Craftsmanship',
      text: 'Each piece is crafted with meticulous attention to detail, combining traditional techniques with modern design.',
    },
    {
      icon: '💫',
      title: 'Inclusive Modesty',
      text: 'We celebrate modest fashion as a universal expression of grace, dignity, and personal identity.',
    },
    {
      icon: '🌍',
      title: 'Global Community',
      text: 'Serving women across continents who share a love for modest, elegant fashion rooted in cultural heritage.',
    },
  ]

  const team = [
    {
      name: 'Layla Hassan',
      role: 'Founder & Creative Director',
      bio: 'Born in Cairo and trained in Paris, Layla founded ModestFlow with a vision to make premium modest fashion accessible to women worldwide.',
    },
    {
      name: 'Mariam Qureshi',
      role: 'Head of Design',
      bio: 'With over a decade in textile design, Mariam brings an unparalleled eye for fabric, silhouette, and the subtle art of elegant draping.',
    },
    {
      name: 'Nadia Al-Farsi',
      role: 'Customer Experience Lead',
      bio: 'Nadia ensures every ModestFlow customer feels heard, valued, and styled with confidence from first click to final delivery.',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="hero-gradient py-24 px-4 text-center">
        <p className="text-xs tracking-[0.3em] text-[#c9a96e] uppercase mb-4">Our Story</p>
        <h1
          className="text-4xl sm:text-5xl text-white mb-6"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 }}
        >
          About <span className="gold-text">ModestFlow</span>
        </h1>
        <p className="text-[#9e9890] max-w-xl mx-auto leading-relaxed text-sm">
          Born from a passion for modest fashion that honours both faith and femininity, ModestFlow exists to dress the modern modest woman with grace and purpose.
        </p>
      </div>

      {/* Story */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-4">The Beginning</p>
        <h2 className="text-3xl text-[#0a0a0a] mb-8" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
          Dressing Modesty with Intention
        </h2>
        <div className="space-y-5 text-[#3a3530] leading-relaxed text-sm">
          <p>
            ModestFlow was founded in 2018 by Layla Hassan, a fashion designer who grew up navigating the intersection of cultural identity and modern style. Frustrated by the lack of truly premium modest fashion that felt both luxurious and true to her values, she set out to create something different.
          </p>
          <p>
            Starting with a small atelier in Dubai and a curated collection of twelve pieces, ModestFlow quickly gained a devoted following among women who had long been underserved by mainstream fashion. Word spread through community, through WhatsApp groups and Instagram stories shared amongst sisters, mothers, and friends.
          </p>
          <p>
            Today, ModestFlow ships to over 40 countries and collaborates with artisan workshops across South Asia, the Middle East, and North Africa. Every collection is a love letter to the women who wear it — a celebration of comfort, cultural grace, and quiet elegance.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#f5f0eb] py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-3">What We Stand For</p>
            <h2 className="text-3xl text-[#0a0a0a]" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-white p-7 text-center">
                <span className="text-3xl mb-4 block">{v.icon}</span>
                <h3 className="font-semibold text-[#0a0a0a] mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  {v.title}
                </h3>
                <p className="text-xs text-[#6b6560] leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-3">The People Behind ModestFlow</p>
          <h2 className="text-3xl text-[#0a0a0a]" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
            Meet Our Team
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <div key={i} className="text-center p-8 border border-[#f0ebe4]">
              <div className="w-16 h-16 rounded-full bg-[#f5f0eb] mx-auto mb-5 flex items-center justify-center text-2xl">
                👤
              </div>
              <h3 className="font-semibold text-[#0a0a0a] mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                {member.name}
              </h3>
              <p className="text-xs text-[#c9a96e] tracking-wide uppercase mb-4">{member.role}</p>
              <p className="text-xs text-[#6b6560] leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#0a0a0a] py-14 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: '40+', label: 'Countries Served' },
            { number: '12K+', label: 'Happy Customers' },
            { number: '150+', label: 'Unique Designs' },
            { number: '6', label: 'Years of Excellence' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-3xl font-bold mb-1" style={{ color: '#c9a96e', fontFamily: "'Playfair Display', Georgia, serif" }}>
                {stat.number}
              </div>
              <p className="text-xs text-[#6b6560] tracking-wide uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
