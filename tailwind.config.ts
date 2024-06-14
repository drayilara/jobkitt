import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'button-gradient-primary':
          'linear-gradient(180deg, #6b41f6 0%, #8967f8 132.32%)',
        'button-gradient-primary-hover':
          'linear-gradient(180deg, #8967f8 0%, #8967f8 0%)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
export default config;
