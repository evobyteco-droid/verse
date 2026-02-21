import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withDelay,
  withTiming,
  Easing,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

interface AnimatedLogoProps {
  onAnimationComplete: () => void;
}

export const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ onAnimationComplete }) => {
  const { colors } = useTheme();
  
  // Animation values
  const scale = useSharedValue(0);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textSlide = useSharedValue(50);
  const glowOpacity = useSharedValue(0);
  const particleY = useSharedValue(0);

  useEffect(() => {
    // Start animations
    scale.value = withSequence(
      withTiming(0, { duration: 0 }),
      withSpring(1.2, { damping: 10, stiffness: 100 }),
      withSpring(1, { damping: 15, stiffness: 150 })
    );

    rotate.value = withSequence(
      withTiming(0, { duration: 0 }),
      withTiming(360, { duration: 1200, easing: Easing.out(Easing.cubic) })
    );

    opacity.value = withSequence(
      withTiming(0, { duration: 0 }),
      withTiming(1, { duration: 400 })
    );

    glowOpacity.value = withSequence(
      withDelay(200, withTiming(1, { duration: 600 })),
      withTiming(0.5, { duration: 1000 })
    );

    textOpacity.value = withDelay(800, withTiming(1, { duration: 600 }));
    
    textSlide.value = withDelay(800, withSpring(0, { damping: 12, stiffness: 100 }));

    particleY.value = withDelay(1500, withTiming(-100, { duration: 1000 }));

    // Complete animation
    setTimeout(() => {
      runOnJS(onAnimationComplete)();
    }, 2800);
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: opacity.value,
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
    transform: [{ scale: 1 + glowOpacity.value * 0.3 }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textSlide.value }],
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: interpolate(textOpacity.value, [0, 1], [0, 0.8]),
    transform: [{ translateY: textSlide.value + 20 }],
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Animated background particles */}
      <View style={styles.particlesContainer}>
        {[...Array(20)].map((_, i) => (
          <Animated.View
            key={i}
            style={[
              styles.particle,
              {
                backgroundColor: colors.primary,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: 4 + Math.random() * 8,
                height: 4 + Math.random() * 8,
                opacity: 0.3 + Math.random() * 0.4,
              },
            ]}
          />
        ))}
      </View>

      {/* Logo Container */}
      <View style={styles.logoWrapper}>
        {/* Glow effect */}
        <Animated.View
          style={[
            styles.glow,
            glowStyle,
            {
              backgroundColor: colors.primary,
              shadowColor: colors.primary,
            },
          ]}
        />

        {/* Main Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            logoStyle,
            {
              backgroundColor: colors.surface,
              shadowColor: colors.shadowStrong,
            },
          ]}
        >
          <View style={styles.logoInner}>
            <Ionicons
              name="school"
              size={80}
              style={{
                color: colors.primaryDark,
              }}
            />
            <View
              style={[
                styles.accentBar,
                { backgroundColor: colors.secondary },
              ]}
            />
          </View>
        </Animated.View>
      </View>

      {/* Brand Name */}
      <Animated.View style={[styles.textContainer, textStyle]}>
        <Text
          style={[
            styles.brandText,
            { color: colors.textPrimary },
          ]}
        >
          Clat
          <Text style={{ color: colors.primaryDark }}>Verse</Text>
        </Text>
      </Animated.View>

      {/* Tagline */}
      <Animated.View style={[styles.taglineContainer, taglineStyle]}>
        <Text
          style={[
            styles.taglineText,
            { color: colors.textSecondary },
          ]}
        >
          Your Gateway to Legal Excellence
        </Text>
      </Animated.View>

      {/* Decorative circles */}
      <Animated.View
        style={[
          styles.circle1,
          { backgroundColor: colors.primary },
        ]}
      />
      <Animated.View
        style={[
          styles.circle2,
          { backgroundColor: colors.secondary },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  particlesContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  particle: {
    position: 'absolute',
    borderRadius: 100,
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  glow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    opacity: 0.3,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 40,
    elevation: 20,
  },
  logoContainer: {
    width: 160,
    height: 160,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  logoInner: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  accentBar: {
    position: 'absolute',
    bottom: 30,
    width: 60,
    height: 6,
    borderRadius: 3,
  },
  textContainer: {
    marginTop: 20,
  },
  brandText: {
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: 1,
  },
  taglineContainer: {
    marginTop: 10,
  },
  taglineText: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  circle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.1,
    bottom: -100,
    right: -100,
  },
  circle2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    opacity: 0.08,
    top: -50,
    left: -50,
  },
});
