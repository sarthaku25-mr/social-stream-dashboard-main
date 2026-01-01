import { useState } from 'react';
import { posts as initialPosts, currentUser } from '@/data/mockData';
import { Post } from '@/components/Post/Post';
import { ProfileCard } from '@/components/Profile/ProfileCard';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/common/Avatar';
import { Image, Smile, MapPin, Sparkles, TrendingUp } from 'lucide-react';

export default function Home() {
  const [posts, setPosts] = useState(initialPosts);
  const [newPostContent, setNewPostContent] = useState('');

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handlePost = () => {
    if (!newPostContent.trim()) return;
    
    const newPost = {
      id: Date.now().toString(),
      author: currentUser,
      content: newPostContent,
      likes: 0,
      comments: 0,
      shares: 0,
      time: 'Just now',
      isLiked: false,
    };
    
    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Main Feed */}
      <div className="lg:col-span-8 space-y-5">
        {/* Create Post */}
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 gradient-primary opacity-10 blur-3xl" />
          <div className="flex gap-4 relative">
            <Avatar src={currentUser.avatar} alt={currentUser.name} size="md" gradient />
            <div className="flex-1">
              <textarea
                placeholder="What's happening?"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="w-full bg-transparent resize-none outline-none text-foreground placeholder:text-muted-foreground min-h-[100px] text-[15px] leading-relaxed"
              />
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 rounded-xl">
                    <Image className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-warning hover:bg-warning/10 rounded-xl">
                    <Smile className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-success hover:bg-success/10 rounded-xl">
                    <MapPin className="w-5 h-5" />
                  </Button>
                </div>
                <Button onClick={handlePost} disabled={!newPostContent.trim()} className="px-6">
                  Post
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Posts Feed */}
        <div className="space-y-5">
          {posts.map((post, index) => (
            <Post key={post.id} post={post} onLike={handleLike} index={index} />
          ))}
        </div>
      </div>

      {/* Right Sidebar - Hidden on mobile */}
      <div className="lg:col-span-4 space-y-5 hidden lg:block">
        <ProfileCard user={currentUser} isCurrentUser />
        
        {/* Trending */}
        <Card>
          <div className="flex items-center gap-2 mb-5">
            <div className="p-2 rounded-xl gradient-accent">
              <TrendingUp className="w-4 h-4 text-accent-foreground" />
            </div>
            <h3 className="font-bold text-foreground">Trending Now</h3>
          </div>
          <div className="space-y-4">
            {['#ReactJS', '#WebDev', '#TypeScript', '#TailwindCSS', '#OpenSource'].map((tag, i) => (
              <div key={tag} className="flex items-center justify-between group cursor-pointer">
                <div>
                  <span className="text-primary font-semibold group-hover:underline">{tag}</span>
                  <p className="text-xs text-muted-foreground mt-0.5">{Math.floor(Math.random() * 10 + 1)}K posts</p>
                </div>
                <Sparkles className="w-4 h-4 text-muted-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </Card>

        {/* Who to Follow */}
        <Card>
          <h3 className="font-bold text-foreground mb-5">Who to Follow</h3>
          <div className="space-y-4">
            {initialPosts.slice(0, 3).map((post) => (
              <div key={post.author.id} className="flex items-center gap-3 group">
                <Avatar 
                  src={post.author.avatar} 
                  alt={post.author.name} 
                  size="md" 
                  isOnline={post.author.isOnline}
                  gradient={post.author.isVerified}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">{post.author.name}</p>
                  <p className="text-xs text-muted-foreground truncate">@{post.author.username}</p>
                </div>
                <Button variant="outline" size="sm" className="shrink-0">Follow</Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
