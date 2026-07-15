import {cx, type VariantProps} from 'class-variance-authority';
import type { ButtonHTMLAttributes, FC } from "react";
import { buttonVariants } from './button.cva';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & {
}

const Button: FC<ButtonProps> = ({className, children, ...props}) => {
  return (
    <button className={cx(buttonVariants(props), className)}>
      {children}
    </button>
  )
}
export default Button