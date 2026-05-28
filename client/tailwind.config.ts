import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors: { champagne: '#C6A66A', midnight: '#0D1B2A' } } },
  plugins: []
} satisfies Config;
