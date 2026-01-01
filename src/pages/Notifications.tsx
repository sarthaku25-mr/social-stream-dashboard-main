import { useState } from 'react';
import { notifications as initialNotifications } from '@/data/mockData';
import { NotificationItem } from '@/components/Notification/NotificationItem';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/ui/button';
import { Check, Bell, Sparkles } from 'lucide-react';

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 gradient-primary opacity-10 blur-3xl" />
        
        <div className="flex items-center justify-between mb-6 relative">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl gradient-primary">
              <Bell className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-sm text-muted-foreground">{unreadCount} new updates</p>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead} className="gap-2">
              <Check className="w-4 h-4" />
              Mark all read
            </Button>
          )}
        </div>

        <div className="space-y-2 -mx-5 px-1">
          {notifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No notifications yet</h3>
              <p className="text-muted-foreground text-sm">When you get notifications, they'll show up here</p>
            </div>
          ) : (
            notifications.map((notification, index) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                index={index}
                onClick={() => {
                  setNotifications(notifications.map(n =>
                    n.id === notification.id ? { ...n, read: true } : n
                  ));
                }}
              />
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
