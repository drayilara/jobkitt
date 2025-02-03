import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    extend: {
      background: {
        "button-gradient-primary":
          "linear-gradient(180deg, #6b41f6 0%, #8967f8 132.32%)",
        "button-gradient-primary-hover":
          "linear-gradient(180deg, #8967f8 0%, #8967f8 0%)",
      },
      backgroundImage: {
        "random-character": "url('/assets/icons/random_xter_background.svg')",
      },
      screens: {
        xsm: "375px",
      },
      boxShadow: {
        "purple-lg":
          "0 10px 15px -3px rgba(128,90,213,0.6), 0 4px 6px -4px rgba(128,90,213,0.6)",
        "purple-md":
          "0 4px 6px -1px rgba(128,90,213,0.6), 0 2px 4px -2px rgba(128,90,213,0.6)",
      },
      fontFamily: {
        Roboto: ["Roboto", "sans-serif"],
        Montserrat: ["Montserrat", "sans-serif"],
        Playfair: ["Playfair Display", "serif"],
        Lora: ["Lora", "serif"],
        Palatino: ["Palatino", "serif"],
        Parisienne: ["Parisienne", "cursive"],
      },
      colors: {
        "jkitt-purple-50": "#f0ecfe",
        "jkitt-purple-100": "#d1c4fc",
        "jkitt-purple-200": "#bba8fb",
        "jkitt-purple-300": "#9c80f9",
        "jkitt-purple-400": "#8967f8",
        "jkitt-purple-500": "#6b41f6",
        "jkitt-purple-600": "#613be0",

        "jkitt-neutral-50": "#ffffff",
        "jkitt-neutral-100": "#fcfdfd",
        "jkitt-neutral-200": "#f9fafb",
        "jkitt-neutral-300": "#f6f8f9",
        "jkitt-neutral-400": "#f5f7f9",
        "jkitt-neutral-500": "#f2f4f7",
        "jkitt-neutral-600": "#f0f3f6",
        "jkitt-neutral-700": "#ebeef2",

        "jkitt-dark-50": "#e7e6ea",
        "jkitt-dark-100": "#b5b3be",
        "jkitt-dark-200": "#928e9e",
        "jkitt-dark-300": "#605a72",
        "jkitt-dark-400": "#413a57",
        "jkitt-dark-500": "#11092d",

        "jkitt-yellow-50": "#fef8e6",
        "jkitt-yellow-100": "#fce9b1",
        "jkitt-yellow-200": "#fadf8b",
        "jkitt-yellow-300": "#f8d055",
        "jkitt-yellow-400": "#f7c735",
        "jkitt-yellow-500": "#f5b902",
        "jkitt-yellow-600": "#dfa802",
        "jkitt-yellow-700": "#ae8301",
        "jkitt-yellow-800": "#876601",
        "jkitt-yellow-900": "#674e01",

        "jkitt-blue-50": "#e9f0fe",
        "jkitt-blue-100": "#bbd2fa",
        "jkitt-blue-200": "#9bbcf8",
        "jkitt-blue-300": "#6d9df5",
        "jkitt-blue-400": "#518af3",
        "jkitt-blue-500": "#256df0",
        "jkitt-blue-600": "#2263da",
        "jkitt-blue-700": "#1a4daa",
        "jkitt-blue-800": "#143c84",
        "jkitt-blue-900": "#102e65",

        "jkitt-green-50": "#e7f9f2",
        "jkitt-green-100": "#b4ecd6",
        "jkitt-green-200": "#90e3c2",
        "jkitt-green-300": "#5dd6a7",
        "jkitt-green-400": "#3dce95",
        "jkitt-green-500": "#0dc27b",
        "jkitt-green-600": "#0cb170",
        "jkitt-green-700": "#098a57",
        "jkitt-green-800": "#076b44",
        "jkitt-green-900": "#055134",

        "jkitt-orange-50": "#fff4eb",
        "jkitt-orange-100": "#feddc1",
        "jkitt-orange-200": "#fecca3",
        "jkitt-orange-300": "#feb57a",
        "jkitt-orange-400": "#fda660",
        "jkitt-orange-500": "#fd9038",
        "jkitt-orange-600": "#e68333",
        "jkitt-orange-700": "#b46628",
        "jkitt-orange-800": "#8b4f1f",
        "jkitt-orange-900": "#6a3c18",

        "jkitt-tomato-50": "#ffefee",
        "jkitt-tomato-100": "#ffcccb",
        "jkitt-tomato-200": "#ffb4b2",
        "jkitt-tomato-300": "#ff918f",
        "jkitt-tomato-400": "#ff7c79",
        "jkitt-tomato-500": "#ff5b58",
        "jkitt-tomato-600": "#e85350",
        "jkitt-tomato-700": "#b5413e",
        "jkitt-tomato-800": "#8c3230",
        "jkitt-tomato-900": "#6b2625",

        "jkitt-amber-50": "#fefce6",
        "jkitt-amber-100": "#f1de01",
        "jkitt-amber-200": "#655d00",

        "jkitt-flame-50": "#fbeae9",
        "jkitt-flame-100": "#d92d20",
        "jkitt-flame-200": "#5b130d",

        "jkitt-forest-50": "#eff9e7",
        "jkitt-forest-100": "#62c611",
        "jkitt-forest-200": "#295307",
        "gradient-purple-start": "#6B41F6",
        "gradient-purple-end": "#8967F8",
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("flowbite/plugin")],
};
export default config;
