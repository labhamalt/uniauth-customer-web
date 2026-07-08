import { type FC, type FormHTMLAttributes } from 'react'

type FormProps = FormHTMLAttributes<HTMLFormElement> & {

}

const Form: FC<FormProps> = ({children, ...props}) => {
  return (
    <form {...props}>
      {children}
    </form>
  )
}

export default Form
