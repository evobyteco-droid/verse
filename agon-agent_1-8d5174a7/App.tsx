import React, { useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import Ionicons from '@expo/vector-icons/Ionicons';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Animated, { FadeOut } from 'react-native-reanimated';

// Theme
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';

// Components
import { AnimatedLogo } from './src/components/AnimatedLogo';

// Screens
import { HomeScreen } from './src/screens/HomeScreen';
import { ContentListScreen } from './src/screens/ContentListScreen';
import { ContentDetailScreen } from './src/screens/ContentDetailScreen';

// Navigation Stack
const Stack = createNativeStackNavigator();

// Splash Screen Component
const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  return (
    <Animated.View
      exiting={FadeOut.duration(500)}
      style={{ flex: 1 }}
    >
      <AnimatedLogo onAnimationComplete={onComplete} />
    </Animated.View>
  );
};

// Main App Content with Navigation
const AppContent: React.FC = () => {
  const { isDark, colors } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <NavigationContainer
        theme={{
          dark: isDark,
          colors: {
            primary: colors.primary,
            background: colors.background,
            card: colors.surface,
            text: colors.textPrimary,
            border: colors.border,
            notification: colors.accent,
          },
          fonts: {
            regular: { fontFamily: '', fontWeight: 'normal' },
            medium: { fontFamily: '', fontWeight: '500' },
            bold: { fontFamily: '', fontWeight: '700' },
            heavy: { fontFamily: '', fontWeight: '900' },
          },
        }}
      >
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
            animationDuration: 300,
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen 
            name="ContentList" 
            component={ContentListScreen}
            options={{
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen 
            name="ContentDetail" 
            component={ContentDetailScreen}
            options={{
              animation: 'slide_from_right',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
};

// Main App Component
export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [fontsLoaded] = useFonts({
    ...Ionicons.font,
  });

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        {showSplash ? (
          <SplashScreen onComplete={handleSplashComplete} />
        ) : (
          <AppContent />
        )}
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
