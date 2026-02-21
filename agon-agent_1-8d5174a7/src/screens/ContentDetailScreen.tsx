import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  FadeIn,
  FadeInUp,
  interpolate,
} from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { ContentItem } from '../data/content';

const { width } = Dimensions.get('window');

interface ContentDetailScreenProps {
  navigation: any;
  route: any;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const ContentDetailScreen: React.FC<ContentDetailScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const { item, accentColor } = route.params;
  
  const scale = useSharedValue(1);

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleDownloadPress = () => {
    // Handle download
  };

  const handleOpenPress = () => {
    // Handle open
  };

  const downloadButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <Animated.View
        entering={FadeIn.duration(400)}
        style={[styles.header, { backgroundColor: colors.background }]}
      >
        <AnimatedPressable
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

        <Text
          style={[styles.headerTitle, { color: colors.textPrimary }]}
          numberOfLines={1}
        >
          {item.title}
        </Text>

        <AnimatedPressable
          style={[
            styles.backButton,
            {
              backgroundColor: colors.surface,
              shadowColor: colors.shadow,
            },
          ]}
        >
          <Ionicons name="share-outline" size={22} color={colors.textSecondary} />
        </AnimatedPressable>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Card */}
        <Animated.View
          entering={FadeInUp.duration(500)}
          style={[
            styles.heroCard,
            {
              backgroundColor: colors.surface,
              shadowColor: colors.shadowStrong,
            },
          ]}
        >
          {/* Icon */}
          <View
            style={[
              styles.heroIconContainer,
              { backgroundColor: `${accentColor}15` },
            ]}
          >
            <Ionicons name={item.icon as any} size={48} color={accentColor} />
          </View>

          {/* Title & Subtitle */}
          <Text style={[styles.heroTitle, { color: colors.textPrimary }]}>
            {item.title}
          </Text>
          <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
            {item.subtitle}
          </Text>

          {/* Badges */}
          <View style={styles.badgesRow}>
            {item.isNew && (
              <View
                style={[
                  styles.badge,
                  { backgroundColor: accentColor },
                ]}
              >
                <Text style={styles.badgeText}>NEW</Text>
              </View>
            )}
            {item.isPremium && (
              <View
                style={[
                  styles.badge,
                  { backgroundColor: '#FFD700' },
                ]}
              >
                <Ionicons name="star" size={12} color="#333" />
                <Text style={[styles.badgeText, { color: '#333', marginLeft: 4 }]}>
                  PREMIUM
                </Text>
              </View>
            )}
            <View
              style={[
                styles.badge,
                { backgroundColor: `${colors.secondary}20` },
              ]}
            >
              <Ionicons name="checkmark-circle" size={12} color={colors.secondary} />
              <Text style={[styles.badgeText, { color: colors.secondary, marginLeft: 4 }]}>
                COMPLETE
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Description Card */}
        <Animated.View
          entering={FadeInUp.delay(100).duration(500)}
          style={[
            styles.card,
            { backgroundColor: colors.surface },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
            About this Material
          </Text>
          <Text style={[styles.cardText, { color: colors.textSecondary }]}>
            {item.description || 'This study material has been carefully curated to help you excel in your CLAT preparation. It includes comprehensive coverage of all relevant topics with detailed explanations.'}
          </Text>
          
          <View style={[styles.infoRow, { borderTopColor: colors.divider }]}>
            <InfoItem icon="time-outline" label="Duration" value="45 mins" colors={colors} />
            <InfoItem icon="document-text-outline" label="Pages" value="24" colors={colors} />
            <InfoItem icon="people-outline" label="Students" value="1.2k" colors={colors} />
          </View>
        </Animated.View>

        {/* Features Card */}
        <Animated.View
          entering={FadeInUp.delay(200).duration(500)}
          style={[
            styles.card,
            { backgroundColor: colors.surface },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
            What's Included
          </Text>
          <View style={styles.featuresList}>
            <FeatureItem
              icon="checkmark-circle"
              text="Detailed Solutions & Explanations"
              accentColor={accentColor}
              colors={colors}
            />
            <FeatureItem
              icon="checkmark-circle"
              text="Downloadable PDF Format"
              accentColor={accentColor}
              colors={colors}
            />
            <FeatureItem
              icon="checkmark-circle"
              text="Offline Access Available"
              accentColor={accentColor}
              colors={colors}
            />
            <FeatureItem
              icon="checkmark-circle"
              text="Regular Updates & Additions"
              accentColor={accentColor}
              colors={colors}
            />
          </View>
        </Animated.View>

        {/* Spacing for bottom buttons */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View style={[styles.bottomBar, { backgroundColor: colors.background }]}>
        <AnimatedPressable
          onPress={handleDownloadPress}
          style={[
            styles.downloadButton,
            {
              backgroundColor: colors.surface,
              borderColor: accentColor,
              shadowColor: colors.shadow,
            },
          ]}
        >
          <Ionicons name="download-outline" size={22} color={accentColor} />
          <Text style={[styles.downloadButtonText, { color: accentColor }]}>
            Download
          </Text>
        </AnimatedPressable>

        <AnimatedPressable
          onPress={handleOpenPress}
          style={[
            styles.openButton,
            { backgroundColor: accentColor },
          ]}
        >
          <Text style={styles.openButtonText}>Open Now</Text>
          <Ionicons name="arrow-forward" size={20} color="#fff" />
        </AnimatedPressable>
      </View>
    </View>
  );
};

interface InfoItemProps {
  icon: string;
  label: string;
  value: string;
  colors: any;
}

const InfoItem: React.FC<InfoItemProps> = ({ icon, label, value, colors }) => (
  <View style={styles.infoItem}>
    <Ionicons name={icon as any} size={20} color={colors.textTertiary} />
    <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>{label}</Text>
    <Text style={[styles.infoValue, { color: colors.textPrimary }]}>{value}</Text>
  </View>
);

interface FeatureItemProps {
  icon: string;
  text: string;
  accentColor: string;
  colors: any;
}

const FeatureItem: React.FC<FeatureItemProps> = ({
  icon,
  text,
  accentColor,
  colors,
}) => (
  <View style={styles.featureItem}>
    <View style={[styles.featureIcon, { backgroundColor: `${accentColor}15` }]}>
      <Ionicons name={icon as any} size={16} color={accentColor} />
    </View>
    <Text style={[styles.featureText, { color: colors.textSecondary }]}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  heroCard: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 24,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 5,
  },
  heroIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 6,
  },
  heroSubtitle: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 16,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#fff',
  },
  card: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 11,
    marginTop: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  featuresList: {
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  featureText: {
    fontSize: 14,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 30,
    gap: 12,
  },
  downloadButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 2,
    gap: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  downloadButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  openButton: {
    flex: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  openButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});
