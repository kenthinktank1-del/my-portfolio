import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Kennedy Odhiambo | Cybersecurity Professional & IT Leader',
  description: 'Modern portfolio for a cybersecurity professional and IT endpoint support team lead with expertise in Microsoft Intune, endpoint security, SOC operations, and leadership.',
  keywords: ['cybersecurity', 'endpoint security', 'intune', 'microsoft 365', 'soc', 'portfolio'],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Kennedy Odhiambo | Cybersecurity Professional & IT Leader',
    description: 'Enterprise-grade portfolio showcasing leadership, certifications, projects, and professional expertise.',
    url: siteUrl,
    siteName: 'Kennedy Odhiambo',
    type: 'website',
    images: ['/profile-placeholder.svg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kennedy Odhiambo | Cybersecurity Professional & IT Leader',
    description: 'Portfolio featuring endpoint security, Microsoft Intune, SOC operations, and leadership.',
    images: ['/profile-placeholder.svg'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Kennedy Odhiambo',
              jobTitle: 'Cybersecurity Professional',
              description: 'IT Endpoint Support Team Lead and Microsoft Intune Administrator focused on security operations and enterprise endpoint management.',
              url: siteUrl,
              sameAs: ['https://www.linkedin.com', 'https://github.com'],
            }),
          }}
        />
      </body>
    </html>
  );
}
