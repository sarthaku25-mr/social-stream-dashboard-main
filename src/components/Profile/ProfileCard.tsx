import { User } from '@/data/mockData';
import { Avatar } from '@/components/common/Avatar';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/ui/button';
import { BadgeCheck, Sparkles } from 'lucide-react';

interface ProfileCardProps {
  user: User;
  isCurrentUser?: boolean;
}

export function ProfileCard({ user, isCurrentUser = false }: ProfileCardProps) {
  return (
    <Card className="overflow-hidden relative">
      {/* Animated gradient background */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20">
        <div className="absolute inset-0 bg-mesh-gradient opacity-50 animate-gradient" />
      </div>
      
      {/* Cover Image with gradient */}
      <div className="h-28 -mx-5 -mt-5 mb-4 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-90" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzLTItMi00LTJsLTIgMmMtMiAwLTQgMi00IDJzMiAyIDQgMmwyLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
        <Sparkles className="absolute top-4 right-4 w-6 h-6 text-primary-foreground/50 animate-float" />
      </div>
      
      <div className="flex flex-col items-center -mt-20 relative z-10">
        <Avatar
          src={user.avatar}
          alt={user.name}
          size="xl"
          isOnline={user.isOnline}
          gradient
          className="ring-4 ring-card shadow-elevated"
        />
        
        <div className="mt-4 text-center">
          <div className="flex items-center justify-center gap-2">
            <h2 className="text-xl font-bold text-foreground">{user.name}</h2>
            {user.isVerified && (
              <BadgeCheck className="w-6 h-6 text-primary" />
            )}
          </div>
          <p className="text-sm text-muted-foreground font-medium">@{user.username}</p>
        </div>

        <p className="mt-4 text-sm text-center text-muted-foreground px-4 leading-relaxed">
          {user.bio}
        </p>

        <div className="flex items-center gap-8 mt-6 text-sm">
          <div className="text-center group cursor-pointer">
            <p className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">{user.posts}</p>
            <p className="text-muted-foreground text-xs font-medium">Posts</p>
          </div>
          <div className="text-center group cursor-pointer">
            <p className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">{user.followers.toLocaleString()}</p>
            <p className="text-muted-foreground text-xs font-medium">Followers</p>
          </div>
          <div className="text-center group cursor-pointer">
            <p className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">{user.following}</p>
            <p className="text-muted-foreground text-xs font-medium">Following</p>
          </div>
        </div>

        {!isCurrentUser && (
          <Button className="mt-6 w-full" size="lg">
            Follow
          </Button>
        )}
        
        {isCurrentUser && (
          <Button variant="outline" className="mt-6 w-full" size="lg">
            Edit Profile
          </Button>
        )}
      </div>
    </Card>
  );
}
