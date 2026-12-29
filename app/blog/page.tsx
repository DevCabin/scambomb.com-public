import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/blog' },
  title: 'Scam Guides, Alerts & Triage Files | ScamBomb Blog',
  description: 'The ScamBomb blog: plain-English scam guides, real scam triage files, and step-by-step family protection tips.',
}

// Modern blog system - redesigned 2026
import Link from 'next/link'

type Post = { slug: string; title: string; description: string; date: string; tag: string; readTime: string; image?: string }

const posts: Post[] = [
  {
    slug: 'unexpected-package-qr-code-scam',
    title: "Got a Package You Didn’t Order? Don’t Scan the QR Code",
    description: "Got a package you didn’t order with a QR code inside? Learn how to check it safely, spot a brushing scam, and protect your accounts if you already scanned it.",
    date: '2026-12-03',
    tag: 'GUIDE',
    readTime: '3 min read',
    image: '/blog/unexpected-package-qr-code-scam/unexpected-package-qr-code.jpg',
  },
  {
    slug: 'area-code-suspicious-647-text-message',
    title: 'Area Code 647 Suspicious Text Message: What It Means',
    description: 'Got a suspicious text from area code 647? Learn what the Toronto code means, how spoofing works, which red flags matter, and what to do next.',
    date: '2026-11-16',
    tag: 'GUIDE',
    readTime: '10 min read'
  },
  {
    slug: 'suspicious-email-paypal',
    title: "Suspicious PayPal Email: How to Tell If It's Real",
    description: 'Got a suspicious PayPal email? Use four quick checks, verify invoices safely, and learn what to do if you clicked or entered your password.',
    date: '2026-10-28',
    tag: 'GUIDE',
    readTime: '10 min read'
  },
  {
    slug: 'bank-of-america-phishing-email',
    title: 'How to Spot a Bank of America Phishing Email',
    description: 'A real Bank of America email comes from an @bankofamerica.com address and links only to bankofamerica.com. Here is the 60-second check, the lookalike domains to watch, and what to do if you clicked.',
    date: '2026-10-14',
    tag: 'GUIDE',
    readTime: '9 min read'
  },
  {
    slug: 'sugar-daddy-scam-amazon-gift-card',
    title: 'Sugar Daddy Scam Amazon Gift Card: How to Spot It',
    description: 'A stranger offering an allowance then asking for Amazon gift cards is always a scam. See the exact message-by-message script, the red flags, and what to do if you already sent a code.',
    date: '2026-10-13',
    tag: 'GUIDE',
    readTime: '11 min read'
  },
  {
    slug: 'how-to-talk-to-loved-one-being-scammed',
    title: 'How to Talk to a Loved One Who Is Being Scammed but Won’t Believe It',
    description: 'A loved one won’t believe they’re being scammed? Use these practical conversation scripts to keep them talking, check the claims, and prevent another payment.',
    date: '2026-10-12',
    tag: 'GUIDE',
    readTime: '10 min read'
  },
  {
    slug: 'is-this-a-scam',
    title: 'Is This a Scam? How to Instantly Spot Fake Texts, Emails & Calls',
    description: 'Use the 10-second check to spot the five red flags in suspicious messages, emails, and calls—and learn what to do next.',
    date: '2026-08-04',
    tag: 'GUIDE',
    readTime: '12 min read'
  },
  {
    slug: 'scam-triage-file-003-your-computer-is-infected',
    title: 'Scam Triage File #003: Your Computer Is Infected',
    description: 'A real-world scareware cleanup: fake Microsoft Defender and McAfee popups, a hijacked browser notification permission, and the 8-step fix that saved the day.',
    date: '2026-08-03',
    tag: 'SCAM TRIAGE',
    readTime: '9 min read'
  },
  {
    slug: 'she-heard-her-daughter-crying-ai-voice-clone-scam',
    title: 'Scam Triage File #002: She Heard Her Daughter Crying for Help. It Wasn\'t Her Daughter.',
    description: 'A Florida woman lost $15,000 to an AI voice clone scam — and every single red flag was catchable. Full playbook breakdown + how to set up a family safe word today.',
    date: '2026-05-23',
    tag: 'SCAM TRIAGE',
    readTime: '9 min read'
  },
  {
    slug: 'scam-triage-file-001-android-had-3-viruses-but-didnt',
    title: '“Your System Is Infected With 3 Viruses” on Android? What to Do',
    description: 'What an Android “3 viruses” warning does and does not prove, plus safe steps for browser tabs, site notifications, and unwanted apps.',
    date: '2026-02-27',
    tag: 'SCAM TRIAGE',
    readTime: '8 min read'
  },
  {
    slug: 'older-adult-fraud-report-2024-2025',
    title: 'Older Adult Fraud Is Now a Multi-Billion-Dollar Crisis — Our 2024–2025 Report',
    description: '$4.9B in losses, a 43% year-over-year surge, and AI voice cloning responsible for $897M in cumulative deepfake fraud. We commissioned the research. Here\'s what we found.',
    date: '2026-02-25',
    tag: 'SPECIAL REPORT',
    readTime: '12 min read'
  },
  {
    slug: 'how-to-spot-fake-bank-texts-in-30-seconds',
    title: 'Is This Bank Fraud Alert Real? How to Verify a Text or Call',
    description: "Got a suspicious bank fraud alert, text, or call? Learn how to check it safely, protect verification codes, avoid fake safe accounts, and respond if you already paid.",
    date: '2023-11-12',
    tag: 'GUIDE',
    readTime: '6 min read'
  },
  {
    slug: 'new-usps-delivery-scam-what-to-do',
    title: 'Does USPS Charge for Redelivery? How to Spot the Fake Fee Text',
    description: 'USPS redelivery is free. Learn how fake fee texts work, how to check a package safely, and what to do if you clicked or paid.',
    date: '2023-11-10',
    tag: 'ALERT',
    readTime: '5 min read'
  },
  {
    slug: 'three-questions-to-ask-before-you-click',
    title: 'Three questions to ask before you click',
    description: 'A simple checklist to run through before clicking any link in an email or text message.',
    date: '2023-11-08',
    tag: 'HOW-TO',
    readTime: '3 min read'
  }
]

export default function BlogPage() {
  const featuredPost = posts[0]
  // Show all posts (newest first) in the Latest Articles grid, including the
  // featured post — so the most recent post is unmistakably at the top in both
  // the hero block AND the article grid.
  const regularPosts = posts

  return (
    <div className="min-h-screen bg-[#0B1324]">
      {/* Hero Section */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 tracking-tight uppercase">
              <span className="text-white">SCAM</span>
              <span className="text-[#F5C84C]">B💣MB</span>
              <span className="text-white"> BLOG</span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              The ScamBomb blog is a library of plain-English scam guides, real incident breakdowns, and step-by-step protection tips.
            </p>
          </div>
        </div>
      </div>

      {/* Featured Post */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <span className="text-sm font-semibold text-[#F5C84C] tracking-wider uppercase">
            Featured
          </span>
        </div>
        
        <article className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-[#F5C84C]/50 transition-all duration-300">
          <Link href={`/blog/${featuredPost.slug}`} className="block p-8 sm:p-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center rounded-full bg-[#F5C84C]/10 px-3 py-1 text-xs font-medium text-[#F5C84C] ring-1 ring-inset ring-[#F5C84C]/20">
                    {featuredPost.tag}
                  </span>
                  <span className="text-sm text-white/50">{featuredPost.readTime}</span>
                </div>
                
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 group-hover:text-[#F5C84C] transition-colors">
                  {featuredPost.title}
                </h2>
                
                <p className="text-lg text-white/70 leading-relaxed mb-6 max-w-2xl">
                  {featuredPost.description}
                </p>
                
                <div className="flex items-center gap-4">
                  <time className="text-sm text-white/50" dateTime={featuredPost.date}>
                    {new Date(featuredPost.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </time>
                  <span className="text-[#F5C84C] font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Read article 
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
              {featuredPost.image && (
                <img src={featuredPost.image} alt="" width={1672} height={941} className="h-auto w-full rounded-xl border border-white/10 lg:w-2/5" />
              )}
            </div>
          </Link>
        </article>
      </div>

      {/* Regular Posts Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
        <div className="mb-8">
          <span className="text-sm font-semibold text-white/50 tracking-wider uppercase">
            Latest Articles
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {regularPosts.map((post) => (
            <article 
              key={post.slug} 
              className="group flex flex-col rounded-xl border border-white/10 bg-white/5 hover:bg-white/[0.07] hover:border-white/20 transition-all duration-200"
            >
              <Link href={`/blog/${post.slug}`} className="flex flex-col flex-1 p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-medium text-white/70 ring-1 ring-inset ring-white/10">
                    {post.tag}
                  </span>
                  <span className="text-xs text-white/40">{post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-[#F5C84C] transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-white/60 mb-6 line-clamp-2 flex-1">
                  {post.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <time className="text-sm text-white/40" dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </time>
                  <span className="text-[#F5C84C] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Read →
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-16 rounded-2xl border border-white/10 bg-gradient-to-br from-[#F5C84C]/10 to-transparent p-8 sm:p-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Get scam alerts delivered to your inbox
          </h3>
          <p className="text-white/70 mb-6 max-w-xl mx-auto">
            Join thousands of people who receive our weekly scam alerts and safety tips. No spam, ever.
          </p>
          <a 
            href="https://scambomb.kit.com/6ad7729cf5"
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#0B1324] bg-[#F5C84C] rounded-lg hover:bg-[#F5C84C]/90 transition-colors"
          >
            Subscribe to Newsletter
          </a>
        </div>
      </div>
    </div>
  )
}
