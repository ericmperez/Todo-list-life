import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        jira: {
          bg: "#FAFBFC",
          panel: "#FFFFFF",
          border: "#DFE1E6",
          text: "#172B4D",
          subtle: "#5E6C84",
          accent: "#0052CC",
          accentHover: "#0747A6",
          sidebar: "#1D2125",
          sidebarText: "#B6C2CF",
          sidebarActive: "#22272B",
        },
        status: {
          todo: "#DFE1E6",
          progress: "#DEEBFF",
          review: "#FFFAE6",
          done: "#E3FCEF",
        },
        priority: {
          highest: "#CD1F1F",
          high: "#E97F33",
          medium: "#E2B203",
          low: "#2684FF",
          lowest: "#5E6C84",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Oxygen",
          "Ubuntu",
          "Helvetica Neue",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(9,30,66,0.08), 0 0 1px rgba(9,30,66,0.31)",
        modal: "0 8px 24px rgba(9,30,66,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
