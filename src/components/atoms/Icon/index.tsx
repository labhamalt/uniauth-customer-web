import {ArrowRightIcon, QuestionIcon} from '@phosphor-icons/react';
import type { FC } from 'react';

const icons = {
  question: QuestionIcon,
  "arrow-right": ArrowRightIcon
}

type IconProps = {
  name: keyof typeof icons;
}

const Icon: FC<IconProps> = ({name}) => {
  const IconComponent = icons[name];
  return <IconComponent />
}

export default Icon
