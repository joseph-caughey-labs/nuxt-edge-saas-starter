import Stripe from 'stripe'
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const secret = config.stripeWebhookSecret
  const key = config.stripeSecretKey
  if (!secret || !key) {
    setResponseStatus(event, 500)
    return { error: 'Stripe webhook not configured' }
  }

  const raw = await readRawBody(event, 'utf-8')
  const sig = getHeader(event, 'stripe-signature') as string
  const stripe = new Stripe(key, { apiVersion: '2024-06-20' })

  try {
    const evt = stripe.webhooks.constructEvent(raw!, sig, secret)
    // handle events
    switch (evt.type) {
      case 'checkout.session.completed':
        // TODO: mark user as subscribed
        break
    }
  } catch (err: any) {
    setResponseStatus(event, 400)
    return { error: `Webhook Error: ${err.message}` }
  }

  return { received: true }
})
