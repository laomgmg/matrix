import { Text } from 'react-native';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import { colors, fonts } from '@/theme';

/** Placeholder until Step 6 builds the Connections & Matches screen. */
export default function MatchesScreen() {
  return (
    <Screen edges={['top', 'left', 'right']}>
      <PageTitle title="Connections" subtitle="Your people are finding you." />
      <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.textSecondary }}>
        Matches will appear here once you start connecting in Discover.
      </Text>
    </Screen>
  );
}
