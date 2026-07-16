import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  // 1. Base styles applied to all buttons
  "inline-flex items-center rounded-full w-full justify-center text-sm font-medium transition-colors focus:outline-none disabled:opacity-50",
  {
    // 2. Define your design variants
    variants: {
      variant: {
        primary: "bg-primary text-white hover:bg-blue-700",
        secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
        outline: "border border-neutral-500 bg-transparent hover:bg-gray-200",
      },
      size: {
        sm: "h-8 px-3",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-lg",
      },
      rounded: {
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      }
    },
    // 3. Fallback styles if no props are passed
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);