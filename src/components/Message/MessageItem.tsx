import { Message as MessageType } from '@/data/mockData';
import { Avatar } from '@/components/common/Avatar';
import { cn } from '@/lib/utils';

interface MessageItemProps {
  message: MessageType;
  onClick?: () => void;
}

export function MessageItem({ message, onClick }: MessageItemProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 p-4 rounded-lg transition-colors cursor-pointer hover:bg-accent',
        message.unread > 0 && 'bg-primary/5'
      )}
      onClick={onClick}
    >
      <Avatar
        src={message.user.avatar}
        alt={message.user.name}
        size="md"
        isOnline={message.user.isOnline}
      />
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className={cn(
            'text-sm truncate',
            message.unread > 0 ? 'font-semibold text-foreground' : 'font-medium text-foreground'
          )}>
            {message.user.name}
          </h4>
          <span className="text-xs text-muted-foreground shrink-0">{message.time}</span>
        </div>
        <p className={cn(
          'text-sm truncate mt-0.5',
          message.unread > 0 ? 'text-foreground' : 'text-muted-foreground'
        )}>
          {message.lastMessage}
        </p>
      </div>

      {message.unread > 0 && (
        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-medium shrink-0">
          {message.unread}
        </div>
      )}
    </div>
  );
}
