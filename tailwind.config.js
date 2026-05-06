/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#f5f0e6',
        ink: '#1a1a1a',
        red: '#e63946',
        'red-hover': '#d62b39',
        yellow: '#ffe066',
        blue: '#457b9d',
        surface: '#ffffff',
        'surface-raised': '#ffe8a3',
        muted: '#555555',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        card: '4px 4px 0 #1a1a1a',
        elevated: '6px 6px 0 #1a1a1a',
      },
      borderRadius: {
        none: '0',
      },
    },
  },
  plugins: [],
}
