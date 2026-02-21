import React from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
  FadeIn,
  FadeInDown,
} from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { SubBlock } from '../data/content';

const { width } = Dimensions.get('window');

interface SubBlockListProps {
  subBlocks: SubBlock[];
  parentColor: string;
  parentGradient: string[];
  onSubBlockPress: (subBlock: SubBlock) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const SubBlockList: React.FC<SubBlockListProps> = ({
  subBlocks,
  parentColor,
  parentGradient,
  onSubBlockPress,
}) => {
  const { colors, isDark } = useTheme();

  return (
    <Animated.View
      entering={FadeInDown.duration(400).springify()}
      style={styles.container}
    >
      {subBlocks.map((subBlock, index) => (
        <SubBlockItem
          key={subBlock.id}
          subBlock={subBlock}
          index={index}
          parentGradient={parentGradient}
          onPress={() => onSubBlockPress(subBlock)}
          isDark={isDark}
          colors={colors}
        />
      ))}
    </Animated.View>
  );
};

interface SubBlockItemProps {
  subBlock: SubBlock;
  index: number;
  parentGradient: string[];
  onPress: () => void;
  isDark: boolean;
  colors: any;
}

const SubBlockItem: React.FC<SubBlockItemProps> = ({
  subBlock,
  index,
  parentGradient,
  onPress,
  isDark,
  colors,
}) => {
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);

  const handlePressIn = () => {
    scale.value = withTiming(0.98, { duration: 100 });
    translateX.value = withTiming(4, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 150 });
    translateX.value = withTiming(0, { duration: 150 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateX: translateX.value },
    ],
  }));

  return (
    <AnimatedPressable
      entering={FadeInDown.delay(index * 50).duration(300)}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.itemContainer,
        animatedStyle,
        {
          backgroundColor: colors.surface,
          shadowColor: colors.shadow,
        },
      ]}
    >
      {/* Left accent bar */}
      <View
        style={[
          styles.accentBar,
          { backgroundColor: parentGradient[0] },
        ]}
      />

      {/* Icon */}
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: isDark ? `${parentGradient[0]}25` : `${parentGradient[0]}15` },
        ]}
      >
        <Ionicons
          name={subBlock.icon as any}
          size={22}
          color={parentGradient[0]}
        />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            { color: colors.textPrimary },
          ]}
          numberOfLines={1}
        >
          {subBlock.title}
        </Text>
        <Text
          style={[
            styles.description,
            { color: colors.textTertiary },
          ]}
          numberOfLines={1}
        >
          {subBlock.description}
        </Text>
      </View>

      {/* Arrow */}
      <Ionicons
        name="chevron-forward"
        size={20}
        color={colors.textTertiary}
      />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  accentBar: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  description: {
    fontSize: 12,
  },
});
