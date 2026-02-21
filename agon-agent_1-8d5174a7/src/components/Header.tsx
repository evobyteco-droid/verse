import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { ThemeToggle } from './ThemeToggle';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface HeaderProps {
  onNotificationPress?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNotificationPress }) => {
  const { colors } = useTheme();
  const bellScale = useSharedValue(1);

  const handleBellPressIn = () => {
    bellScale.value = withTiming(0.9, { duration: 100 });
  };

  const handleBellPressOut = () => {
    bellScale.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  const bellStyle = useAnimatedStyle(() => ({
    transform: [{ scale: bellScale.value }],
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Left side - Logo */}
      <View style={styles.left}>
        <View
          style={[
            styles.logoBadge,
            { backgroundColor: colors.primary },
          ]}
        >
          <Ionicons name="school" size={20} color={colors.textInverse} />
        </View>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          Clat<Text style={{ color: colors.primaryDark }}>Verse</Text>
        </Text>
      </View>

      {/* Right side - Actions */}
      <View style={styles.right}>
        <AnimatedPressable
          onPressIn={handleBellPressIn}
          onPressOut={handleBellPressOut}
          onPress={onNotificationPress}
          style={[
            styles.iconButton,
            bellStyle,
            {
              backgroundColor: colors.surface,
              shadowColor: colors.shadow,
            },
          ]}
        >
          <Ionicons name="notifications-outline" size={22} color={colors.textSecondary} />
          {/* Notification badge */}
          <View
            style={[
              styles.notificationBadge,
              { backgroundColor: colors.error },
            ]}
          />
        </AnimatedPressable>

        <ThemeToggle size={44} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  notificationBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
