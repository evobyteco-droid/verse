import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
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
  Layout,
} from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Header } from '../components/Header';
import { WhatsNewCarousel } from '../components/WhatsNewCarousel';
import { BlockCard } from '../components/BlockCard';
import { SubBlockList } from '../components/SubBlockList';
import { mainBlocks, MainBlock, SubBlock, UpdateItem } from '../data/content';

const { width } = Dimensions.get('window');

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { colors } = useTheme();
  const [expandedBlock, setExpandedBlock] = useState<string | null>(null);

  const handleBlockPress = (blockId: string) => {
    setExpandedBlock(expandedBlock === blockId ? null : blockId);
  };

  const handleSubBlockPress = (mainBlock: MainBlock, subBlock: SubBlock) => {
    navigation.navigate('ContentList', {
      mainBlock,
      subBlock,
      title: subBlock.title,
      accentColor: mainBlock.gradient[0],
    });
  };

  const handleUpdatePress = (item: UpdateItem) => {
    // Handle update item press
    console.log('Update pressed:', item.title);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header onNotificationPress={() => {}} />
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* What's New Section */}
        <WhatsNewCarousel onItemPress={handleUpdatePress} />

        {/* Main Blocks Section */}
        <Animated.View
          entering={FadeInUp.delay(200).duration(600)}
          style={styles.blocksSection}
        >
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
              Study Materials
            </Text>
            <Text style={[styles.sectionSubtitle, { color: colors.textTertiary }]}>
              Tap to explore categories
            </Text>
          </View>

          {/* Blocks Grid */}
          <View style={styles.blocksGrid}>
            {mainBlocks.map((block, index) => (
              <View key={block.id}>
                <BlockCard
                  block={block}
                  index={index}
                  isExpanded={expandedBlock === block.id}
                  onPress={() => handleBlockPress(block.id)}
                />
                
                {/* Expanded sub-blocks */}
                {expandedBlock === block.id && (
                  <Animated.View
                    entering={FadeIn.duration(300)}
                    layout={Layout.springify()}
                    style={[
                      styles.expandedContainer,
                      {
                        backgroundColor: colors.surfaceVariant,
                        borderLeftColor: block.gradient[0],
                      },
                    ]}
                  >
                    <SubBlockList
                      subBlocks={block.subBlocks}
                      parentColor={block.color}
                      parentGradient={block.gradient}
                      onSubBlockPress={(subBlock) =>
                        handleSubBlockPress(block, subBlock)
                      }
                    />
                  </Animated.View>
                )}
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Footer */}
        <Animated.View
          entering={FadeIn.delay(400).duration(500)}
          style={styles.footer}
        >
          <View
            style={[
              styles.footerLine,
              { backgroundColor: colors.divider },
            ]}
          />
          <Text style={[styles.footerText, { color: colors.textTertiary }]}>
            Made with ❤️ for CLAT Aspirants
          </Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  blocksSection: {
    marginTop: 24,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  sectionSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  blocksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
  expandedContainer: {
    width: width - 32,
    marginHorizontal: 0,
    marginBottom: 16,
    borderRadius: 16,
    borderLeftWidth: 4,
    overflow: 'hidden',
  },
  footer: {
    alignItems: 'center',
    marginTop: 32,
    paddingHorizontal: 20,
  },
  footerLine: {
    width: 60,
    height: 4,
    borderRadius: 2,
    marginBottom: 12,
  },
  footerText: {
    fontSize: 13,
    fontWeight: '500',
  },
});
