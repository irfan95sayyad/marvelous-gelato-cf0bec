import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

const WHATSAPP_NUMBER = '923001234567'

function ContactPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello ModestFlow, I have a question about your products.')}`

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-[#f5f0eb] py-20 px-4 text-center">
        <p className="text-xs tracking-[0.3em] text-[#c9a96e] uppercase mb-4">Get In Touch</p>
        <h1
          className="text-4xl sm:text-5xl text-[#0a0a0a] mb-4"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 }}
        >
          Contact Us
        </h1>
        <p className="text-[#6b6560] max-w-md mx-auto text-sm leading-relaxed">
          We would love to hear from you. Reach out through any of the channels below and our team will respond with warmth and care.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl text-[#0a0a0a] mb-8" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
              Reach Us Directly
            </h2>

            <div className="space-y-6">
              {/* WhatsApp - Primary */}
              <div className="bg-[#f5f0eb] p-6 border-l-4 border-[#25D366]">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#25D366] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#0a0a0a] mb-1">WhatsApp (Preferred)</p>
                    <p className="text-[#0a0a0a] font-medium mb-1">+92 300 123 4567</p>
                    <p className="text-xs text-[#6b6560] mb-3">Available Mon–Sat, 9am–8pm (PKT)</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white text-xs font-medium no-underline hover:bg-[#128C7E] transition-colors duration-200"
                    >
                      Start WhatsApp Chat
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-5 border border-[#f0ebe4]">
                <div className="w-10 h-10 bg-[#f5f0eb] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#c9a96e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#0a0a0a] mb-1">Email</p>
                  <a href="mailto:hello@modestflow.com" className="text-[#0a0a0a] text-sm hover:text-[#c9a96e] transition-colors no-underline">
                    hello@modestflow.com
                  </a>
                  <p className="text-xs text-[#6b6560] mt-1">We respond within 24 hours</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4 p-5 border border-[#f0ebe4]">
                <div className="w-10 h-10 bg-[#f5f0eb] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#c9a96e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#0a0a0a] mb-1">Studio Address</p>
                  <p className="text-sm text-[#3a3530]">ModestFlow Studio<br />Block 7, Clifton<br />Karachi, Pakistan</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 p-5 border border-[#f0ebe4]">
                <div className="w-10 h-10 bg-[#f5f0eb] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#c9a96e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#0a0a0a] mb-2">Business Hours</p>
                  <div className="text-xs text-[#6b6560] space-y-1">
                    <div className="flex justify-between gap-8"><span>Monday – Friday</span><span className="text-[#0a0a0a]">9:00am – 8:00pm</span></div>
                    <div className="flex justify-between gap-8"><span>Saturday</span><span className="text-[#0a0a0a]">10:00am – 6:00pm</span></div>
                    <div className="flex justify-between gap-8"><span>Sunday</span><span className="text-[#9e9890]">Closed</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl text-[#0a0a0a] mb-8" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 500 }}>
              Send a Message
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const form = e.currentTarget
                const name = (form.elements.namedItem('name') as HTMLInputElement).value
                const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value
                const text = `Hello ModestFlow, my name is ${name}. ${message}`
                window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank')
              }}
              className="space-y-5"
            >
              <div>
                <label className="block text-xs font-medium tracking-[0.1em] uppercase text-[#0a0a0a] mb-2">
                  Your Name
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Fatima Hassan"
                  className="w-full px-4 py-3 border border-[#e8ddd0] bg-white text-sm placeholder-[#9e9890]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium tracking-[0.1em] uppercase text-[#0a0a0a] mb-2">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-[#e8ddd0] bg-white text-sm placeholder-[#9e9890]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium tracking-[0.1em] uppercase text-[#0a0a0a] mb-2">
                  Subject
                </label>
                <select
                  name="subject"
                  className="w-full px-4 py-3 border border-[#e8ddd0] bg-white text-sm text-[#0a0a0a]"
                >
                  <option>Product Enquiry</option>
                  <option>Order Status</option>
                  <option>Returns & Exchanges</option>
                  <option>Wholesale / Bulk Orders</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium tracking-[0.1em] uppercase text-[#0a0a0a] mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full px-4 py-3 border border-[#e8ddd0] bg-white text-sm placeholder-[#9e9890] resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-[#0a0a0a] text-white text-sm font-medium tracking-[0.1em] uppercase hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-colors duration-200"
              >
                Send via WhatsApp
              </button>
              <p className="text-xs text-[#9e9890] text-center">
                Submitting this form will open WhatsApp with your message pre-filled.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
