import {cx, type VariantProps} from 'class-variance-authority';
import type { ButtonHTMLAttributes, FC } from "react";
import { buttonVariants } from './button.cva';
import { twMerge } from 'tailwind-merge';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & {
}

const Button: FC<ButtonProps> = ({className, children, onClick, ...props}) => {
  return (
    <button className={twMerge(cx(buttonVariants(props), className))} onClick={onClick}>
      {children}
    </button>
  )
}
export default Button