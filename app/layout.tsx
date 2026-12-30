import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import GoogleAnalytics from '../components/GoogleAnalytics'
import Header from '../components/Header'
import { SpeedInsights } from '@vercel/speed-insights/next'
import ConditionalGHLPoliteSlideIn from '../components/ConditionalGHLPoliteSlideIn'
import { AuthProvider } from '../components/AuthProvider'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://scambomb.com'),
  alternates: {
    canonical: '/',
  },
  title: 'Scam Checker & Family Protection Platform | ScamBomb',
  description: 'ScamBomb helps families recognize scams with instant message checks, monthly updates, workshops, and printable worksheets.',
  openGraph: {
    title: 'Scam Checker & Family Protection Platform | ScamBomb',
    description: 'ScamBomb helps families recognize scams with instant message checks, practical guidance, and ongoing family protection resources.',
    url: 'https://scambomb.com',
    siteName: 'ScamBomb',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://scambomb.com/ScamBomb.com_NEW_brand.png',
        width: 1274,
        height: 618,
        alt: 'ScamBomb — scam checker and family protection platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scam Checker & Family Protection Platform | ScamBomb',
    description: 'Know what is real, what is dangerous, and what to do next with ScamBomb.',
    images: ['https://scambomb.com/ScamBomb.com_NEW_brand.png'],
  },
  icons: {
    icon: '/scambomb-favicon-64.png',
    apple: '/ScamBomb-just-the-bomb.png',
    shortcut: '/scambomb-favicon-64.png',
  },
  other: {
    'facebook-domain-verification': 'tmq14fiwi4rwno7tljlobhqospl9ni',
    'msvalidate.01': '02A7E29601D8AB879E2CF59B2FCC4260',
    'google-site-verification': 'a9wxIt-2UNOlpKNSakyOpYF_UEw-VHgcyPi0orD6uRg',
  },
}

function UniversalFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-[1fr_0.7fr_0.7fr_1.5fr] gap-6 text-sm">
        <div className="text-center md:text-left">
          <h4 className="font-semibold text-base uppercase tracking-wider">
            GET <span className="text-[#F5C84C]">HELP</span>
          </h4>
          <p className="mt-2 text-white/75">For immediate scam recovery, start with our <a href="/#recovery" className="text-[#F5C84C] underline">recovery guidance</a>.</p>
          <div className="mt-3">
            <a
              href="/contact"
              className="inline-block text-lg md:text-sm font-bold md:font-semibold rounded-xl px-4 py-3 md:px-3 md:py-2 bg-[#F5C84C] text-[#0B1324] hover:bg-[#F5C84C]/90"
            >
              Contact Us
            </a>
          </div>
        </div>
        <div className="text-center md:text-left">
          <h4 className="font-semibold text-base mb-3">Guides &amp; tools</h4>
          <ul className="mt-2 space-y-3 md:space-y-2 text-white/80">
            <li><a href="/blog" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Blog</a></li>
            <li><a href="/resources" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Resources</a></li>
            <li><a href="/protect-parents" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Protect Your Parents</a></li>
            <li><a href="/tech-help" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Tech Help</a></li>
            <li><a href="/credit-unions" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">For Credit Unions</a></li>
            <li><a href="/#how" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">How it works</a></li>
            <li><a href="/extension" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Chrome Extension</a></li>
            <li><a href="/#pricing" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Pricing</a></li>
            <li><a href="/member-signup" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Member Signup</a></li>
            <li><a href="/scam-checker-vs-identity-monitoring" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Scam Checker vs. Identity Monitoring</a></li>
          </ul>
        </div>
        <div className="text-center md:text-left">
          <h4 className="font-semibold text-base mb-3">Company</h4>
          <ul className="mt-2 space-y-3 md:space-y-2 text-white/80">
            <li><a href="/about" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">About</a></li>
            <li><a href="/contact" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Contact</a></li>
            <li><a href="/scam-stories" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Story</a></li>
            <li><a href="/terms" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Terms of Use</a></li>
            <li><a href="/extension-privacy" className="text-lg md:text-sm font-bold md:font-normal hover:text-white transition-colors">Extension Policy</a></li>
          </ul>
        </div>
        <div className="text-center md:text-left">
          <h4 className="font-semibold text-base mb-3">Newsletter</h4>
          <p className="text-white/90 text-sm md:text-xs font-semibold">
            Scams keep changing. Stay informed and protect the people you love.
          </p>
          <p className="mt-2 text-white/70 text-sm md:text-xs">
            Get scam alerts, real stories, and practical safety tips you can share with family.
          </p>
          <div className="mt-4">
            <a
              href="https://scambomb.kit.com/6ad7729cf5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-lg md:text-sm font-bold md:font-semibold rounded-xl px-4 py-3 md:px-3 md:py-2 bg-[#F5C84C] text-[#0B1324] hover:bg-[#F5C84C]/90"
            >
              → Keep my family protected
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-white/60">
        <span>© {new Date().getFullYear()} ScamBomb.com — All rights reserved.</span>
        <span className="hidden sm:inline text-white/30">•</span>
        <a 
          href="https://www.facebook.com/profile.php?id=61585447685560" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-white/60 hover:text-[#F5C84C] transition-colors"
          aria-label="Follow ScamBomb on Facebook"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          <span>Facebook</span>
        </a>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} font-montserrat bg-[#0B1324] text-white min-h-screen antialiased selection:bg-yellow-300/30 text-base sm:text-lg`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'ScamBomb',
              url: 'https://scambomb.com',
              logo: 'https://scambomb.com/logo.png',
              sameAs: ['https://www.facebook.com/profile.php?id=61585447685560'],
            }),
          }}
        />
        <AuthProvider>
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xt3fqe89pd");`}
          </Script>
          <GoogleAnalytics measurementId="G-T61B4NX3J8" />
          <Header />
          <main id="main">
            {children}
          </main>
          <SpeedInsights />
          <UniversalFooter />
          <Analytics />
          <ConditionalGHLPoliteSlideIn />
        </AuthProvider>
      </body>
    </html>
  )
}
