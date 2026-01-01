import { useState } from 'react';
import { messages as initialMessages } from '@/data/mockData';
import { MessageItem } from '@/components/Message/MessageItem';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, PenSquare } from 'lucide-react';

export default function Messages() {
  const [messages] = useState(initialMessages);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMessages = messages.filter(m =>
    m.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalUnread = messages.reduce((acc, m) => acc + m.unread, 0);

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-foreground">Messages</h1>
            {totalUnread > 0 && (
              <p className="text-sm text-muted-foreground">{totalUnread} unread messages</p>
            )}
          </div>
          <Button size="icon">
            <PenSquare className="w-4 h-4" />
          </Button>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="space-y-1 -mx-4">
          {filteredMessages.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              {searchQuery ? 'No messages found' : 'No messages yet'}
            </div>
          ) : (
            filteredMessages.map((message) => (
              <MessageItem key={message.id} message={message} />
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
