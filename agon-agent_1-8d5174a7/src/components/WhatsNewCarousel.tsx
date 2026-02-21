import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  Image,
  Pressable,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
  FadeIn,
  SharedValue,
} from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { UpdateItem, updates } from '../data/content';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 64;
const CARD_HEIGHT = 200;

interface WhatsNewCarouselProps {
  onItemPress?: (item: UpdateItem) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const WhatsNewCarousel: React.FC<WhatsNewCarouselProps> = ({
  onItemPress,
}) => {
  const { colors } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useSharedValue(0);

  // Auto-scroll
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % updates.length;
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
      setActiveIndex(nextIndex);
    }, 4000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    scrollX.value = offsetX;
    const index = Math.round(offsetX / (CARD_WIDTH + 16));
    setActiveIndex(index);
  };

  const renderItem = ({ item, index }: { item: UpdateItem; index: number }) => {
    return (
      <UpdateCard
        item={item}
        index={index}
        scrollX={scrollX}
        colors={colors}
        onPress={() => onItemPress?.(item)}
      />
    );
  };

  return (
    <Animated.View entering={FadeIn.duration(600)} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View
            style={[
              styles.newBadge,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text style={[styles.newBadgeText, { color: colors.textInverse }]}>
              NEW
            </Text>
          </View>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
            What's New
          </Text>
        </View>
        <Pressable style={styles.seeAll}>
          <Text style={[styles.seeAllText, { color: colors.primaryDark }]}>
            See All
          </Text>
          <Ionicons name="arrow-forward" size={16} color={colors.primaryDark} />
        </Pressable>
      </View>

      {/* Carousel */}
      <FlatList
        ref={flatListRef}
        data={updates}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + 16}
        snapToAlignment="start"
        decelerationRate="fast"
        contentContainerStyle={styles.listContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />

      {/* Pagination dots */}
      <View style={styles.pagination}>
        {updates.map((_, index) => (
          <PaginationDot
            key={index}
            index={index}
            activeIndex={activeIndex}
            colors={colors}
          />
        ))}
      </View>
    </Animated.View>
  );
};

interface UpdateCardProps {
  item: UpdateItem;
  index: number;
  scrollX: Animated.SharedValue<number>;
  colors: any;
  onPress: () => void;
}

const UpdateCard: React.FC<UpdateCardProps> = ({
  item,
  index,
  scrollX,
  colors,
  onPress,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * (CARD_WIDTH + 16),
      index * (CARD_WIDTH + 16),
      (index + 1) * (CARD_WIDTH + 16),
    ];

    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.9, 1, 0.9],
      Extrapolation.CLAMP
    );

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.6, 1, 0.6],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const handlePressIn = () => {
    scale.value = withTiming(0.95, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        animatedStyle,
        pressStyle,
        {
          backgroundColor: colors.surface,
          shadowColor: colors.shadowStrong,
        },
      ]}
    >
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.imageUrl }} style={styles.image} />
        <View
          style={[
            styles.imageOverlay,
            { backgroundColor: 'rgba(0,0,0,0.3)' },
          ]}
        />
      </View>

      {/* Content */}
      <View style={styles.cardContent}>
        <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
          {item.title}
        </Text>
        <Text
          style={[styles.cardDescription, { color: colors.textSecondary }]
          }
          numberOfLines={2}
        >
          {item.description}
        </Text>
        <View style={styles.cardFooter}>
          <Ionicons name="calendar-outline" size={14} color={colors.textTertiary} />
          <Text style={[styles.dateText, { color: colors.textTertiary }]}>
            {item.date}
          </Text>
        </View>
      </View>
    </AnimatedPressable>
  );
};

interface PaginationDotProps {
  index: number;
  activeIndex: number;
  colors: any;
}

const PaginationDot: React.FC<PaginationDotProps> = ({
  index,
  activeIndex,
  colors,
}) => {
  const isActive = index === activeIndex;

  const animatedStyle = useAnimatedStyle(() => ({
    width: withTiming(isActive ? 24 : 8, { duration: 300 }),
    backgroundColor: isActive ? colors.primaryDark : colors.border,
  }));

  return <Animated.View style={[styles.dot, animatedStyle]} />;
};

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 10,
  },
  newBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 4,
  },
  listContent: {
    paddingHorizontal: 20,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    marginRight: 16,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 5,
  },
  imageContainer: {
    width: '100%',
    height: 100,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
    marginLeft: 4,
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});
