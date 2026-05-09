/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C4B5FD',
        secondary: '#FBCFE8',
        background: '#0F172A',
        card: '#1E293B',
        alert: '#FDA4AF',
        safe: '#99F6E4',
        text: '#F8FAFC',
      },
    },
  },
  plugins: [],
}