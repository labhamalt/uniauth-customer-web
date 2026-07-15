import type {ReactNode, FC} from 'react'

type CardProps = {
  children?: ReactNode | ReactNode[]
}

const Card: FC<CardProps> = ({children}) => {
  return (
    <div className='card bg-white py-8 px-8 shadow rounded-md'>
      {children}
    </div>
  )
}

export default Card
