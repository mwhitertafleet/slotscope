import './globals.css';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'SlotScope — Slot Machine RTP Intelligence',
  description:
    'Public slot machine RTP analytics platform aggregating Arizona, Nevada, and New Jersey gaming commission data. For informational purposes only — not a gambling service. Must be 21+.',
  keywords: 'slot machine RTP, casino data, gaming commission, payout percentage, Nevada, New Jersey, Arizona, slot analytics',
  robots: 'index, follow',
  openGraph: {
    title: 'SlotScope — Slot Machine RTP Intelligence',
    description: 'Public data intelligence for slot machine RTP trends. Not a gambling service.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@300;400;500;600;700&family=Barlow+Condensed:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
