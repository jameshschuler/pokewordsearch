/** @type {import('tailwindcss').Config} */
import daisyui from 'daisyui'
export default {
    content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  safelist: [
    "bg-amber-300",
    "bg-blue-300",
    "bg-cyan-300",
    "bg-emerald-300",
    "bg-green-300",
    "bg-indigo-300",
    "bg-lime-300",
    "bg-orange-300",
    "bg-purple-300",
    "bg-red-300",
    "bg-sky-300",
    "bg-teal-300",
    "bg-violet-300",
    "bg-yellow-300",
    "bg-fuchsia-300",
    "bg-pink-300",
    "bg-rose-300",
    "grid-cols-8",
    "grid-cols-9",
    "grid-cols-10",
    "grid-cols-11",
    "grid-cols-12"
  ],
  plugins: [daisyui],
  daisyui: {
    themes: ["light", "dark", "cupcake"],
  },
}

