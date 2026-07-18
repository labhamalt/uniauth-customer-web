import type {ReactNode, FC, ComponentPropsWithoutRef} from 'react'
import cardVariants from './card.cva'
import { cx, type VariantProps } from 'class-variance-authority'
import { twMerge } from 'tailwind-merge'

type CardProps = VariantProps<typeof cardVariants> & ComponentPropsWithoutRef<'div'> & {
  children?: ReactNode | ReactNode[]
}

const Card: FC<CardProps> = ({children, className, ...props}) => {
  return (
    <div className={twMerge(cx(cardVariants(), className))} {...props}>
      {children}
    </div>
  )
}

export default Card
