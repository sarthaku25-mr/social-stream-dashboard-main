import { Notification as NotificationType } from '@/data/mockData';
import { Avatar } from '@/components/common/Avatar';
import { Heart, MessageCircle, UserPlus, AtSign } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NotificationItemProps {
  notification: NotificationType;
  onClick?: () => void;
  index?: number;
}

const iconMap = {
  like: Heart,
  comment: MessageCircle,
  follow: UserPlus,
  mention: AtSign,
};

const iconColorMap = {
  like: 'text-like bg-like/15',
  comment: 'text-primary bg-primary/15',
  follow: 'text-success bg-success/15',
  mention: 'text-warning bg-warning/15',
};

export function NotificationItem({ notification, onClick, index = 0 }: NotificationItemProps) {
  const Icon = iconMap[notification.type];

  return (
    <div
      className={cn(
        'flex items-start gap-4 p-4 rounded-xl transition-all duration-300 cursor-pointer animate-fade-in opacity-0',
        notification.read 
          ? 'bg-transparent hover:bg-accent/50' 
          : 'bg-primary/5 hover:bg-primary/10 shadow-sm',
        `stagger-${Math.min(index + 1, 5)}`
      )}
      onClick={onClick}
    >
      <div className="relative">
        <Avatar
          src={notification.user.avatar}
          alt={notification.user.name}
          size="md"
          gradient={!notification.read}
        />
        <div className={cn(
          'absolute -bottom-1 -right-1 p-1.5 rounded-full shadow-sm',
          iconColorMap[notification.type]
        )}>
          <Icon className="w-3 h-3" />
        </div>
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground leading-relaxed">
          <span className="font-bold hover:text-primary transition-colors cursor-pointer">{notification.user.name}</span>{' '}
          <span className="text-muted-foreground">{notification.message}</span>
        </p>
        <p className="text-xs text-muted-foreground mt-1.5 font-medium">{notification.time}</p>
      </div>

      {!notification.read && (
        <div className="w-2.5 h-2.5 rounded-full gradient-primary shrink-0 mt-2 animate-pulse" />
      )}
    </div>
  );
}
