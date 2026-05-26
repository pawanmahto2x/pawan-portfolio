/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        gold:    '#B08D57',
        bg:      '#050605',
        cream:   '#F4EFE3',
        dim:     '#ECE7DA',
      },
    },
  },
  plugins: [],
}
