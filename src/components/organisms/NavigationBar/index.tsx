import Button from "@/components/atoms/Button"
import Text from "@/components/atoms/Text"
import uniauth from '@uniauth-org/core'
import type { FC } from "react"

type NavigationBarProps = {}

const NavigationBar: FC<NavigationBarProps> = () => {

  const loginWithUniAuth = () => {
    console.log('kferhfbuegrfureg')
    uniauth.auth.signin({email: '8uLjO@example.com', password: 'password'})
  }

  return (
    <div className="flex items-center gap-4 mt-12 ml-6">
      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/3840px-Google_%22G%22_logo.svg.png" className="w-14" />
      <div>
        <Text size="2xl" weight='semibold'>Google</Text>
        <Text size="sm" weight='light'>900+ Members</Text>
      </div>

      <Button onClick={loginWithUniAuth}>Sign in with UniAuth</Button>
    </div>
  )
}

export default NavigationBar