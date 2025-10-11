module.exports = {
  content: [
    "./**/*.html",
    "./**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{html,js}",
  ],
  safelist: [
    // keep utility variants and common patterns used in HTML / input.css
    { pattern: /^(sd|sm|md|lg|xl|2xl):/ },
    { pattern: /^group-hover:/ },
    { pattern: /^hover:/ },
    { pattern: /^from-/ },
    { pattern: /^bg-/ },
    { pattern: /^text-/ },
    { pattern: /^shadow/ },
    { pattern: /^rounded/ },
    { pattern: /^aspect-/ },
    { pattern: /^transition/ },
    { pattern: /^transform/ },
    { pattern: /^duration-/ },
    { pattern: /^max-w-/ },
  ],
  theme: {
    extend: {
      screens: {
        // custom small breakpoint used in your HTML ("sd:")
        sd: '480px',
      },
    },
  },
  plugins: [],
}
