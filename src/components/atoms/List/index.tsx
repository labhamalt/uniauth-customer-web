import type { FC, ReactElement, ReactNode } from "react"

type ListProps = {
  children: ReactElement<typeof ListItem>[]
}

type ListItemProps = {
  children: ReactNode
}


const List: FC<ListProps> = ({children}) => {
  return (
    <ul className="list flex flex-col gap-2 w-full">
      {children}
    </ul>
  )
}

export const ListItem: FC<ListItemProps> = ({children}) => {
  return (
    <li>{children}</li>
  )
}

export default List
