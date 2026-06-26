import { View, Text, Pressable } from 'react-native';
import clsx from 'clsx';
import type { FeedTab } from '@/types';

const TABS: { id: FeedTab; label: string }[] = [
  { id: 'for-you', label: 'For You' },
  { id: 'following', label: 'Following' },
  { id: 'india-today', label: 'India Today' },
];

interface FeedTabsProps {
  active: FeedTab;
  onChange: (tab: FeedTab) => void;
}

export default function FeedTabs({ active, onChange }: FeedTabsProps) {
  return (
    <View className="flex-row border-b border-gray-200 dark:border-dark-border bg-white/95 dark:bg-dark-surface/95">
      {TABS.map((tab) => {
        const isActive = active === tab.id;
        return (
          <Pressable
            key={tab.id}
            onPress={() => onChange(tab.id)}
            className="flex-1 py-4 items-center"
          >
            <Text
              className={clsx(
                'font-poppins-semibold text-sm',
                isActive ? 'text-saffron' : 'text-muted'
              )}
            >
              {tab.label}
            </Text>
            {isActive && (
              <View className="absolute bottom-0 h-0.5 w-12 bg-saffron rounded-full" />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}
