import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ocean: '#102f35', ivory: '#f4f0e8', champagne: '#c5a774' }, fontFamily: { serif: ['var(--font-editorial)'], sans: ['var(--font-sans)'] } } }, plugins: [] };
export default config;
