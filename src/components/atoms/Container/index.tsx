import { cx, type VariantProps } from 'class-variance-authority';
import type { ComponentPropsWithoutRef, FC, ReactNode } from 'react'
import containerVariants from './container.cva';
import { twMerge } from 'tailwind-merge';

type ContainerProps = VariantProps<typeof containerVariants> & ComponentPropsWithoutRef<'div'> & {
  children?: ReactNode;
  screencenter?: boolean;
}

const Container: FC<ContainerProps> = ({children, ...props}) => {
  return (
    <div className={twMerge(cx(containerVariants({variant: props.variant})))}>
      <div {...props}>
        {children}
      </div>
    </div>
  )
}

export default Container
