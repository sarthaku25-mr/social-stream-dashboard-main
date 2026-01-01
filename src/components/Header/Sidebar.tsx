import { NavLink, useLocation } from 'react-router-dom';
import { Home, User, Bell, Mail, Search, Bookmark, Settings, Sun, Moon, PenSquare, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/common/Avatar';
import { currentUser } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface SidebarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  unreadNotifications?: number;
  unreadMessages?: number;
}

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/search', icon: Search, label: 'Explore' },
  { to: '/notifications', icon: Bell, label: 'Notifications', badge: 'notifications' },
  { to: '/messages', icon: Mail, label: 'Messages', badge: 'messages' },
  { to: '/bookmarks', icon: Bookmark, label: 'Bookmarks' },
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar({ theme, onToggleTheme, unreadNotifications = 0, unreadMessages = 0 }: SidebarProps) {
  const location = useLocation();

  const getBadgeCount = (badge?: string) => {
    if (badge === 'notifications') return unreadNotifications;
    if (badge === 'messages') return unreadMessages;
    return 0;
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-72 bg-sidebar/80 backdrop-blur-xl border-r border-sidebar-border/50 p-5 flex flex-col z-40 lg:flex hidden">
      {/* Logo */}
      <div className="flex items-center gap-3 px-3 py-4 mb-6">
        <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center shadow-glow-sm">
          <Sparkles className="text-primary-foreground w-6 h-6" />
        </div>
        <span className="text-2xl font-bold text-gradient">Social</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          const badgeCount = getBadgeCount(item.badge);
          
          return (
            <NavLink key={item.to} to={item.to}>
              <Button
                variant={isActive ? 'nav-item-active' : 'nav-item'}
                className={cn(
                  'relative h-12 text-base',
                  isActive && 'shadow-glow-sm'
                )}
              >
                <item.icon className={cn('w-5 h-5', isActive && 'text-primary')} />
                <span>{item.label}</span>
                {badgeCount > 0 && (
                  <span className="absolute left-10 top-1 w-5 h-5 rounded-full gradient-warm text-primary-foreground text-xs flex items-center justify-center font-bold animate-bounce-subtle">
                    {badgeCount > 9 ? '9+' : badgeCount}
                  </span>
                )}
              </Button>
            </NavLink>
          );
        })}
      </nav>

      {/* Post Button */}
      <Button className="w-full mb-4 h-14 text-base gap-3" size="xl">
        <PenSquare className="w-5 h-5" />
        <span>Create Post</span>
      </Button>

      {/* Theme Toggle */}
      <Button
        variant="ghost"
        className="w-full justify-start gap-4 mb-4 h-12"
        onClick={onToggleTheme}
      >
        {theme === 'light' ? (
          <>
            <Moon className="w-5 h-5" />
            <span>Dark Mode</span>
          </>
        ) : (
          <>
            <Sun className="w-5 h-5" />
            <span>Light Mode</span>
          </>
        )}
      </Button>

      {/* User Profile */}
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-sidebar-accent/50 hover:bg-sidebar-accent transition-all duration-300 cursor-pointer group">
        <Avatar
          src={currentUser.avatar}
          alt={currentUser.name}
          size="md"
          isOnline
          gradient
        />
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm text-sidebar-foreground truncate group-hover:text-primary transition-colors">
            {currentUser.name}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            @{currentUser.username}
          </p>
        </div>
      </div>
    </aside>
  );
}
