import { currentUser, posts } from '@/data/mockData';
import { ProfileCard } from '@/components/Profile/ProfileCard';
import { Post } from '@/components/Post/Post';
import { Card } from '@/components/common/Card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Grid3X3, Bookmark, Heart, Sparkles } from 'lucide-react';

export default function Profile() {
  const userPosts = posts.filter(p => p.author.id === currentUser.id || Math.random() > 0.5);

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <ProfileCard user={currentUser} isCurrentUser />
      
      <Card className="p-0 overflow-hidden">
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full rounded-none border-b border-border/50 bg-transparent h-14 p-0">
            <TabsTrigger 
              value="posts" 
              className="flex-1 h-full gap-2 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary font-semibold transition-all"
            >
              <Grid3X3 className="w-4 h-4" />
              Posts
            </TabsTrigger>
            <TabsTrigger 
              value="likes" 
              className="flex-1 h-full gap-2 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary font-semibold transition-all"
            >
              <Heart className="w-4 h-4" />
              Likes
            </TabsTrigger>
            <TabsTrigger 
              value="saved" 
              className="flex-1 h-full gap-2 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary font-semibold transition-all"
            >
              <Bookmark className="w-4 h-4" />
              Saved
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="posts" className="p-5 space-y-5 mt-0">
            {userPosts.slice(0, 3).map((post, index) => (
              <Post key={post.id} post={post} index={index} />
            ))}
          </TabsContent>
          
          <TabsContent value="likes" className="p-5 space-y-5 mt-0">
            {posts.filter(p => p.isLiked).length === 0 ? (
              <div className="text-center py-12">
                <Heart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No liked posts yet</h3>
                <p className="text-muted-foreground text-sm">Posts you like will appear here</p>
              </div>
            ) : (
              posts.filter(p => p.isLiked).map((post, index) => (
                <Post key={post.id} post={post} index={index} />
              ))
            )}
          </TabsContent>
          
          <TabsContent value="saved" className="p-5 mt-0">
            <div className="text-center py-12">
              <Bookmark className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No saved posts yet</h3>
              <p className="text-muted-foreground text-sm">Save posts to view them later</p>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
