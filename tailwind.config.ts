import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#111827',
        muted: '#6b7280',
        subtle: '#9ca3af',
        line: '#e9e6df',
        canvas: '#f7f5f0',
        night: { DEFAULT: '#0e1130', 2: '#161a45', 3: '#22275e' },
        brand: { 50: '#eef0ff', 100: '#e0e3ff', 200: '#c4c9ff', 400: '#7c83f5', DEFAULT: '#4f46e5', 600: '#4338ca', 700: '#3730a3' },
        saffron: { 50: '#fff6eb', 100: '#ffe8cc', 400: '#f9a43a', DEFAULT: '#ee8a1a', 600: '#c96f0c' },
        jade: { 50: '#ebf8f3', DEFAULT: '#14966b' },
        rose: { 50: '#fdeff0', DEFAULT: '#d6455d' },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(17,24,39,.04), 0 1px 3px rgba(17,24,39,.04)',
        lift: '0 12px 32px -12px rgba(30,27,75,.22), 0 2px 6px rgba(17,24,39,.05)',
        glow: '0 10px 30px -10px rgba(79,70,229,.55)',
      },
      keyframes: {
        'fade-up': { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'scale-in': { from: { opacity: '0', transform: 'scale(.96) translateY(-4px)' }, to: { opacity: '1', transform: 'none' } },
        'grow-x': { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
        'grow-y': { from: { transform: 'scaleY(0)' }, to: { transform: 'scaleY(1)' } },
        ring: { from: { strokeDashoffset: 'var(--ring-c)' } },
        float: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(10px,-14px)' } },
        shimmer: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
        pop: { '0%': { transform: 'scale(.6)' }, '60%': { transform: 'scale(1.15)' }, '100%': { transform: 'scale(1)' } },
        ping: { '75%,100%': { transform: 'scale(2.2)', opacity: '0' } },
      },
      animation: {
        'fade-up': 'fade-up .6s cubic-bezier(.22,1,.36,1) both',
        'fade-in': 'fade-in .4s ease both',
        'scale-in': 'scale-in .22s cubic-bezier(.22,1,.36,1) both',
        'grow-x': 'grow-x 1.1s cubic-bezier(.22,1,.36,1) both',
        'grow-y': 'grow-y .9s cubic-bezier(.22,1,.36,1) both',
        ring: 'ring 1.4s cubic-bezier(.22,1,.36,1) both',
        float: 'float 9s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        pop: 'pop .35s cubic-bezier(.22,1,.36,1)',
        ping: 'ping 1.8s cubic-bezier(0,0,.2,1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
