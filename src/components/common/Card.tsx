import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  glass?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, hover = false, glow = false, glass = false, onClick }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border/50 p-5 transition-all duration-300',
        glass ? 'glass' : 'bg-card',
        hover && 'hover:shadow-card-hover hover:-translate-y-1 cursor-pointer',
        glow && 'shadow-glow animate-pulse-glow',
        !hover && !glow && 'shadow-card',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn('flex items-center gap-3 mb-4', className)}>
      {children}
    </div>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return <div className={cn('', className)}>{children}</div>;
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={cn('flex items-center gap-4 mt-4 pt-4 border-t border-border/50', className)}>
      {children}
    </div>
  );
}
