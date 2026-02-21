import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  FadeIn,
  FadeInRight,
} from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { ContentGrid } from '../components/ContentGrid';
import { generateContentItems, ContentItem, MainBlock, SubBlock } from '../data/content';

const { width } = Dimensions.get('window');

interface ContentListScreenProps {
  navigation: any;
  route: any;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const ContentListScreen: React.FC<ContentListScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const { mainBlock, subBlock, title, accentColor } = route.params;
  
  const contentItems = generateContentItems(mainBlock.id, subBlock.id);

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleItemPress = (item: ContentItem) => {
    navigation.navigate('ContentDetail', {
      item,
      accentColor,
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Custom Header */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <AnimatedPressable
          entering={FadeIn.duration(300)}
          onPress={handleBackPress}
          style={[
            styles.backButton,
            {
              backgroundColor: colors.surface,
              shadowColor: colors.shadow,
            },
          ]}
        >
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </AnimatedPressable>

        <Animated.View
          entering={FadeInRight.delay(100).duration(400)}
          style={styles.headerContent}
        >
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
            {title}
          </Text>
          <Text style={[styles.headerSubtitle, { color: colors.textTertiary }]}>
            {mainBlock.title}
          </Text>
        </Animated.View>

        <View style={styles.placeholder} />
      </View>

      {/* Stats Bar */}
      <Animated.View
        entering={FadeIn.delay(200).duration(400)}
        style={[styles.statsBar, { backgroundColor: colors.surface }]}
      >
        <StatItem
          icon="document-text"
          value={contentItems.length.toString()}
          label="Items"
          accentColor={accentColor}
          colors={colors}
        />
        <StatDivider colors={colors} />
        <StatItem
          icon="time"
          value="Updated"
          label="Today"
          accentColor={accentColor}
          colors={colors}
        />
        <StatDivider colors={colors} />
        <StatItem
          icon="download"
          value="Offline"
          label="Available"
          accentColor={accentColor}
          colors={colors}
        />
      </Animated.View>

      {/* Content Grid */}
      <View style={styles.content}>
        <ContentGrid
          items={contentItems}
          accentColor={accentColor}
          onItemPress={handleItemPress}
        />
      </View>
    </View>
  );
};

interface StatItemProps {
  icon: string;
  value: string;
  label: string;
  accentColor: string;
  colors: any;
}

const StatItem: React.FC<StatItemProps> = ({
  icon,
  value,
  label,
  accentColor,
  colors,
}) => {
  return (
    <View style={styles.statItem}>
      <View
        style={[
          styles.statIcon,
          { backgroundColor: `${accentColor}15` },
        ]}
      >
        <Ionicons name={icon as any} size={18} color={accentColor} />
      </View>
      <View>
        <Text style={[styles.statValue, { color: colors.textPrimary }]}>
          {value}
        </Text>
        <Text style={[styles.statLabel, { color: colors.textTertiary }]}>
          {label}
        </Text>
      </View>
    </View>
  );
};

const StatDivider: React.FC<{ colors: any }> = ({ colors }) => (
  <View style={[styles.statDivider, { backgroundColor: colors.divider }]} />
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  headerSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  placeholder: {
    width: 44,
  },
  statsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 11,
  },
  statDivider: {
    width: 1,
    height: 30,
  },
  content: {
    flex: 1,
    marginTop: 16,
  },
});
