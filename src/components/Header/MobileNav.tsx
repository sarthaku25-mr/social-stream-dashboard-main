import { NavLink, useLocation } from 'react-router-dom';
import { Home, Search, Bell, Mail, User, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MobileNavProps {
  unreadNotifications?: number;
  unreadMessages?: number;
}

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/search', icon: Search, label: 'Explore' },
  { to: '/create', icon: Plus, label: 'Post', isAction: true },
  { to: '/notifications', icon: Bell, label: 'Alerts', badge: 'notifications' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export function MobileNav({ unreadNotifications = 0, unreadMessages = 0 }: MobileNavProps) {
  const location = useLocation();

  const getBadgeCount = (badge?: string) => {
    if (badge === 'notifications') return unreadNotifications;
    if (badge === 'messages') return unreadMessages;
    return 0;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-xl border-t border-border/50 z-50 lg:hidden safe-area-pb">
      <div className="flex items-center justify-around py-2 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          const badgeCount = getBadgeCount(item.badge);

          if (item.isAction) {
            return (
              <button
                key={item.to}
                className="relative -mt-6 flex items-center justify-center w-14 h-14 rounded-2xl gradient-primary shadow-glow transition-transform active:scale-95"
              >
                <item.icon className="w-7 h-7 text-primary-foreground" />
              </button>
            );
          }

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                'relative flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <div className="relative">
                <item.icon className={cn(
                  'w-6 h-6 transition-transform',
                  isActive && 'scale-110'
                )} />
                {badgeCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full gradient-warm text-primary-foreground text-[10px] flex items-center justify-center font-bold">
                    {badgeCount > 9 ? '9+' : badgeCount}
                  </span>
                )}
              </div>
              <span className={cn(
                'text-[10px] font-semibold transition-all',
                isActive && 'text-primary'
              )}>{item.label}</span>
              {isActive && (
                <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-primary" />
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
