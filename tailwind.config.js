/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': 'var(--bg-primary)',
        'bg-secondary': 'var(--bg-secondary)',
        'bg-card': 'var(--bg-card)',
        'accent-gold': 'var(--accent-gold)',
        'accent-gold-muted': 'var(--accent-gold-muted)',
        'accent-cream': 'var(--accent-cream)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"EB Garamond"', 'serif'],
        label: ['Cinzel', 'serif'],
        quote: ['"Cormorant SC"', 'serif'],
      },
      boxShadow: {
        gold: 'var(--shadow-gold)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'slow-pan': 'slowPan 30s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slowPan: {
          '0%': { transform: 'scale(1.05) translate(0, 0)' },
          '100%': { transform: 'scale(1.1) translate(-2%, -1%)' },
        },
      },
    },
  },
  plugins: [],
}
