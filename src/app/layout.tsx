import type { Metadata } from 'next';
import { AuthProvider } from '@/components/auth/AuthProvider';
import StructuredData from '@/components/seo/StructuredData';
import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://flexflowgym.com'),
  title: 'FlexFlow Gym Tracker — Simple Gym Member Tracker & WhatsApp Fee Reminders',
  description: 'Lightweight gym and client management software. Replace paper registers, track member monthly dues with status badges (Paid, Due, Overdue), and send 1-click WhatsApp payment reminders.',
  keywords: [
    'simple gym member tracker',
    'WhatsApp gym renewal software',
    'gym fee register app',
    'gym client management',
    'mobile gym management app',
    'offline gym billing app',
  ],
  authors: [{ name: 'FlexFlow Team' }],
  openGraph: {
    title: 'FlexFlow Gym Tracker — Simple Gym Member & Fee Management App',
    description: 'Track member monthly payments and send 1-click WhatsApp payment reminders in seconds. Mobile-first & 100% offline ready.',
    url: 'https://flexflowgym.com',
    siteName: 'FlexFlow Gym Tracker',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'FlexFlow Gym Tracker App Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FlexFlow Gym Tracker — 1-Click WhatsApp Gym Fee Reminders',
    description: 'Replace paper registers and track gym member monthly dues effortlessly.',
    images: ['/og-image.png'],
  },
  manifest: '/manifest.json',
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <StructuredData />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover" />
        <meta name="theme-color" content="#10b981" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-gray-50 dark:bg-[#090d16] text-gray-900 dark:text-gray-100 min-h-screen antialiased selection:bg-emerald-500 selection:text-white">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
