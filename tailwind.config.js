/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090B',
        charcoal: '#121215',
        'charcoal-elevated': '#18181C',
        'ink-primary': '#F4F4F5',
        'ink-secondary': '#A1A1AA',
        lime: {
          electric: '#D9F99D',
          vibrant: '#A3E635',
        },
        violet: {
          accent: '#A78BFA',
        },
        coral: {
          accent: '#FB7185',
        },
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderColor: {
        hairline: 'rgba(255, 255, 255, 0.08)',
      },
    },
  },
  plugins: [],
};
