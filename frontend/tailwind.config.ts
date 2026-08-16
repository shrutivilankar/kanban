import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'accent-yellow': '#ecad0a',
        'blue-primary': '#209dd7',
        'purple-secondary': '#753991',
        'navy-dark': '#032147',
        'gray-text': '#888888',
      },
      backgroundColor: {
        'accent-yellow': '#ecad0a',
        'blue-primary': '#209dd7',
        'purple-secondary': '#753991',
        'navy-dark': '#032147',
      },
      textColor: {
        'navy-dark': '#032147',
        'gray-text': '#888888',
      },
      borderColor: {
        'accent-yellow': '#ecad0a',
        'blue-primary': '#209dd7',
      },
    },
  },
  plugins: [],
};
export default config;
