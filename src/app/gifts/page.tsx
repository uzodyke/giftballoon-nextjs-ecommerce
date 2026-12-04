import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, Gift, Heart, ShieldCheck, Truck, PenLine, Sparkles, ArrowRight } from 'lucide-react'
import { products, Product } from '@/data/products'
import { calculateDeliveryFee } from '@/lib/pricing'

// One-page landing page for paid social traffic (Facebook/Instagram ads).
// Every claim here must stay true to products.ts, pricing.ts and /returnpolicy.

export const metadata: Metadata = {
  title: 'Balloon Gifts They’ll Actually Remember | GiftBalloon',
  description:
    'Handmade balloon gift boxes with roses, chocolates and your own personal message. Delivered across the UK.',
}

const deliveryFee = calculateDeliveryFee(0)
const inStock = products.filter(p => p.inStock)
const fromPrice = Math.min(...inStock.map(p => p.price))

// Landing-page-only photo swaps, where a better-proportioned shot exists than the shop's main image.
const landingImages: Record<string, string> = {
  'scarlet-elegance': '/images/scarlet-elegance-2-55.jpg',
}
const imageFor = (p: Product) => landingImages[p.id] ?? p.image

const byIds = (ids: string[]) =>
  ids.map(id => inStock.find(p => p.id === id)).filter((p): p is Product => Boolean(p))

const festive = inStock.filter(p => p.category === 'Festive')
const bestsellers = byIds(['the-royal-rose', 'the-cherished-teddy', 'scarlet-elegance', 'golden-elegance'])
const shownIds = new Set([...festive, ...bestsellers].map(p => p.id))
const everythingElse = inStock.filter(p => !shownIds.has(p.id))

function Cta({ children = 'Pick Your Gift Now', href = '#gifts' }: { children?: React.ReactNode; href?: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-pink-600 px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-pink-700 hover:shadow-xl"
    >
      {children} <ArrowRight className="h-5 w-5" />
    </a>
  )
}

function GiftCard({ product, tag }: { product: Product; tag?: string }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-white">
        <img src={imageFor(product)} alt={product.name} className="h-full w-full object-contain transition group-hover:scale-105" />
        {tag && (
          <span className="absolute left-3 top-3 rounded-full bg-pink-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
            {tag}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
        <p className="mt-1 line-clamp-2 flex-1 text-sm text-gray-600">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-2xl font-extrabold text-gray-900">£{product.price.toFixed(2)}</span>
          <span className="rounded-lg bg-pink-600 px-4 py-2 text-sm font-semibold text-white group-hover:bg-pink-700">
            Choose this gift
          </span>
        </div>
      </div>
    </Link>
  )
}

export default function GiftsLandingPage() {
  return (
    <div className="bg-white text-gray-900">
      {/* 1. HOOK — call out the reader and the problem */}
      <section className="bg-gradient-to-b from-pink-50 to-white px-4 pb-16 pt-12 text-center">
        <p className="mx-auto mb-4 inline-block rounded-full bg-pink-100 px-4 py-1 text-sm font-semibold text-pink-700">
          🎄 Christmas &amp; New Year gifts now available
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
          Flowers die in a week. Gift cards get forgotten.
          <span className="block text-pink-600">This is the gift they’ll photograph, post, and remember.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          A handmade balloon gift box with roses, chocolates and <strong>your own words</strong> on the balloon,
          delivered to their door. You order in about two minutes, and it looks like you spent hours on it.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3">
          <Cta />
          <p className="text-sm text-gray-500">
            From £{fromPrice.toFixed(2)} · UK delivery £{deliveryFee.toFixed(2)} · Protected by our arrive-perfect promise
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-3 sm:gap-6">
          {byIds(['the-christmas-magic', 'scarlet-elegance', 'the-festive-elegance']).map(p => (
            <img key={p.id} src={imageFor(p)} alt={p.name} className="aspect-[3/4] w-full rounded-2xl bg-white object-contain shadow-lg" />
          ))}
        </div>
      </section>

      {/* 2. PROBLEM — agitate the "boring gift" pain */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-extrabold">Be honest: when did a gift last make them stop and say “wow”?</h2>
          <ul className="mt-8 space-y-4 text-lg text-gray-700">
            {[
              'You run out of ideas and buy the same thing as last year.',
              'You panic-buy something “nice” that ends up in a drawer.',
              'You want them to know you really thought about it, but there’s no time to plan.',
            ].map(t => (
              <li key={t} className="flex gap-3">
                <span className="mt-1 text-pink-600">✗</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-xl font-semibold">
            The fix isn’t spending more. It’s giving something <span className="text-pink-600">they didn’t see coming.</span>
          </p>
        </div>
      </section>

      {/* 3. VALUE STACK — everything they get */}
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-extrabold">Here’s everything you get in one order</h2>
          <div className="mt-10 space-y-4">
            {[
              { icon: Sparkles, title: 'A handmade balloon centrepiece', body: 'Each one is put together by hand. They’re built to look good in photos, so expect them to end up on Instagram.' },
              { icon: PenLine, title: 'Your own personal message', body: 'Add up to 30 characters, like their name, an in-joke or “Marry me?”. That’s what makes it their gift and nobody else’s.' },
              { icon: Gift, title: 'Gifts inside the box', body: 'Many of our boxes include red roses, Ferrero Rocher, Maltesers or a soft teddy. Check each gift’s description to see what’s in it.' },
              { icon: Truck, title: 'Delivered to their door', body: `UK delivery for a flat £${deliveryFee.toFixed(2)}. No wrapping, no queues, no trip to the post office.` },
              { icon: ShieldCheck, title: 'Our arrive-perfect promise', body: 'If it arrives burst, deflated or damaged, we replace it or refund you. More on this below.' },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="flex items-center gap-2 font-bold"><Check className="h-5 w-5 text-green-600" />{title}</h3>
                  <p className="mt-1 text-gray-600">{body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border-2 border-pink-600 bg-white p-6 text-center">
            <p className="text-gray-600">Roses, chocolates, a teddy and a personalised balloon. Buy them separately and arrange it yourself?</p>
            <p className="mt-2 text-2xl font-extrabold">
              Or get it done for you, ready to impress, from <span className="text-pink-600">£{fromPrice.toFixed(2)}</span>.
            </p>
            <div className="mt-6"><Cta>Show Me The Gifts</Cta></div>
          </div>
        </div>
      </section>

      {/* 4. THE OFFER — products, grouped so choice is easy */}
      <section id="gifts" className="scroll-mt-20 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          {festive.length > 0 && (
            <>
              <h2 className="text-center text-3xl font-extrabold">🎄 Christmas &amp; New Year</h2>
              <p className="mt-2 text-center text-gray-600">December is our busiest month. Order early to get the delivery date you want.</p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {festive.map(p => <GiftCard key={p.id} product={p} tag="Festive" />)}
              </div>
            </>
          )}

          <h2 className="mt-16 text-center text-3xl font-extrabold">❤️ Most-loved gifts</h2>
          <p className="mt-2 text-center text-gray-600">For birthdays, anniversaries, thank-yous and “just because”.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map(p => <GiftCard key={p.id} product={p} tag="Popular" />)}
          </div>

          {everythingElse.length > 0 && (
            <>
              <h2 className="mt-16 text-center text-3xl font-extrabold">✨ The full collection</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {everythingElse.map(p => <GiftCard key={p.id} product={p} />)}
              </div>
            </>
          )}
        </div>
      </section>

      {/* 5. GUARANTEE — risk reversal (must match /returnpolicy) */}
      <section className="bg-pink-600 px-4 py-16 text-white">
        <div className="mx-auto max-w-3xl text-center">
          <ShieldCheck className="mx-auto h-16 w-16" />
          <h2 className="mt-4 text-3xl font-extrabold">The Arrive-Perfect Promise</h2>
          <p className="mt-4 text-lg text-pink-50">
            If your gift arrives burst, deflated or damaged, tell us within 24 hours of delivery and we’ll
            <strong className="text-white"> replace it, or refund you</strong> if a replacement isn’t possible.
            The risk is on us, not you.
          </p>
          <Link href="/returnpolicy" className="mt-4 inline-block text-sm text-pink-100 underline">
            Read the full policy
          </Link>
        </div>
      </section>

      {/* 6. OBJECTIONS — FAQ */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-extrabold">Questions people ask before ordering</h2>
          <div className="mt-8 space-y-3">
            {[
              { q: 'How much is delivery?', a: `A flat £${deliveryFee.toFixed(2)} on every UK order.` },
              { q: 'Can I add my own message?', a: 'Yes. Type up to 30 characters when you order, such as a name, “Happy Birthday Mum” or “Marry me?”.' },
              { q: 'Can I send it straight to someone else?', a: 'Yes. Enter their address at checkout and it goes straight to their door.' },
              { q: 'How long do the balloons last?', a: 'Foil balloons usually last several days and latex balloons less. That’s how helium works, and it’s why every arrangement is made fresh for your order.' },
              { q: 'What if something goes wrong?', a: 'If it arrives burst, deflated or damaged, contact us within 24 hours and we’ll replace it or refund you.' },
              { q: 'Is payment secure?', a: 'Yes. Payments are processed by Stripe, and we never see or store your card details.' },
            ].map(({ q, a }) => (
              <details key={q} className="group rounded-xl border border-gray-200 p-5 open:bg-pink-50">
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  <span className="mr-2 text-pink-600 group-open:hidden">+</span>
                  <span className="mr-2 hidden text-pink-600 group-open:inline">−</span>
                  {q}
                </summary>
                <p className="mt-3 text-gray-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA — restate the offer and urgency */}
      <section className="bg-gray-900 px-4 py-16 text-center text-white">
        <Heart className="mx-auto h-12 w-12 text-pink-500" />
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold sm:text-4xl">
          Make them feel like the most important person in the room.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
          You get a handmade balloon gift with your own message, delivered to their door and covered by our arrive-perfect promise,
          from £{fromPrice.toFixed(2)}. Christmas dates book up fast.
        </p>
        <div className="mt-8"><Cta>Choose Their Gift</Cta></div>
      </section>
    </div>
  )
}
