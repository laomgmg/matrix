import { Ionicons } from '@expo/vector-icons';
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MOCK_USERS } from '@/data/mockUsers';
import { CHAT_COLORS } from '@/styles/chatTheme';
import type { UserProfile } from '@/types/user';

interface NewMessageModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectUser: (user: UserProfile) => void;
}

/** Modal allowing the user to start a conversation with a matched campus student. */
export default function NewMessageModal({
  visible,
  onClose,
  onSelectUser,
}: NewMessageModalProps) {
  return (
    <Modal
      animationType="slide"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>New message</Text>
              <Text style={styles.subtitle}>
                Start a conversation with a match
              </Text>
            </View>
            <Pressable
              accessibilityLabel="Close new message modal"
              onPress={onClose}
              style={styles.closeButton}
            >
              <Ionicons name="close" size={20} color={CHAT_COLORS.textPrimary} />
            </Pressable>
          </View>

          <FlatList
            data={MOCK_USERS}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => onSelectUser(item)}
                style={({ pressed }) => [
                  styles.userRow,
                  pressed && styles.userRowPressed,
                ]}
              >
                <Image source={{ uri: item.avatarUrl }} style={styles.avatar} />
                <View style={styles.userInfo}>
                  <View style={styles.userNameRow}>
                    <Text style={styles.userName}>
                      {item.name}, {item.age}
                    </Text>
                    <Ionicons
                      name="checkmark-circle"
                      size={14}
                      color={CHAT_COLORS.primary}
                    />
                  </View>
                  <Text numberOfLines={1} style={styles.userBio}>
                    {item.bio}
                  </Text>
                </View>
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={20}
                  color={CHAT_COLORS.primary}
                />
              </Pressable>
            )}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(48, 40, 61, 0.38)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: CHAT_COLORS.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '78%',
    paddingTop: 18,
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: CHAT_COLORS.textPrimary,
  },
  subtitle: {
    fontSize: 12,
    color: CHAT_COLORS.textSecondary,
    marginTop: 2,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: CHAT_COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    gap: 8,
    paddingBottom: 12,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CHAT_COLORS.surface,
    borderRadius: 16,
    padding: 12,
    gap: 12,
  },
  userRowPressed: {
    backgroundColor: CHAT_COLORS.primarySoft,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: CHAT_COLORS.surfaceMuted,
  },
  userInfo: {
    flex: 1,
    gap: 2,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  userName: {
    fontSize: 14,
    fontWeight: '700',
    color: CHAT_COLORS.textPrimary,
  },
  userBio: {
    fontSize: 12,
    color: CHAT_COLORS.textSecondary,
  },
});
