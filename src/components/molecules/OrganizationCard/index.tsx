import Card from '@/components/atoms/Card'
import Text from '@/components/atoms/Text'
import type { FC } from 'react'


const OrganizationCard: FC = () => {
  return (
    <div>
      <label className='relative'>
        <input className="peer hidden" type="radio" name="organization" />
        <Card className='w-full peer-checked:border-blue-500 peer-checked:border-2'>
          <div className='flex gap-4'>
            <div className='bg-neutral-300 w-14 h-14 rounded-full' />
            <div>
              <Text size="lg" weight="medium">Google</Text>
              <Text size="sm">@google</Text>
            </div>
          </div>
          <Text size="xs" className='mt-2'>Google is the most popular & widely used search engine with over 3 Billion+ active users.</Text>
        </Card>
        <div className='absolute top-4 right-4 w-6 h-6 rounded-full peer-checked:border-3 peer-checked:border-blue-500'></div>
      </label>
    </div>
  )
}

export default OrganizationCard
