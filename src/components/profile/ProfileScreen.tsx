import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import ProfileDetailsCard from '@/components/profile/ProfileDetailsCard';

// Keeps the design's navigation visible without implying unfinished tabs work.
const navigationItems = [
  { label: 'Discover', icon: '⌖' },
  { label: 'Matches', icon: '♡' },
  { label: 'Messages', icon: '▤' },
  { label: 'Profile', icon: '♙' },
  { label: 'Settings', icon: '⚙' },
];

// Shows the page title; profile actions stay with the buttons below the card.
function ProfileHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.pageTitle}>My profile</Text>
    </View>
  );
}

// Keeps the design's demo completeness score visible without implying a calculation.
function CompletenessCard() {
  return (
    <View style={styles.completenessCard}>
      <View style={styles.progressCircle}>
        <Text style={styles.progressText}>85%</Text>
      </View>
      <View style={styles.completenessCopy}>
        <Text style={styles.completenessTitle}>Your profile is looking good!</Text>
        <Text style={styles.completenessCaption}>Add one more photo to stand out.</Text>
      </View>
      <Text accessibilityElementsHidden style={styles.chevron}>›</Text>
    </View>
  );
}

// Opens the profile editing and preview routes.
function ProfileActions() {
  return (
    <View style={styles.actions}>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/edit-profile')}
        style={[styles.actionButton, styles.primaryButton]}
      >
        <Text style={styles.primaryButtonText}>Edit profile</Text>
        <Text style={styles.primaryButtonIcon}>✎</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/preview-profile')}
        style={[styles.actionButton, styles.secondaryButton]}
      >
        <Text style={styles.secondaryButtonText}>Preview profile</Text>
        <Text style={styles.previewIcon}>◎</Text>
      </Pressable>
    </View>
  );
}

// Renders the visual tabs; destinations outside this feature remain inactive.
function BottomNavigation() {
  return (
    <View accessibilityRole="tablist" style={styles.bottomNavigation}>
      {navigationItems.map((item) => {
        const isSelected = item.label === 'Profile';

        return (
          <View
            key={item.label}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            style={styles.navigationItem}
          >
            <View style={[styles.navigationIconWrap, isSelected && styles.selectedIconWrap]}>
              <Text style={[styles.navigationIcon, isSelected && styles.selectedNavigationIcon]}>
                {item.icon}
              </Text>
            </View>
            <Text style={[styles.navigationLabel, isSelected && styles.selectedNavigationLabel]}>
              {item.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

// Arranges the profile sections in a scrollable, safe-area-aware mobile screen.
export default function ProfileScreen() {
  return (
    <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
      <View style={styles.screen}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <ProfileHeader />
          <ProfileDetailsCard />
          <CompletenessCard />
          <ProfileActions />
        </ScrollView>
        <BottomNavigation />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF9F3',
  },
  screen: {
    flex: 1,
    backgroundColor: '#FFF9F3',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  header: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pageTitle: {
    color: '#302C43',
    fontSize: 20,
    fontWeight: '700',
  },
  completenessCard: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    paddingHorizontal: 13,
    borderRadius: 17,
    backgroundColor: '#FFF0BA',
  },
  progressCircle: {
    width: 39,
    height: 39,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#6938F5',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  progressText: {
    color: '#302C43',
    fontSize: 9,
    fontWeight: '700',
  },
  completenessCopy: {
    flex: 1,
    marginLeft: 11,
  },
  completenessTitle: {
    color: '#302C43',
    fontSize: 12,
    fontWeight: '700',
  },
  completenessCaption: {
    marginTop: 2,
    color: '#817C91',
    fontSize: 10,
  },
  chevron: {
    color: '#302C43',
    fontSize: 25,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  actionButton: {
    minHeight: 48,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 14,
  },
  primaryButton: {
    backgroundColor: '#6938F5',
    elevation: 3,
    shadowColor: '#6938F5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  primaryButtonIcon: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#E9E4EF',
    backgroundColor: '#FFFFFF',
  },
  secondaryButtonText: {
    color: '#514C61',
    fontSize: 12,
    fontWeight: '600',
  },
  previewIcon: {
    color: '#514C61',
    fontSize: 16,
  },
  bottomNavigation: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#EEEAF1',
    backgroundColor: '#FFFFFF',
  },
  navigationItem: {
    minWidth: 54,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  navigationIconWrap: {
    minWidth: 28,
    minHeight: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  selectedIconWrap: {
    minWidth: 31,
    backgroundColor: '#F0E7FF',
  },
  navigationIcon: {
    color: '#AAA4B6',
    fontSize: 17,
  },
  selectedNavigationIcon: {
    color: '#6938F5',
  },
  navigationLabel: {
    marginTop: 2,
    color: '#AAA4B6',
    fontSize: 9,
  },
  selectedNavigationLabel: {
    color: '#6938F5',
    fontWeight: '700',
  },
});
