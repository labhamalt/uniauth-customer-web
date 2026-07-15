import type { FC, ReactElement, ReactNode } from "react"

type ListProps = {
  children: ReactElement<typeof ListItem>[]
}

type ListItemProps = {
  children: ReactNode
}


const List: FC<ListProps> = ({children}) => {
  return (
    <div className="list flex flex-col gap-2 w-full">
      {children}
    </div>
  )
}

export const ListItem: FC<ListItemProps> = ({children}) => {
  return (
    <>{children}</>
  )
}

export default List
