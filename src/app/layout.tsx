import type { Metadata, Viewport } from 'next';
import { themeInitScript } from '@/lib/theme';
import './globals.css';

const title = 'Sam LaFell — Data Engineer & Data Platform Architect';
const description =
  'Sam LaFell designs how enterprises get data into Snowflake. Data Platform Architect at Snowflake, SnowPro Advanced: Architect, and writer of Dancing with Data.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.samlafell.com'),
  title,
  description,
  alternates: { canonical: '/' },
  authors: [{ name: 'Sam LaFell', url: 'https://www.samlafell.com' }],
  openGraph: { title, description, url: '/', siteName: 'Sam LaFell', type: 'profile' },
  twitter: { card: 'summary', title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#121314' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
