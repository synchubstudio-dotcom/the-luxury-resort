import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';
import { SiteShell } from '@/components/SiteShell';
const editorial = Cormorant_Garamond({ subsets: ['latin'], weight: ['400','500','600','700'], variable: '--font-editorial', display: 'swap' });
const sans = DM_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
export const metadata: Metadata = { title: { default: 'Aurelia Maldives — A World Beyond the Ordinary', template: '%s — Aurelia Maldives' }, description: 'An island sanctuary in the Indian Ocean. Discover Aurelia Maldives, where the ocean meets imagination.', icons: { icon: '/favicon.svg' }, openGraph: { title: 'Aurelia Maldives', description: 'A world beyond the ordinary.', type: 'website' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body className={`${editorial.variable} ${sans.variable}`}><SiteShell>{children}</SiteShell></body></html>; }
