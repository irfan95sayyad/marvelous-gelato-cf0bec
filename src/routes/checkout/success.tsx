import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-[#f5f0eb]">
      <div className="bg-white p-12 text-center max-w-lg w-full">
        <div className="text-5xl mb-6">✦</div>
        <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-3">Order Confirmed</p>
        <h1
          className="text-3xl text-[#0a0a0a] mb-4"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 }}
        >
          Thank You for Your Order
        </h1>
        <p className="text-[#6b6560] mb-8 text-sm leading-relaxed">
          Your payment was successful and your order is being lovingly prepared. You will receive a confirmation email shortly.
        </p>
        <Link
          to="/"
          className="inline-block px-8 py-3 bg-[#0a0a0a] text-white text-sm font-medium tracking-[0.1em] uppercase no-underline hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-colors duration-200"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
