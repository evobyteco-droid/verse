import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  FlatList,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  FadeIn,
  FadeInUp,
} from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { ContentItem } from '../data/content';

const { width } = Dimensions.get('window');
const GRID_COLUMNS = 2;
const ITEM_WIDTH = (width - 48) / GRID_COLUMNS;

interface ContentGridProps {
  items: ContentItem[];
  accentColor: string;
  onItemPress: (item: ContentItem) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const ContentGrid: React.FC<ContentGridProps> = ({
  items,
  accentColor,
  onItemPress,
}) => {
  const { colors } = useTheme();

  const renderItem = ({ item, index }: { item: ContentItem; index: number }) => (
    <ContentCard
      item={item}
      index={index}
      accentColor={accentColor}
      colors={colors}
      onPress={() => onItemPress(item)}
    />
  );

  return (
    <Animated.View entering={FadeIn.duration(400)} style={styles.container}>
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={GRID_COLUMNS}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </Animated.View>
  );
};

interface ContentCardProps {
  item: ContentItem;
  index: number;
  accentColor: string;
  colors: any;
  onPress: () => void;
}

const ContentCard: React.FC<ContentCardProps> = ({
  item,
  index,
  accentColor,
  colors,
  onPress,
}) => {
  const scale = useSharedValue(1);
  const elevation = useSharedValue(5);

  const handlePressIn = () => {
    scale.value = withTiming(0.95, { duration: 100 });
    elevation.value = withTiming(2, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    elevation.value = withTiming(5, { duration: 100 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    shadowOpacity: elevation.value / 20,
    elevation: elevation.value,
  }));

  return (
    <AnimatedPressable
      entering={FadeInUp.delay(index * 50).duration(300)}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        animatedStyle,
        {
          backgroundColor: colors.surface,
          shadowColor: colors.shadowStrong,
        },
      ]}
    >
      {/* Badge row */}
      <View style={styles.badgeRow}>
        {item.isNew && (
          <View style={[styles.badge, { backgroundColor: accentColor }]}>
            <Text style={styles.badgeText}>NEW</Text>
          </View>
        )}
        {item.isPremium && (
          <View style={[styles.badge, { backgroundColor: '#FFD700' }]}>
            <Ionicons name="star" size={10} color="#333" />
          </View>
        )}
      </View>

      {/* Icon */}
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: `${accentColor}15` },
        ]}
      >
        <Ionicons name={item.icon as any} size={28} color={accentColor} />
      </View>

      {/* Title */}
      <Text
        style={[styles.title, { color: colors.textPrimary }]}
        numberOfLines={1}
      >
        {item.title}
      </Text>

      {/* Subtitle */}
      <Text
        style={[styles.subtitle, { color: colors.textTertiary }]}
        numberOfLines={1}
      >
        {item.subtitle}
      </Text>

      {/* Accent line */}
      <View
        style={[
          styles.accentLine,
          { backgroundColor: accentColor },
        ]}
      />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    width: ITEM_WIDTH - 8,
    height: 140,
    margin: 4,
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 5,
  },
  badgeRow: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    gap: 4,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#fff',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 11,
    textAlign: 'center',
  },
  accentLine: {
    position: 'absolute',
    bottom: 0,
    left: '25%',
    right: '25%',
    height: 3,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
});
