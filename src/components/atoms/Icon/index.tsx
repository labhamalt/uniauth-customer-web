import {ArrowRightIcon, QuestionIcon, type IconProps as PhosphorIconProps} from '@phosphor-icons/react';
import type { FC } from 'react';

const icons = {
  question: QuestionIcon,
  "arrow-right": ArrowRightIcon
}

type IconProps = PhosphorIconProps & {
  name: keyof typeof icons;
}

const Icon: FC<IconProps> = ({name, ...props}) => {
  const IconComponent = icons[name];
  return <IconComponent {...props}/>
}

export default Icon
