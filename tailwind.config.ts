import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './lib/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {}
  },
  darkMode: 'class',
  plugins: []
}

export default config
