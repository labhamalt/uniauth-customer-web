import { cva } from "class-variance-authority";

const containerVariants = cva('', {
  variants: {
    variant: {
      screencenter: 'w-full flex flex-col justify-center items-center min-h-screen'
    }
  },
  defaultVariants: {
    variant: 'screencenter'
  }
});

export default containerVariants;