// Mock data for the social media dashboard

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  posts: number;
  isOnline?: boolean;
  isVerified?: boolean;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  time: string;
  isLiked?: boolean;
  isBookmarked?: boolean;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  user: User;
  message: string;
  time: string;
  read: boolean;
  postId?: string;
}

export interface Message {
  id: string;
  user: User;
  lastMessage: string;
  time: string;
  unread: number;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  time: string;
  likes: number;
}

export const currentUser: User = {
  id: '1',
  name: 'Alex Johnson',
  username: 'alexj',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  bio: 'Full-stack developer | React enthusiast | Building cool stuff 🚀',
  followers: 1234,
  following: 567,
  posts: 89,
  isOnline: true,
  isVerified: true,
};

export const users: User[] = [
  currentUser,
  {
    id: '2',
    name: 'Sarah Chen',
    username: 'sarahc',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    bio: 'UX Designer | Coffee lover ☕',
    followers: 2456,
    following: 189,
    posts: 156,
    isOnline: true,
    isVerified: true,
  },
  {
    id: '3',
    name: 'Mike Wilson',
    username: 'mikew',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Product Manager | Tech blogger',
    followers: 892,
    following: 234,
    posts: 45,
    isOnline: false,
  },
  {
    id: '4',
    name: 'Emma Davis',
    username: 'emmad',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'Frontend Developer | Cat mom 🐱',
    followers: 3421,
    following: 456,
    posts: 234,
    isOnline: true,
    isVerified: true,
  },
  {
    id: '5',
    name: 'James Lee',
    username: 'jamesl',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    bio: 'Startup founder | Investor',
    followers: 5678,
    following: 123,
    posts: 78,
    isOnline: false,
    isVerified: true,
  },
];

export const posts: Post[] = [
  {
    id: '1',
    author: users[1],
    content: 'Just shipped a new feature! 🎉 The team worked incredibly hard on this one. So proud of everyone involved. #teamwork #webdev',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
    likes: 234,
    comments: 45,
    shares: 12,
    time: '2 hours ago',
    isLiked: false,
  },
  {
    id: '2',
    author: users[3],
    content: 'Amazing sunset from my balcony today. Sometimes you need to stop and appreciate the little things in life. 🌅',
    image: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=600&h=400&fit=crop',
    likes: 567,
    comments: 89,
    shares: 34,
    time: '4 hours ago',
    isLiked: true,
  },
  {
    id: '3',
    author: users[2],
    content: 'Just read an incredible article about the future of AI in product development. The possibilities are endless! What do you all think about AI-assisted design?',
    likes: 123,
    comments: 67,
    shares: 8,
    time: '6 hours ago',
    isLiked: false,
  },
  {
    id: '4',
    author: users[4],
    content: 'Excited to announce our Series A funding! 🚀 Thank you to everyone who believed in us from day one. This is just the beginning!',
    likes: 890,
    comments: 156,
    shares: 78,
    time: '8 hours ago',
    isLiked: false,
  },
  {
    id: '5',
    author: users[1],
    content: 'Coffee + code = happiness ☕💻 Working on some exciting new components today!',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=400&fit=crop',
    likes: 345,
    comments: 23,
    shares: 5,
    time: '12 hours ago',
    isLiked: false,
  },
];

export const notifications: Notification[] = [
  {
    id: '1',
    type: 'like',
    user: users[1],
    message: 'liked your post',
    time: '5 min ago',
    read: false,
    postId: '1',
  },
  {
    id: '2',
    type: 'follow',
    user: users[4],
    message: 'started following you',
    time: '1 hour ago',
    read: false,
  },
  {
    id: '3',
    type: 'comment',
    user: users[2],
    message: 'commented on your post: "Great work!"',
    time: '2 hours ago',
    read: true,
    postId: '2',
  },
  {
    id: '4',
    type: 'mention',
    user: users[3],
    message: 'mentioned you in a post',
    time: '3 hours ago',
    read: true,
    postId: '3',
  },
  {
    id: '5',
    type: 'like',
    user: users[1],
    message: 'liked your comment',
    time: '5 hours ago',
    read: true,
  },
];

export const messages: Message[] = [
  {
    id: '1',
    user: users[1],
    lastMessage: 'Hey! Did you see the new design updates?',
    time: '2 min ago',
    unread: 3,
  },
  {
    id: '2',
    user: users[3],
    lastMessage: 'Thanks for the feedback! 🙏',
    time: '1 hour ago',
    unread: 0,
  },
  {
    id: '3',
    user: users[4],
    lastMessage: "Let's catch up soon!",
    time: '3 hours ago',
    unread: 1,
  },
  {
    id: '4',
    user: users[2],
    lastMessage: 'The meeting is scheduled for tomorrow.',
    time: 'Yesterday',
    unread: 0,
  },
];

export const suggestedUsers: User[] = [users[2], users[4]];
