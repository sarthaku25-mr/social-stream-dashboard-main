import { cn } from '@/lib/utils';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  isOnline?: boolean;
  className?: string;
  ring?: boolean;
  gradient?: boolean;
}

const sizeClasses = {
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-14 h-14',
  xl: 'w-20 h-20',
  '2xl': 'w-28 h-28',
};

const onlineSizeClasses = {
  sm: 'w-2.5 h-2.5 border-2',
  md: 'w-3 h-3 border-2',
  lg: 'w-4 h-4 border-2',
  xl: 'w-5 h-5 border-[3px]',
  '2xl': 'w-6 h-6 border-[3px]',
};

export function Avatar({ src, alt, size = 'md', isOnline, className, ring = false, gradient = false }: AvatarProps) {
  return (
    <div className={cn('relative shrink-0 group', className)}>
      {gradient && (
        <div className={cn(
          'absolute inset-0 rounded-full gradient-primary opacity-80 blur-sm scale-110 group-hover:opacity-100 transition-opacity',
        )} />
      )}
      <div className={cn(
        'relative rounded-full overflow-hidden',
        ring && 'ring-4 ring-primary/20',
        gradient && 'p-0.5 gradient-primary rounded-full'
      )}>
        <img
          src={src}
          alt={alt}
          className={cn(
            'rounded-full object-cover transition-transform duration-300 group-hover:scale-110',
            sizeClasses[size],
            gradient && 'ring-2 ring-background'
          )}
        />
      </div>
      {isOnline && (
        <span
          className={cn(
            'absolute bottom-0 right-0 block rounded-full bg-online border-background animate-pulse',
            onlineSizeClasses[size]
          )}
        />
      )}
    </div>
  );
}
