import { useState } from 'react';
import { posts } from '@/data/mockData';
import { Post } from '@/components/Post/Post';
import { Card } from '@/components/common/Card';
import { Bookmark as BookmarkIcon } from 'lucide-react';

export default function Bookmarks() {
  const bookmarkedPosts = posts.filter(p => p.isBookmarked);

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <Card>
        <div className="flex items-center gap-3">
          <BookmarkIcon className="w-5 h-5 text-primary" />
          <h1 className="text-xl font-bold text-foreground">Bookmarks</h1>
        </div>
      </Card>

      {bookmarkedPosts.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <BookmarkIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No bookmarks yet</h3>
            <p className="text-muted-foreground">
              Save posts to your bookmarks to read them later.
            </p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {bookmarkedPosts.map((post) => (
            <Post key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
