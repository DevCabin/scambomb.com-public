import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PricingSection } from '../components/PricingSection'

const title = 'ScamBomb | Scam Prevention, Alerts & Recovery Guides'
const description = 'Find free, practical scam prevention and recovery guidance. Learn to check suspicious texts, emails and calls, protect loved ones, and know what to do next.'
const checkerUrl = 'https://app.scambomb.com'
const newsletterUrl = 'https://scambomb.kit.com/6ad7729cf5'
const recoveryUrl = 'https://consumer.ftc.gov/articles/what-do-if-you-were-scammed'
const checklistImage = '/resources/is-this-a-scam-checklist/four-steps-before-you-act.png'
const bankGuide = '/blog/how-to-spot-fake-bank-texts-in-30-seconds'
const bankEmailGuide = '/blog/bank-of-america-phishing-email'
const familyGuide = '/blog/how-to-talk-to-loved-one-being-scammed'
const deliveryGuide = '/blog/new-usps-delivery-scam-what-to-do'
const aiGuide = 'https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes'
const wrapper = 'mx-auto max-w-7xl px-5 sm:px-8 lg:px-12'
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C84C]'
const button = 'inline-flex min-h-[48px] items-center justify-center rounded-xl px-5 py-3 text-center font-bold transition-colors ' + focus
const primary = button + ' bg-[#F5C84C] text-[#0B1324] hover:bg-yellow-200'
const secondary = button + ' border border-white/30 text-white hover:bg-white/10'
const textLink = 'font-semibold text-[#F5C84C] underline underline-offset-4 hover:text-yellow-200 ' + focus

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title, description, url: '/', siteName: 'ScamBomb', locale: 'en_US', type: 'website',
    images: [{ url: '/ScamBomb.com_NEW_brand.png', width: 1274, height: 618, alt: 'ScamBomb' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/ScamBomb.com_NEW_brand.png'] },
}

type IconName = 'bank' | 'message' | 'voice' | 'work' | 'family' | 'shield' | 'link' | 'key' | 'wallet' | 'download' | 'arrow' | 'book'
function Icon({ name, className = 'h-7 w-7' }: { name: IconName, className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    bank: <><path d="M3 9h18L12 3 3 9Z"/><path d="M4 21h16M6 10v7m4-7v7m4-7v7m4-7v7M3 18h18"/></>,
    message: <><path d="M4 4h16v12H9l-5 4V4Z"/><path d="M8 8h8m-8 4h5"/></>,
    voice: <><path d="M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4"/></>,
    work: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18m-11 0v2h4v-2"/></>,
    family: <><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.7A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z"/><path d="M9 12h6"/></>,
    shield: <><path d="M12 3 3 7v6c0 4.5 6 7.7 9 8.5 3-.8 9-4 9-8.5V7l-9-4Z"/><path d="m8 12 3 3 5-6"/></>,
    link: <><path d="m10 13 4-4M8 15l-2 2a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m4 1 2-2a3.5 3.5 0 0 1 5 5l-4 4a3.5 3.5 0 0 1-5 0" transform="translate(1 0)"/></>,
    key: <><circle cx="8" cy="8" r="5"/><path d="m12 12 8 8m-4-4 3-3m0 6 3-3"/></>,
    wallet: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 9h18m-4 4h4"/><circle cx="16" cy="13" r=".5"/></>,
    download: <><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></>,
    arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
    book: <><path d="M4 4h7a2 2 0 0 1 2 2v14a4 4 0 0 0-4-2H4V4Zm16 0h-5a2 2 0 0 0-2 2v14a4 4 0 0 1 4-2h3V4Z"/></>,
  }
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

type Topic = { icon: IconName, title: string, copy: string, href: string, action: string, extra?: { href: string, label: string } }
const topics: Topic[] = [
  { icon: 'bank', title: 'Bank alerts & impersonation', copy: 'A suspicious purchase, unexpected bank email or fraud-team call.', href: bankGuide, action: 'Verify a bank alert', extra: { href: bankEmailGuide, label: 'Bank of America email guide' } },
  { icon: 'message', title: 'Suspicious texts & emails', copy: 'Package fees, fake payment requests, and links that just don’t feel right.', href: deliveryGuide, action: 'Spot a fake delivery text', extra: { href: bankEmailGuide, label: 'Recognize phishing emails' } },
  { icon: 'voice', title: 'AI & voice impersonation', copy: 'A familiar voice claims a loved one is in trouble. Verify through a known number.', href: aiGuide, action: 'FTC: AI family emergency scams' },
  { icon: 'work', title: 'Job & recruiter scams', copy: 'An unlikely job offer, an impersonated recruiter, or a request for money.', href: '/career-scam-case-study', action: 'Explore the career scam case study' },
  { icon: 'family', title: 'Help someone you love', copy: 'Start a conversation, check a suspicious request together, and avoid blame.', href: familyGuide, action: 'Learn how to help' },
  { icon: 'shield', title: 'Already clicked or paid?', copy: 'Practical steps after sharing information, opening a file, or sending money.', href: '#recovery', action: 'Get recovery help now' },
]

const latestGuides = [
  { href: bankEmailGuide, tag: 'Email phishing', date: 'Updated Dec 30, 2026', dateTime: '2026-12-30', title: 'How to spot a Bank of America phishing email', copy: 'Verify a suspicious message independently and know what to do if you already clicked.', icon: 'message' as const },
  { href: bankGuide, tag: 'Bank fraud', date: 'Updated Dec 29, 2026', dateTime: '2026-12-29', title: 'Is this bank fraud alert real?', copy: 'Check a text or call safely without relying on the message’s sender or link.', icon: 'bank' as const },
  { href: familyGuide, tag: 'Family protection', date: 'Oct 12, 2026', dateTime: '2026-10-12', title: 'How to talk to a loved one being scammed', copy: 'A conversation that keeps the door open and makes the next step easier.', icon: 'family' as const },
]

const faq = [
  { q: 'Can I read the guides for free?', a: 'Yes. Public scam guides and free resources are available without creating an account. Optional checking and membership have their own access terms.' },
  { q: 'What if I cannot tell whether a message is real?', a: 'Do not use links or numbers in the message while you are unsure. Contact the organization or person independently through a trusted channel.' },
  { q: 'What if I already sent money or shared information?', a: 'Contact the affected bank or payment provider promptly, using verified contact details. Read the recovery guidance above for steps that fit your situation. ScamBomb does not have access to your bank account or guarantee recovery.' },
  { q: 'Can the ScamBomb checker verify a message for certain?', a: 'No. It provides a second opinion on warning signs and possible next steps, not definitive authentication. Independently confirm important requests with the real organization.' },
  { q: 'Can I use the checker on my phone?', a: 'Yes. The existing ScamBomb app can analyze text or a screenshot. Remove sensitive information before sharing it.' },
  { q: 'What is included in paid membership?', a: 'Membership offers additional checking access, education, worksheets, workshops, and family resources. See the membership options above for the current plan details.' },
  { q: 'How do I find support or cancellation information?', a: 'Visit the Contact page or Terms of Use for support and account information. Existing membership prices and cancellation terms remain unchanged.' },
]
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-sm font-bold tracking-[0.13em] uppercase text-[#F5C84C]">{children}</p>
}

export default function ScamBombLanding() {
  return (
    <div className="bg-[#0B1324] text-white antialiased [&_h2]:normal-case [&_h3]:normal-case [&_section]:scroll-mt-24">
      <section id="hero" className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,200,76,0.09),transparent_60%)]" aria-hidden="true" />
        <div className={wrapper + ' relative grid items-center gap-10 py-9 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-16'}>
          <div>
            <Eyebrow>Free scam prevention &amp; recovery guidance</Eyebrow>
            <h1 className="max-w-3xl text-[2.45rem] leading-[1.09] font-extrabold tracking-tight sm:text-5xl lg:text-[3.65rem]">Not sure if it&apos;s a scam?<br/><span className="text-[#F5C84C]">Start here.</span></h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
              Got a suspicious text, email or phone call? Find calm, practical advice before you click, reply or send money. If you&apos;ve already responded, find your next safe step.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#topics" className={primary}>Find help with a suspicious message <Icon name="arrow" className="ml-2 h-5 w-5 shrink-0" /></a>
              <a href="#recovery" className={secondary}>I&apos;ve already clicked or paid</a>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/75">Free public guides. No sign-up needed. <a id="cta" href={checkerUrl} className={textLink}>Try the optional scam checker.</a></p>
          </div>
          <aside className="rounded-2xl border border-[#F5C84C]/35 bg-[#172136] p-5 sm:p-7 shadow-xl shadow-black/15">
            <div className="mb-5 flex items-center gap-3 border-b border-white/10 pb-4">
              <span className="rounded-xl bg-[#F5C84C] p-2.5 text-[#0B1324]"><Icon name="shield" /></span>
              <div><p className="text-xs font-bold tracking-widest text-[#F5C84C] uppercase">Start with these three steps</p><h2 className="mt-1 text-2xl font-bold">Before you act</h2></div>
            </div>
            <ol className="space-y-4">
              {[
                ['Pause.', 'Do not click, reply, or send money while you are unsure.'],
                ['Check independently.', 'Use the real app or a phone number you already trust.'],
                ['Take the next step.', 'If you shared financial information or paid, contact your bank or payment provider promptly.'],
              ].map(([heading, copy], i) => <li key={heading} className="flex gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5C84C]/15 font-bold text-[#F5C84C]">{i+1}</span>
                <div><p className="font-bold text-white">{heading}</p><p className="mt-1 text-base leading-relaxed text-white/80">{copy}</p></div>
              </li>)}
            </ol>
            <p className="mt-5 border-t border-white/10 pt-4 text-sm text-white/75">You don&apos;t have to figure it out alone.</p>
          </aside>
        </div>
      </section>

      <section id="topics" className={wrapper + ' py-12 sm:py-16'}>
        <span id="features" className="block scroll-mt-24" />
        <Eyebrow>Start here</Eyebrow>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Choose your situation</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/80">Find guidance by what happened, not by what you need to know about technology.</p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => <div key={topic.title} className="flex min-w-0 flex-col rounded-2xl border border-white/15 bg-[#131E32] p-5 sm:p-6">
            <span className="mb-4 w-fit rounded-xl border border-[#F5C84C]/25 bg-[#F5C84C]/10 p-3 text-[#F5C84C]"><Icon name={topic.icon} /></span>
            <h3 className="text-xl font-bold">{topic.title}</h3>
            <p className="mb-4 mt-2 flex-1 text-base leading-relaxed text-white/80">{topic.copy}</p>
            <a href={topic.href} className={textLink + ' inline-flex min-h-[44px] items-center gap-2'}>{topic.action}<Icon name="arrow" className="h-4 w-4 shrink-0" /></a>
            {topic.extra && <a href={topic.extra.href} className={'inline-flex min-h-[44px] items-center text-sm text-white/85 underline underline-offset-4 hover:text-white ' + focus}>{topic.extra.label}</a>}
          </div>)}
        </div>
      </section>

      <section id="recovery" className="border-y border-[#F5C84C]/20 bg-[#101B2E]">
        <div className={wrapper + ' py-12 sm:py-16'}>
          <div className="grid items-end gap-4 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <Eyebrow>Recovery help</Eyebrow>
              <h2 className="text-3xl font-bold sm:text-4xl">Already responded? You can still take action.</h2>
              <p className="mt-3 max-w-3xl text-lg leading-relaxed text-white/85">Scams are designed to fool people. Focus on the next step, not blaming yourself.</p>
            </div>
            <a href={recoveryUrl} className={textLink + ' lg:justify-self-end'}>FTC: What to do if you were scammed <span aria-hidden="true">↗</span></a>
          </div>
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-[#0B1324] p-5 sm:p-6"><Icon name="link" className="mb-3 h-7 w-7 text-[#F5C84C]" />
              <h3 className="text-xl font-bold">Clicked a link or opened a file</h3>
              <p className="mt-3 text-base leading-relaxed text-white/85">Close the page. If you suspect a download installed harmful software, update trusted security software and run a scan. If someone gained remote access, disconnect that device and seek trusted help.</p>
              <a className={textLink + ' mt-4 block'} href="https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams">FTC phishing recovery guidance ↗</a>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#0B1324] p-5 sm:p-6"><Icon name="key" className="mb-3 h-7 w-7 text-[#F5C84C]" />
              <h3 className="text-xl font-bold">Shared information or a code</h3>
              <p className="mt-3 text-base leading-relaxed text-white/85">Contact affected accounts and your bank through known channels; change compromised or reused passwords from a trusted device. If identity information was exposed, use the official identity theft recovery planner.</p>
              <a className={textLink + ' mt-4 block'} href="https://www.identitytheft.gov/">IdentityTheft.gov ↗</a>
            </div>
            <div className="rounded-2xl border border-[#F5C84C]/45 bg-[#0B1324] p-5 sm:p-6"><Icon name="wallet" className="mb-3 h-7 w-7 text-[#F5C84C]" />
              <h3 className="text-xl font-bold">Sent money or noticed fraud</h3>
              <p className="mt-3 text-base leading-relaxed text-white/85">Contact your bank or payment provider now using a trusted number. Ask whether the payment can be stopped or disputed. Keep relevant records. Recovery is not guaranteed.</p>
              <a className={textLink + ' mt-4 block'} href={bankGuide}>Read our bank fraud recovery guide</a>
            </div>
          </div>
          <div className="mt-6 flex flex-col items-start gap-3 rounded-xl border border-white/15 bg-white/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-base leading-relaxed text-white/85"><strong className="text-white">Report suspected fraud:</strong> After taking urgent protective steps, report the incident to the appropriate authority. Reports do not automatically recover money.</p>
            <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row">
              <a href="https://reportfraud.ftc.gov/" className={textLink}>ReportFraud.ftc.gov ↗</a>
              <a href="https://www.ic3.gov/" className={textLink}>IC3.gov ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section id="blog" className={wrapper + ' py-12 sm:py-16'}>
        <Eyebrow>From the ScamBomb blog</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><h2 className="text-3xl font-bold sm:text-4xl">Latest guides &amp; alerts</h2><p className="mt-2 text-lg text-white/80">Real-world explanations, practical next steps, and sources.</p></div>
          <Link href="/blog" className={textLink + ' inline-flex min-h-[44px] items-center gap-2'}>Browse all guides <Icon name="arrow" className="h-5 w-5" /></Link>
        </div>
        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          <article className="flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#131E32]">
            <div className="relative aspect-[16/9] w-full overflow-hidden"><Image src="/blog/unexpected-package-qr-code-scam/unexpected-package-qr-code.jpg" fill sizes="(min-width: 1024px) 48vw, 90vw" alt="A package with a QR code insert, illustrating why an unexpected parcel deserves an independent check" className="object-cover" /></div>
            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#F5C84C]">Featured guide · Package scams</p>
              <h3 className="text-2xl font-bold leading-tight sm:text-3xl">Got a package you didn&apos;t order? Don&apos;t scan the QR code.</h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-white/80">Find out how to check an unexpected parcel, understand the warning signs, and respond if you already scanned a code.</p>
              <Link href="/blog/unexpected-package-qr-code-scam" className={textLink + ' mt-5 inline-flex min-h-[44px] items-center gap-2'}>Read the package scam guide <Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
          </article>
          <div className="grid gap-4">
            {latestGuides.map((item) => <article key={item.href} className="flex gap-4 rounded-2xl border border-white/15 bg-[#131E32] p-5 sm:p-6">
              <span className="hidden h-fit shrink-0 rounded-xl bg-[#F5C84C]/10 p-3 text-[#F5C84C] sm:block"><Icon name={item.icon} /></span>
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold tracking-wide"><span className="text-[#F5C84C]">{item.tag}</span><time className="text-white/65" dateTime={item.dateTime}>{item.date}</time></div>
                <h3 className="text-lg font-bold sm:text-xl"><Link href={item.href} className={'hover:text-[#F5C84C] ' + focus}>{item.title}</Link></h3>
                <p className="mt-2 text-base leading-relaxed text-white/80">{item.copy}</p>
                <Link className={textLink + ' mt-2 inline-flex min-h-[44px] items-center gap-2'} href={item.href}>Read guide <Icon name="arrow" className="h-4 w-4" /></Link>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="free-resources" className="border-y border-white/10 bg-[#101B2E]">
        <div className={wrapper + ' py-12 sm:py-16'}>
          <Eyebrow>Free resources to save &amp; share</Eyebrow>
          <h2 className="text-3xl font-bold sm:text-4xl">Put a scam safety reminder on the fridge.</h2>
          <div className="mt-7 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <figure className="flex items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#0B1324] p-4 sm:p-6">
              <Image src={checklistImage} alt="Is this text a scam? Four steps: pause, name the claim, check independently, and take the right next step." width={1080} height={1350} sizes="(min-width: 1024px) 36vw, 75vw" className="h-auto w-full max-w-[300px] rounded-md shadow-xl shadow-black/35" />
            </figure>
            <div className="flex flex-col justify-center rounded-2xl border border-white/15 bg-[#131E32] p-6 sm:p-8">
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#F5C84C]">Shareable quick reference</p>
              <h3 className="text-2xl font-bold sm:text-3xl">Four steps before you act</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/85">Save this reminder beside your phone, send it to family, or print it. When a suspicious message arrives, slow down and verify together.</p>
              <div className="mt-6 flex flex-wrap gap-3"><a href={checklistImage} download="scambomb-four-steps-before-you-act.png" className={primary}><Icon name="download" className="mr-2 h-5 w-5" />Save the graphic</a><a href={checklistImage} className={secondary} target="_blank" rel="noopener noreferrer">Open printable image ↗</a></div>
              <p className="mt-4 text-sm text-white/65">Free. No email required.</p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <Link href="/career-scam-case-study" className={textLink}>Explore the career scam education kit</Link>
                <p className="mt-2 text-sm text-white/75">Case study, community handouts and educational materials.</p>
                <Link href="/resources" className={textLink + ' mt-4 inline-block'}>Browse the full resource library →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="our-story" className={wrapper + ' py-12 sm:py-16'}>
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-white/15 bg-[#131E32] p-6 sm:p-8">
            <Eyebrow>Why ScamBomb exists</Eyebrow>
            <h2 className="text-3xl font-bold">Real guidance. Clear next steps. No shame.</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">ScamBomb began after founder George Featherstone&apos;s father-in-law was scammed twice. The goal is simple: give families somewhere trustworthy to turn when a message feels wrong, without making anyone feel foolish for asking.</p>
            <p className="mt-4 text-base leading-relaxed text-white/80">We aim to explain the warning signs, point to official sources, and help people make informed decisions. We are not a bank, a government agency or a service that recovers lost funds.</p>
            <div className="mt-5 flex flex-wrap gap-5"><Link href="/about" className={textLink}>Read our story</Link><Link href="/author/george-featherstone" className={textLink}>Meet the founder</Link></div>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-[#F5C84C]/35 bg-[#F5C84C]/[0.07] p-6 sm:p-8">
            <Eyebrow>Optional email updates</Eyebrow>
            <h2 className="text-3xl font-bold">Stay ahead of the next scam.</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">Get scam alerts and practical safety tips you can share with the people you care about.</p>
            <a href={newsletterUrl} className={primary + ' mt-6 self-start'}>Subscribe to ScamBomb updates <Icon name="arrow" className="ml-2 h-5 w-5" /></a>
            <p className="mt-3 text-sm text-white/65">Subscribing is optional. Public guides stay free.</p>
          </div>
        </div>
        <section id="partnerships" className="mt-7 rounded-2xl border border-white/15 bg-white/[0.035] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
          <div className="max-w-3xl"><Eyebrow>Community education</Eyebrow><h2 className="text-2xl font-bold sm:text-3xl">Help your community recognize scams.</h2><p className="mt-3 text-base leading-relaxed text-white/80">Libraries, senior centers, caregivers and credit unions can share free ScamBomb educational material or ask about community education.</p></div>
          <div className="mt-5 flex shrink-0 flex-col gap-3 sm:mt-0"><Link href="/credit-unions" className={secondary}>For credit unions</Link><Link href="/contact" className={textLink + ' text-center'}>Contact us about education</Link></div>
        </section>
      </section>

      <section id="platform" className="border-y border-white/10 bg-[#101B2E]">
        <div className={wrapper + ' py-10 sm:py-14'}>
          <span id="how" className="block scroll-mt-24" />
          <span id="demo" className="block scroll-mt-24" />
          <div id="how-to-app-panel" className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div><Eyebrow>Optional tools</Eyebrow><h2 className="text-3xl font-bold">Need a second opinion?</h2><p className="mt-3 max-w-3xl text-lg leading-relaxed text-white/85">The ScamBomb checker can help you assess a suspicious message or screenshot and suggest practical next steps. It cannot authenticate a sender or verify a transaction. Remove sensitive details before sharing anything and verify independently.</p></div>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end"><a href={checkerUrl} className={primary}>Try the scam checker</a><Link href="/extension" className={secondary}>Browser extension</Link><a href="https://youtube.com/shorts/9qaoWCxAu2s" className={textLink}>See how it works ↗</a></div>
          </div>
        </div>
      </section>
      <div id="membership" className="scroll-mt-24"><PricingSection /></div>

      <section id="faq" className="border-t border-white/10">
        <div className={wrapper + ' py-12 sm:py-16'}>
          <Eyebrow>Questions &amp; answers</Eyebrow>
          <h2 className="text-3xl font-bold sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-6 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/15 bg-[#131E32]">
            {faq.map((item) => <details key={item.q} className="group px-5 py-4 sm:px-7">
              <summary className={'cursor-pointer list-none py-2 text-lg font-semibold flex items-center justify-between gap-4 ' + focus}>{item.q}<span aria-hidden="true" className="text-[#F5C84C] text-2xl group-open:rotate-45 transition-transform">+</span></summary>
              <p className="pb-3 pt-2 text-base leading-relaxed text-white/85">{item.a}</p>
            </details>)}
          </div>
          <p className="mt-5 text-sm text-white/75">For membership or site support, <Link href="/contact" className={textLink}>contact ScamBomb</Link> or read our <Link href="/terms" className={textLink}>Terms of Use</Link>.</p>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
    </div>
  )
}
