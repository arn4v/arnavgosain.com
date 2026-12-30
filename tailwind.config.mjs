"use strict";
const { sky: _, ...colors } = require("tailwindcss/colors");
const { spacing, fontFamily } = require("tailwindcss/defaultTheme");
const radixColors = require("@radix-ui/colors");
const typography = require("@tailwindcss/typography");

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ['"IBM Plex Sans"', ...fontFamily.sans],
        sans: ['"IBM Plex Sans"', ...fontFamily.sans],
        serif: ['"IBM Plex Serif"', ...fontFamily.serif],
      },
      colors: {
        ...colors,
        radix: radixColors,
        ink: "#F2F2F4",
        secondary: "#8D8F98",
        flow: "#AFC2E6",
        "flow-end": "#C9B6EA",
      },
      borderColor: {
        ...colors,
        radix: radixColors,
      },
      // thanks @leerob; https://github.com/leerob/leerob.io
      typography: (theme) => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": "#C4C6CD",
            "--tw-prose-headings": theme("colors.ink"),
            "--tw-prose-lead": theme("colors.secondary"),
            "--tw-prose-links": theme("colors.flow"),
            "--tw-prose-bold": theme("colors.ink"),
            "--tw-prose-counters": theme("colors.secondary"),
            "--tw-prose-bullets": theme("colors.secondary"),
            "--tw-prose-hr": "rgb(255 255 255 / 0.1)",
            "--tw-prose-quotes": theme("colors.ink"),
            "--tw-prose-quote-borders": "rgb(255 255 255 / 0.16)",
            "--tw-prose-captions": theme("colors.secondary"),
            "--tw-prose-code": theme("colors.flow"),
            "--tw-prose-pre-code": theme("colors.ink"),
            "--tw-prose-pre-bg": "rgb(255 255 255 / 0.06)",
            "--tw-prose-th-borders": "rgb(255 255 255 / 0.16)",
            "--tw-prose-td-borders": "rgb(255 255 255 / 0.07)",
            a: {
              "&:hover": {
                color: theme("colors.flow-end"),
              },
            },
            "h2,h3,h4": {
              "scroll-margin-top": spacing[32],
            },
            "blockquote p:first-of-type::before": false,
            "blockquote p:last-of-type::after": false,
          },
        },
      }),
    },
  },
  plugins: [typography],
};
