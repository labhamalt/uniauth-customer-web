import { cva } from "class-variance-authority";

export const textVariants = cva(
  // Base classes applied to all typography elements
  "text-slate-900 antialiased", 
  {
    variants: {
      variant: {
        h1: "scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl",
        h2: "scroll-m-20 text-3xl font-semibold tracking-tight pb-2 border-b border-slate-200 dark:border-slate-800",
        h3: "scroll-m-20 text-2xl font-semibold tracking-tight",
        h4: "scroll-m-20 text-xl font-semibold tracking-tight",
        p: "leading-7",
        lead: "text-xl text-slate-600 dark:text-slate-400 font-normal leading-relaxed",
        muted: "text-sm text-slate-500 dark:text-slate-400 font-normal",
        small: "text-sm font-medium leading-none",
      },
      size: {
        xs: "text-xs",
        sm: "text-sm",
        base: "text-base",
        lg: "text-lg",
        xl: "text-xl",
        "2xl": "text-2xl",
        "3xl": "text-3xl",
        "4xl": "text-4xl",
        "5xl": "text-5xl",
      },
      weight: {
        light: "font-light",
        normal: "font-normal",
        medium: "font-medium",
        semibold: "font-semibold",
        bold: "font-bold",
        extrabold: "font-extrabold",
      },
      font: {
        inter: 'font-inter',
        mono: 'font-mono'
      }
    },
    defaultVariants: {
      variant: "p",
      size: "base",
      weight: "normal",
      font: 'inter'
    },
  }
);