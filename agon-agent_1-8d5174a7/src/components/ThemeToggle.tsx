import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ThemeToggleProps {
  size?: number;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ size = 48 }) => {
  const { isDark, toggleTheme, colors } = useTheme();
  const progress = useSharedValue(isDark ? 1 : 0);
  const scale = useSharedValue(1);
  const rotate = useSharedValue(0);

  const handlePress = () => {
    // Rotate animation
    rotate.value = withSpring(rotate.value + 180, { damping: 12, stiffness: 100 });
    
    // Scale animation
    scale.value = withSequence(
      withTiming(0.85, { duration: 100 }),
      withSpring(1, { damping: 12, stiffness: 200 })
    );

    // Color transition
    progress.value = withTiming(isDark ? 0 : 1, { duration: 400 });
    
    // Toggle theme
    toggleTheme();
  };

  const containerStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [colors.surface, colors.surfaceVariant]
    ),
    transform: [
      { scale: scale.value },
    ],
    shadowColor: isDark ? colors.shadowStrong : colors.shadow,
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${rotate.value}deg` },
    ],
    opacity: isDark ? 0.8 : 1,
  }));

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[
        styles.container,
        containerStyle,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.2,
          shadowRadius: 8,
          elevation: 4,
        },
      ]}
    >
      <Animated.View style={iconStyle}>
        <Ionicons
          name={isDark ? 'moon' : 'sunny'}
          size={size * 0.5}
          color={isDark ? colors.primary : colors.secondary}
        />
      </Animated.View>
    </AnimatedPressable>
  );
};

import { withSequence } from 'react-native-reanimated';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
