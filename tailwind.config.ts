import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], darkMode: 'class', theme: { extend: { colors: { ink: '#17212b', mint: '#b7f3d5', violet: '#7867e8' }, boxShadow: { soft: '0 12px 40px rgba(24,39,75,.08)' } } }, plugins: [] };
export default config;
