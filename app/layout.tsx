import type {Metadata} from 'next';
import {Space_Grotesk, JetBrains_Mono} from 'next/font/google';
import Script from 'next/script';
import './globals.css'; // Global styles

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-grotesk',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono-face',
});

export const metadata: Metadata = {
  title: 'Creative Canvas',
  description: 'Generate TikTok, IG Story, WhatsApp, and Kompas mockup layouts.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[var(--cc-bg)] text-[var(--cc-ink)] min-h-screen" suppressHydrationWarning>
        {children}
        <Script src="/vendor/sakuga/button.js" strategy="afterInteractive" />
        <Script src="/vendor/sakuga/toast.js" strategy="afterInteractive" />
        <Script src="/vendor/sakuga/progress.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
