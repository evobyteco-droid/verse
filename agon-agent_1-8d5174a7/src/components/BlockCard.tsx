import React from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { MainBlock } from '../data/content';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

interface BlockCardProps {
  block: MainBlock;
  index: number;
  isExpanded: boolean;
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const BlockCard: React.FC<BlockCardProps> = ({
  block,
  index,
  isExpanded,
  onPress,
}) => {
  const { colors, isDark } = useTheme();
  const scale = useSharedValue(1);
  const elevation = useSharedValue(5);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 300 });
    elevation.value = withTiming(2, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    elevation.value = withTiming(5, { duration: 100 });
  };

  const cardStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { perspective: 1000 },
      { rotateX: `${interpolate(scale.value, [0.95, 1], [5, 0])}deg` },
      { rotateY: `${interpolate(scale.value, [0.95, 1], [index % 2 === 0 ? -3 : 3, 0])}deg` },
    ],
    shadowOpacity: elevation.value / 20,
    elevation: elevation.value,
  }));

  const iconScale = useAnimatedStyle(() => ({
    transform: [
      { scale: interpolate(scale.value, [0.95, 1], [0.9, 1]) },
    ],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        cardStyle,
        {
          backgroundColor: colors.surface,
          shadowColor: colors.shadowStrong,
          marginLeft: index % 2 === 0 ? 0 : 12,
        },
      ]}
    >
      {/* Gradient overlay */}
      <View
        style={[
          styles.gradientOverlay,
          {
            backgroundColor: block.gradient[0],
            opacity: isDark ? 0.15 : 0.12,
          },
        ]}
      />

      {/* Icon container with 3D effect */}
      <Animated.View
        style={[
          styles.iconContainer,
          iconScale,
          {
            backgroundColor: isDark ? `${block.gradient[0]}30` : `${block.gradient[0]}20`,
            shadowColor: block.gradient[0],
          },
        ]}
      >
        <Ionicons
          name={block.icon as any}
          size={32}
          color={isDark ? block.gradient[0] : block.gradient[1]}
        />
      </Animated.View>

      {/* Title */}
      <Text
        style={[
          styles.title,
          { color: colors.textPrimary },
        ]}
        numberOfLines={2}
      >
        {block.title}
      </Text>

      {/* Subtitle count */}
      <Text
        style={[
          styles.subtitle,
          { color: colors.textTertiary },
        ]}
      >
        {block.subBlocks.length} items
      </Text>

      {/* Expand indicator */}
      <Animated.View
        style={[
          styles.expandIndicator,
          {
            transform: [{
              rotate: isExpanded ? '180deg' : '0deg',
            }],
          },
        ]}
      >
        <Ionicons
          name="chevron-down"
          size={20}
          color={colors.textTertiary}
        />
      </Animated.View>

      {/* Decorative corner */}
      <View
        style={[
          styles.corner,
          {
            backgroundColor: block.gradient[0],
            opacity: 0.3,
          },
        ]}
      />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    height: 160,
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 5,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
  expandIndicator: {
    position: 'absolute',
    right: 12,
    bottom: 12,
  },
  corner: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 60,
    height: 60,
    borderRadius: 30,
  },
});
