/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        "custom-radial":
          "radial-gradient(circle at center, #0ED7FF 10%, #a3eaff 30%)",
      },
      scale: {
        135: "1.38",
        165: "1.65",
        120: "1.15",
        130: "1.26",
      },
      screens: {
        xxl: "1140px",
        ssm: "385px",
      },
    },
  },
  plugins: [],
};
