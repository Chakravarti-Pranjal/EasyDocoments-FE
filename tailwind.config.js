/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        "custom-radial":
          "radial-gradient(circle at center, #0ED7FF 10%, #a3eaff 30%)",
      },
    },
  },
  plugins: [],
};
