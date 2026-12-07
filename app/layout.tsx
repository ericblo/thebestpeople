import type { Metadata } from 'next'
import { Geist, Geist_Mono, Newsreader } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Script from 'next/script'

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  title: 'The Best People',
  description: 'What a few employees think of their boss. A scrolling timeline of the people who ran the Trump White House from 2017 to 2021, in their own words.',
  generator: 'v0.app',
  // The icon and Apple touch icon are app/icon.png and app/apple-icon.png
  // (the globe from ericblo.com).
}

// Amplitude analytics: page views, sessions and clicks. It loads only on ericblo.com, so local copies and direct *.vercel.app visits aren't counted.
const amplitudeSnippet = `
(function () {
  if (!/(^|\\.)ericblo\\.com$/.test(location.hostname)) return;
  var key = '02de41719874ec00ad0fc3c40b1419ae';
  var s = document.createElement('script');
  s.src = 'https://cdn.amplitude.com/script/' + key + '.js';
  s.async = true;
  s.onload = function () {
    window.amplitude.init(key, { fetchRemoteConfig: true, autocapture: true });
  };
  document.head.appendChild(s);
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${newsreader.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Script id="amplitude" strategy="afterInteractive">{amplitudeSnippet}</Script>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
