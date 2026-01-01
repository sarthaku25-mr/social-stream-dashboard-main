import { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Sparkles } from 'lucide-react';
import { Post as PostType } from '@/data/mockData';
import { Avatar } from '@/components/common/Avatar';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/common/Card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { BadgeCheck } from 'lucide-react';

interface PostProps {
  post: PostType;
  onLike?: (postId: string) => void;
  index?: number;
}

export function Post({ post, onLike, index = 0 }: PostProps) {
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked || false);
  const [showAnimation, setShowAnimation] = useState(false);
  const [showHeartBurst, setShowHeartBurst] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
      setShowAnimation(true);
      setShowHeartBurst(true);
      setTimeout(() => setShowAnimation(false), 400);
      setTimeout(() => setShowHeartBurst(false), 600);
    }
    setIsLiked(!isLiked);
    onLike?.(post.id);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  return (
    <Card 
      hover 
      className={cn(
        'animate-fade-in opacity-0',
        `stagger-${Math.min(index + 1, 5)}`
      )}
    >
      <CardHeader>
        <Avatar
          src={post.author.avatar}
          alt={post.author.name}
          size="md"
          isOnline={post.author.isOnline}
          gradient={post.author.isVerified}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="font-bold text-foreground truncate">
              {post.author.name}
            </h3>
            {post.author.isVerified && (
              <BadgeCheck className="w-5 h-5 text-primary shrink-0" />
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            @{post.author.username} · {post.time}
          </p>
        </div>
        <Button variant="ghost" size="icon-sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </CardHeader>

      <CardContent>
        <p className="text-foreground leading-relaxed whitespace-pre-wrap text-[15px]">
          {post.content}
        </p>
        {post.image && (
          <div className="mt-4 relative overflow-hidden rounded-xl group/image">
            <img
              src={post.image}
              alt="Post content"
              className="w-full object-cover max-h-[400px] transition-transform duration-500 group-hover/image:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity" />
            
            {/* Double-tap heart animation */}
            {showHeartBurst && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Heart className="w-24 h-24 text-like fill-like animate-like-pop drop-shadow-lg" />
              </div>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="justify-between">
        <div className="flex items-center gap-1">
          <Button
            variant={isLiked ? 'like-active' : 'like'}
            size="sm"
            onClick={handleLike}
            className={cn(
              'group/like',
              showAnimation && 'animate-like-pop'
            )}
          >
            <Heart
              className={cn(
                'w-5 h-5 transition-all duration-300',
                isLiked ? 'fill-current scale-110' : 'group-hover/like:scale-110'
              )}
            />
            <span className="font-semibold">{likes}</span>
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/10 group/comment">
            <MessageCircle className="w-5 h-5 group-hover/comment:scale-110 transition-transform" />
            <span>{post.comments}</span>
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-success hover:bg-success/10 group/share">
            <Share2 className="w-5 h-5 group-hover/share:scale-110 transition-transform" />
            <span>{post.shares}</span>
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={handleBookmark}
          className={cn(
            'text-muted-foreground hover:text-warning transition-all duration-300',
            isBookmarked && 'text-warning scale-110'
          )}
        >
          <Bookmark className={cn('w-5 h-5 transition-all', isBookmarked && 'fill-current')} />
        </Button>
      </CardFooter>
    </Card>
  );
}
