import React, { useState } from 'react';
import { cn } from '@/utils/formatters';
import { generateAvatarSvg } from '@/utils/artwork';

interface UserAvatarProps {
  name: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES = {
  xs: 'w-7 h-7',
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
};

export const UserAvatar: React.FC<UserAvatarProps> = ({
  name,
  src,
  size = 'md',
  className,
}) => {
  const [failed, setFailed] = useState(false);
  const fallback = generateAvatarSvg(name, '#804B50');

  return (
    <img
      src={failed || !src ? fallback : src}
      alt={name}
      onError={() => setFailed(true)}
      className={cn(
        'rounded-full object-cover border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shrink-0',
        SIZE_CLASSES[size],
        className
      )}
    />
  );
};
