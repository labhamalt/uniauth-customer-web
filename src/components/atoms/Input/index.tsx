
import { type FC, type InputHTMLAttributes } from 'react'
import inputVariants from './input.cva'
import type { VariantProps } from 'class-variance-authority'

type InputProps = VariantProps<typeof inputVariants> & InputHTMLAttributes<HTMLInputElement> & {

}

const Input: FC<InputProps> = ({...props}) => {
  return (
    <div className='w-full'>
      <input {...props} className={inputVariants({className: props.className, variant: props.variant})}/>
    </div>
  )
}

export default Input