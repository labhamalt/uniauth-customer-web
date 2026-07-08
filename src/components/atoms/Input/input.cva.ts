import { cva } from "class-variance-authority";

const inputVariants = cva('focus:outline-none', {
  variants: {
    variant: {
      primary: 'p-4 bg-neutral-200 rounded-xl placeholder:font-medium'
    }
  }
});


export default inputVariants;