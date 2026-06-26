export interface PostAuthor {
  id: string;
  name: string;
  username: string;
  avatarUrl?: string | null;
  isVerified?: boolean;
  isBlueVerified?: boolean;
}

export interface PostWithMeta {
  id: string;
  content: string;
  author: PostAuthor;
  likes: number;
  reposts: number;
  replies: number;
  views: number;
  createdAt: string;
  mediaUrls?: string[];
  mediaType?: string | null;
  language?: string;
  isLiked?: boolean;
  isReposted?: boolean;
  isBookmarked?: boolean;
  isReply?: boolean;
  replyToId?: string | null;
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  email?: string;
  bio?: string | null;
  location?: string | null;
  website?: string | null;
  avatarUrl?: string | null;
  bannerUrl?: string | null;
  isVerified: boolean;
  isBlueVerified: boolean;
  garjanScore: number;
  garjanLevel?: {
    id: string;
    label: string;
    emoji: string;
    description: string;
  };
  language: string;
  createdAt: string;
  _count?: {
    posts: number;
    followers: number;
    following: number;
  };
  isFollowing?: boolean;
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'repost' | 'follow' | 'reply' | 'mention' | 'message';
  read: boolean;
  createdAt: string;
  sender: PostAuthor;
  postId?: string | null;
  post?: { content: string } | null;
}

export interface MessageItem {
  id: string;
  content: string;
  read: boolean;
  createdAt: string;
  senderId: string;
  receiverId: string;
  sender: PostAuthor;
}

export interface Conversation {
  id: string;
  user: PostAuthor;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}

export interface MessageThread {
  user: PostAuthor;
  messages: MessageItem[];
}

export interface TrendingTopic {
  id: string;
  category: string;
  hashtag: string;
  posts: number;
}

export type FeedTab = 'for-you' | 'following' | 'india-today';
export type LanguageCode =
  | 'all'
  | 'en'
  | 'hi'
  | 'ta'
  | 'te'
  | 'bn'
  | 'mr'
  | 'gu'
  | 'kn'
  | 'ml'
  | 'pa'
  | 'or';

export interface LanguageFilter {
  code: LanguageCode;
  label: string;
  emoji: string;
}

export interface Community {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  category: string;
  memberCount: number;
  onlineCount: number;
  language: string;
  isJoined?: boolean;
}

export type AdStatus = 'active' | 'scheduled' | 'expired';

export interface GarjanaAd {
  id: string;
  title: string;
  headline: string;
  description: string;
  imageUrl?: string | null;
  videoUrl?: string | null;
  mediaType?: 'image' | 'video' | null;
  linkUrl?: string | null;
  boostPostId?: string | null;
  targetLanguage?: string | null;
  targetCity?: string | null;
  targetCommunity?: string | null;
  startsAt: string;
  endsAt: string;
  createdAt: string;
  status: AdStatus;
  author?: PostAuthor;
  boostedPost?: PostWithMeta | null;
}

export interface Andolan {
  id: string;
  slug: string;
  title: string;
  description: string;
  hashtag: string;
  goalGarjans: number;
  garjanCount: number;
  progress: number;
  createdAt: string;
  creator?: PostAuthor;
}

export interface SheharTrending {
  city: string;
  hashtag: string;
  posts: number;
  category: string;
}

export interface AuthUser {
  id: string;
  name: string;
  username: string;
  email: string;
  image?: string | null;
}
