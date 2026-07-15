import { cx, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { textVariants } from "./text.cva";
import { twMerge } from "tailwind-merge";

export type TextElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';

export type TextProps<T extends TextElement = 'p'> = VariantProps<typeof textVariants> &
  ComponentPropsWithoutRef<T> & {
    as?: T;
    children?: ReactNode;
  };

const Text = <T extends TextElement = 'p'>({
  as,
  children,
  className,
  ...props
}: TextProps<T>) => {
  const Component = as || 'p';

  return (
    <Component className={twMerge(cx(textVariants({...props, className})))}>
      {children}
    </Component>
  );
};

export default Text;