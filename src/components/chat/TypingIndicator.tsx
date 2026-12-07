import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { CHAT_COLORS } from '@/styles/chatTheme';

/** Animated three-dot typing bubble shown when the match is typing. */
export default function TypingIndicator() {
  const [dotValues] = useState(() => [
    new Animated.Value(0.35),
    new Animated.Value(0.35),
    new Animated.Value(0.35),
  ]);

  useEffect(() => {
    const animations = dotValues.map((val, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 160),
          Animated.timing(val, {
            toValue: 1,
            duration: 320,
            useNativeDriver: true,
          }),
          Animated.timing(val, {
            toValue: 0.35,
            duration: 320,
            useNativeDriver: true,
          }),
          Animated.delay((2 - index) * 160),
        ])
      )
    );

    animations.forEach((anim) => anim.start());
    return () => {
      animations.forEach((anim) => anim.stop());
    };
  }, [dotValues]);

  return (
    <View
      accessibilityLabel="Match is typing"
      style={styles.bubble}
    >
      {dotValues.map((opacity, idx) => (
        <Animated.View
          key={idx}
          style={[
            styles.dot,
            {
              opacity,
              transform: [
                {
                  scale: opacity.interpolate({
                    inputRange: [0.35, 1],
                    outputRange: [0.85, 1.15],
                  }),
                },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: CHAT_COLORS.surface,
    borderWidth: 1,
    borderColor: CHAT_COLORS.border,
    borderRadius: 18,
    borderBottomLeftRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: CHAT_COLORS.primary,
  },
});
