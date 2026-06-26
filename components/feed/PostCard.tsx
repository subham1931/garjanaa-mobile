import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import GarjanaAvatar from '@/components/ui/GarjanaAvatar';
import { formatCount } from '@/lib/utils';
import { colors } from '@/theme/colors';
import clsx from 'clsx';
import type { PostWithMeta } from '@/types';

interface PostCardProps {
  post: PostWithMeta;
  onPress?: () => void;
}

function ActionButton({
  icon,
  count,
  active,
  activeColor,
  onPress,
}: {
  icon: keyof typeof MaterialIcons.glyphMap;
  count?: number;
  active?: boolean;
  activeColor?: string;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-1 px-1 py-1">
      <MaterialIcons
        name={icon}
        size={18}
        color={active ? (activeColor ?? colors.saffron) : colors.muted}
      />
      {count !== undefined && count > 0 && (
        <Text className={clsx('text-xs font-inter', active ? 'text-saffron' : 'text-muted')}>
          {formatCount(count)}
        </Text>
      )}
    </Pressable>
  );
}

export default function PostCard({ post, onPress }: PostCardProps) {
  const [liked, setLiked] = useState(post.isLiked ?? false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [reposted, setReposted] = useState(post.isReposted ?? false);
  const [repostCount, setRepostCount] = useState(post.reposts);
  const [bookmarked, setBookmarked] = useState(post.isBookmarked ?? false);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  const handleRepost = () => {
    setReposted(!reposted);
    setRepostCount((c) => (reposted ? c - 1 : c + 1));
  };

  const handleBookmark = () => setBookmarked(!bookmarked);

  return (
    <Pressable
      onPress={onPress}
      className="flex-row gap-3 p-4 border-b border-gray-200 dark:border-dark-border active:bg-saffron/5"
    >
      <GarjanaAvatar src={post.author.avatarUrl} name={post.author.name} />
      <View className="flex-1 min-w-0">
        <View className="flex-row items-center flex-wrap gap-1 mb-1">
          <Text className="font-poppins-semibold text-sm dark:text-white" numberOfLines={1}>
            {post.author.name}
          </Text>
          {post.author.isVerified && (
            <MaterialIcons name="verified" size={14} color={colors.saffron} />
          )}
          <Text className="font-inter text-muted text-sm">@{post.author.username}</Text>
          <Text className="font-inter text-muted text-sm">· {post.createdAt}</Text>
        </View>

        <Text className="font-inter text-[15px] leading-5 dark:text-gray-100 mb-3">
          {post.content}
        </Text>

        <View className="flex-row items-center justify-between max-w-xs">
          <ActionButton icon="chat-bubble-outline" count={post.replies} />
          <ActionButton
            icon="repeat"
            count={repostCount}
            active={reposted}
            activeColor={colors.green}
            onPress={handleRepost}
          />
          <ActionButton
            icon={liked ? 'favorite' : 'favorite-border'}
            count={likeCount}
            active={liked}
            onPress={handleLike}
          />
          <ActionButton
            icon={bookmarked ? 'bookmark' : 'bookmark-border'}
            active={bookmarked}
            onPress={handleBookmark}
          />
          <View className="flex-row items-center gap-1">
            <MaterialIcons name="bar-chart" size={16} color={colors.muted} />
            <Text className="text-xs text-muted">{formatCount(post.views)}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
