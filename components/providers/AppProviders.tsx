import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PaperProvider } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AuthProvider from '@/components/providers/AuthProvider';
import { useTheme } from '@/hooks/useTheme';
import { darkPaperTheme, lightPaperTheme } from '@/theme/paperTheme';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
    },
  },
});

export default function AppProviders({ children }: { children: React.ReactNode }) {
  const { isDark } = useTheme();

  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider
        theme={isDark ? darkPaperTheme : lightPaperTheme}
        settings={{
          icon: (props) => (
            <MaterialCommunityIcons
              name={props.name as keyof typeof MaterialCommunityIcons.glyphMap}
              color={props.color}
              size={props.size}
            />
          ),
        }}
      >
        <AuthProvider>{children}</AuthProvider>
      </PaperProvider>
    </QueryClientProvider>
  );
}
