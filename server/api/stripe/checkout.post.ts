import Stripe from 'stripe'
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const key = config.stripeSecretKey
  const price = config.stripePriceId
  if (!key || !price) {
    setResponseStatus(event, 500)
    return { error: 'Stripe not configured' }
  }
  const stripe = new Stripe(key, { apiVersion: '2024-06-20' })
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [{ price, quantity: 1 }],
    success_url: `${getRequestURL(event).origin}/dashboard?success=1`,
    cancel_url: `${getRequestURL(event).origin}/dashboard?canceled=1`,
  })
  return sendRedirect(event, session.url!, 303)
})
