import type { Metadata } from 'next'
import Link from 'next/link'
import BlogSchema from '../../../components/BlogSchema'
import RelatedPosts from '../../../components/RelatedPosts'

const title = "Got a Package You Didn’t Order? Don’t Scan the QR Code"
const description = "Got a package you didn’t order with a QR code inside? Learn how to check it safely, spot a brushing scam, and protect your accounts if you already scanned it."
const path = '/blog/unexpected-package-qr-code-scam'
const published = '2026-12-03'
const hero = '/blog/unexpected-package-qr-code-scam/unexpected-package-qr-code.jpg'
const heroAlt = "An open cardboard package with a QR-like card inside and a phone held beside it"

export const metadata: Metadata = {
  alternates: { canonical: path },
  title,
  description,
  openGraph: {
    type: 'article',
    url: path,
    title,
    description,
    publishedTime: published,
    images: [{ url: hero, width: 1672, height: 941, alt: heroAlt }],
  },
}

export default function BlogPost() {
  return (
    <div className="py-16">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <BlogSchema title={title} description={description} url={'https://scambomb.com' + path} datePublished={published} image={'https://scambomb.com' + hero} />
        <header className="mb-8">
          <div className="mb-2 text-xs font-semibold tracking-widest text-white/60">GUIDE</div>
          <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
            Got a Package You Didn’t Order? <span className="text-[#F5C84C]">Don’t Scan the QR Code</span>
          </h1>
          <p className="mb-4 text-lg text-white/80">{description}</p>
          <time className="text-sm text-white/60" dateTime={published}>Published December 3, 2026</time>
          <p className="mt-3 text-sm text-white/70">
            By <Link href="/author/george-featherstone" className="text-white/90 underline hover:text-white">George Featherstone</Link>
            <span className="mx-1 text-white/40">·</span>
            <span>AI-assisted article</span>
          </p>
        </header>
        <figure className="not-prose mb-10 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <img src={hero} alt={heroAlt} width={1672} height={941} className="h-auto w-full" />
          <figcaption className="px-4 py-3 text-sm text-white/70">Illustration. The QR-like pattern is not a live code.</figcaption>
        </figure>
        <div className="prose prose-invert prose-lg max-w-none [&_a]:text-yellow-300 [&_a]:underline [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_li]:leading-relaxed [&_li]:text-white/80 [&_p]:mb-5 [&_p]:leading-relaxed [&_p]:text-white/80">
          <p>A package shows up with your name on it. You don’t remember ordering anything. Inside is a card with a QR code that says you can scan it to find out who sent the gift.</p>
          <p><strong>Skip the code.</strong> Open the retailer’s app or website the way you normally would and check your orders. If you think it might be a gift, ask the person who may have sent it. You don’t need the card to do either of those things.</p>
          <h2>What a brushing scam is</h2>
          <p>In a brushing scam, a seller sends out merchandise nobody ordered, then uses the delivery to make a fake review look like it came from a real customer. That’s why something cheap or random can show up at your door even though you never bought it. <a href="https://consumer.ftc.gov/consumer-alerts/2026/08/unexpected-package-you-got-could-be-brushing-scam">The FTC explains how brushing works.</a></p>
          <p>The QR code is a separate trick. A card might say it will reveal the sender or start a return. Instead, the code can take you to a lookalike website that asks for a password, card details, or other personal information. Postal inspectors included the unexpected-gift version in their <a href="https://www.uspis.gov/holiday-scams-2026">2026 holiday scam warning</a>.</p>
          <p>A surprise package could still be a gift, a delivery mistake, or an order someone in your household forgot to mention. A box with your name on it doesn’t prove someone signed in to your account. Check before drawing that conclusion.</p>
          <h2>How to check a package safely</h2>
          <ol className="list-decimal space-y-3 pl-6">
            <li><strong>Read the shipping label.</strong> If it’s addressed to someone else, leave it unopened and contact the carrier through its official site or app.</li>
            <li><strong>Check your own order history.</strong> Open the retailer’s app or type its usual website address yourself. Ask your household or a likely gift sender directly. If you find an order you didn’t place, report it through your account.</li>
            <li><strong>Use the retailer’s own support.</strong> If the package appears to come from a marketplace and you still can’t explain it, report it through that marketplace. Don’t use the QR code or a number printed on the insert. The <a href="https://www.uspis.gov/news/scam-article/brushing-scam">Postal Inspection Service’s brushing guide</a> also explains how to report suspected mail fraud.</li>
          </ol>
          <p>If all you got was a text demanding a delivery fee, start with our <Link href="/blog/new-usps-delivery-scam-what-to-do">USPS redelivery scam guide</Link>. This guide is for when the box actually arrived.</p>
          <h2>What to do if you already scanned it</h2>
          <p><strong>I opened the page but didn’t enter anything or install anything.</strong> Close it. Don’t go back to see if it was real. Check the order or delivery separately through the official app or site.</p>
          <p><strong>I entered a password.</strong> Go directly to the real service and change it. If you reused that password elsewhere, change it there too. Turn on two-factor authentication where it’s available and review your account for orders or changes you don’t recognize.</p>
          <p><strong>I entered card details or paid.</strong> Call your card issuer or bank right away using the number on your card or the contact option in its official app. Tell them what you shared and ask how to secure the account or dispute the charge. The FTC has <a href="https://consumer.ftc.gov/articles/what-do-if-you-were-scammed">next steps for other payment methods and shared personal information</a>.</p>
          <p>If a parent calls you about a mystery package, give them one thing to remember: leave the QR code alone and check the order another way.</p>
        </div>
        <RelatedPosts posts={[
          { slug: 'is-this-a-scam', title: 'Is This a Scam? How to Spot Fake Texts, Emails & Calls' },
          { slug: 'three-questions-to-ask-before-you-click', title: 'Three Questions to Ask Before You Click' },
        ]} />
        <footer className="mt-12 border-t border-white/10 pt-8">
          <Link href="/blog" className="text-yellow-300 underline underline-offset-4 hover:text-yellow-400">← Back to all posts</Link>
        </footer>
      </article>
    </div>
  )
}
