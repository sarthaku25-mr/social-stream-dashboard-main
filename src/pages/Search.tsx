import { useState } from 'react';
import { users, posts } from '@/data/mockData';
import { Card } from '@/components/common/Card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/common/Avatar';
import { Post } from '@/components/Post/Post';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search as SearchIcon, Users, FileText, TrendingUp } from 'lucide-react';

export default function Search() {
  const [query, setQuery] = useState('');
  
  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(query.toLowerCase()) ||
    u.username.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPosts = posts.filter(p =>
    p.content.toLowerCase().includes(query.toLowerCase())
  );

  const trendingTopics = ['#ReactJS', '#WebDev', '#TypeScript', '#JavaScript', '#TailwindCSS', '#NextJS', '#OpenSource', '#Coding'];

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Search Input */}
      <Card>
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search users, posts, or topics..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>
      </Card>

      {query ? (
        <Card className="p-0 overflow-hidden">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="w-full rounded-none border-b border-border bg-transparent h-12">
              <TabsTrigger value="all" className="flex-1 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                All
              </TabsTrigger>
              <TabsTrigger value="people" className="flex-1 gap-2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                <Users className="w-4 h-4" />
                People
              </TabsTrigger>
              <TabsTrigger value="posts" className="flex-1 gap-2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                <FileText className="w-4 h-4" />
                Posts
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="p-4 space-y-4 mt-0">
              {filteredUsers.length > 0 && (
                <div>
                  <h3 className="font-semibold text-foreground mb-3">People</h3>
                  <div className="space-y-2">
                    {filteredUsers.slice(0, 3).map((user) => (
                      <div key={user.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors">
                        <Avatar src={user.avatar} alt={user.name} size="md" isOnline={user.isOnline} />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate">{user.name}</p>
                          <p className="text-sm text-muted-foreground truncate">@{user.username}</p>
                        </div>
                        <Button variant="outline" size="sm">Follow</Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {filteredPosts.length > 0 && (
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Posts</h3>
                  <div className="space-y-4">
                    {filteredPosts.slice(0, 3).map((post) => (
                      <Post key={post.id} post={post} />
                    ))}
                  </div>
                </div>
              )}

              {filteredUsers.length === 0 && filteredPosts.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No results found for "{query}"
                </div>
              )}
            </TabsContent>

            <TabsContent value="people" className="p-4 mt-0">
              {filteredUsers.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No people found
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredUsers.map((user) => (
                    <div key={user.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors">
                      <Avatar src={user.avatar} alt={user.name} size="md" isOnline={user.isOnline} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">{user.name}</p>
                        <p className="text-sm text-muted-foreground truncate">@{user.username}</p>
                      </div>
                      <Button variant="outline" size="sm">Follow</Button>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="posts" className="p-4 space-y-4 mt-0">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No posts found
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <Post key={post.id} post={post} />
                ))
              )}
            </TabsContent>
          </Tabs>
        </Card>
      ) : (
        <>
          {/* Trending Topics */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="font-semibold text-foreground">Trending Topics</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {trendingTopics.map((topic) => (
                <Button
                  key={topic}
                  variant="secondary"
                  size="sm"
                  onClick={() => setQuery(topic.replace('#', ''))}
                  className="rounded-full"
                >
                  {topic}
                </Button>
              ))}
            </div>
          </Card>

          {/* Suggested Users */}
          <Card>
            <h2 className="font-semibold text-foreground mb-4">Suggested for You</h2>
            <div className="space-y-3">
              {users.slice(1, 5).map((user) => (
                <div key={user.id} className="flex items-center gap-3">
                  <Avatar src={user.avatar} alt={user.name} size="md" isOnline={user.isOnline} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{user.name}</p>
                    <p className="text-sm text-muted-foreground truncate">{user.bio}</p>
                  </div>
                  <Button variant="outline" size="sm">Follow</Button>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
