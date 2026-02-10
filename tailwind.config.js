/** @type {import('tailwindcss').Config} */
const withOpacityVariable = (variable) => ({ opacityValue }) => {
  if (opacityValue !== undefined) {
    return `rgb(var(${variable}) / ${opacityValue})`;
  }
  return `rgb(var(${variable}))`;
};

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Theme tokens mapped to CSS variables defined in app/globals.css
        background: withOpacityVariable('--background'),
        foreground: withOpacityVariable('--foreground'),
        card: withOpacityVariable('--card'),
        'card-foreground': withOpacityVariable('--card-foreground'),
        popover: withOpacityVariable('--popover'),
        'popover-foreground': withOpacityVariable('--popover-foreground'),
        primary: withOpacityVariable('--primary'),
        'primary-foreground': withOpacityVariable('--primary-foreground'),
        secondary: withOpacityVariable('--secondary'),
        'secondary-foreground': withOpacityVariable('--secondary-foreground'),
        muted: withOpacityVariable('--muted'),
        'muted-foreground': withOpacityVariable('--muted-foreground'),
        accent: withOpacityVariable('--accent'),
        'accent-foreground': withOpacityVariable('--accent-foreground'),
        destructive: withOpacityVariable('--destructive'),
        'destructive-foreground': withOpacityVariable('--destructive-foreground'),
        border: withOpacityVariable('--border'),
        input: withOpacityVariable('--input'),
        ring: withOpacityVariable('--ring'),
        // Helpful aliases used in the codebase
        'text-muted-foreground': withOpacityVariable('--muted-foreground'),
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
