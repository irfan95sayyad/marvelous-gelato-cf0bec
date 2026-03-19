import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-[#f5f0eb]">
      <div className="bg-white p-12 text-center max-w-lg w-full">
        <div className="text-5xl mb-6 text-[#9e9890]">×</div>
        <p className="text-xs tracking-[0.25em] text-[#c9a96e] uppercase mb-3">Checkout Cancelled</p>
        <h1
          className="text-3xl text-[#0a0a0a] mb-4"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 }}
        >
          No Charges Were Made
        </h1>
        <p className="text-[#6b6560] mb-8 text-sm leading-relaxed">
          Your checkout was cancelled and no payment was processed. Your cart items are still saved — feel free to continue browsing.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/shop"
            className="inline-block px-8 py-3 bg-[#0a0a0a] text-white text-sm font-medium tracking-[0.1em] uppercase no-underline hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-colors duration-200"
          >
            Return to Shop
          </Link>
          <Link
            to="/"
            className="inline-block px-8 py-3 border border-[#0a0a0a] text-[#0a0a0a] text-sm font-medium tracking-[0.1em] uppercase no-underline hover:bg-[#f5f0eb] transition-colors duration-200"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
