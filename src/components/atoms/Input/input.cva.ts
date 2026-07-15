import { cva } from "class-variance-authority";

const inputVariants = cva('focus:outline-none', {
  variants: {
    variant: {
      primary: 'px-4 py-3 bg-neutral-200 rounded-xl placeholder:font-medium'
    }
  }
});


export default inputVariants;