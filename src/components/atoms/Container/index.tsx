import { cx, type VariantProps } from 'class-variance-authority';
import { type FC, type ReactNode } from 'react'
import containerVariants from './container.cva';

type ContainerProps = VariantProps<typeof containerVariants> & {
  children?: ReactNode;
  screencenter?: boolean;
}

const Container: FC<ContainerProps> = ({children, ...props}) => {
  return (
    <div className={cx(containerVariants(props))}>
      {children}
    </div>
  )
}

export default Container
