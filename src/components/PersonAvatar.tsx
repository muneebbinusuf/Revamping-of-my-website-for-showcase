import { useState } from 'react';

interface PersonAvatarProps {
  name: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  ring?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<PersonAvatarProps['size']>, string> = {
  xs: 'w-9 h-9 text-xs',
  sm: 'w-12 h-12 text-sm',
  md: 'w-16 h-16 text-base',
  lg: 'w-24 h-24 text-xl',
  xl: 'w-32 h-32 sm:w-36 sm:h-36 text-2xl sm:text-3xl',
};

function getInitials(name: string): string {
  const cleaned = name
    .replace(/^(prof\.|dr\.|mr\.|mrs\.|ms\.|shri|smt\.)\s*/gi, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'NS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function PersonAvatar({
  name,
  src,
  size = 'md',
  ring = true,
  className = '',
}: PersonAvatarProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  const ringCls = ring ? 'ring-2 ring-[#C98A1B]/60 ring-offset-2 ring-offset-transparent' : '';

  return (
    <div
      className={`aspect-square rounded-full overflow-hidden shrink-0 select-none flex items-center justify-center bg-gradient-to-br from-[#741E21] via-[#A12A2E] to-[#581518] text-[#F2C46D] font-bold tracking-wide shadow-sm ${SIZE_CLASSES[size]} ${ringCls} ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <span aria-hidden="true">{getInitials(name)}</span>
      )}
    </div>
  );
}
