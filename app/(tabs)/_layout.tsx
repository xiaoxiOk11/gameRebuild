if (typeof window !== 'undefined' && !window.setImmediate) {
  window.setImmediate = function (callback, ...args) {
    return setTimeout(() => callback(...args), 0)
  }
  window.clearImmediate = function (id) {
    clearTimeout(id)
  }
}

import { LinearGradient } from 'expo-linear-gradient';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { IconSymbol } from '@/components/ui/IconSymbol';
import { GameThemeColors } from '@/constants/ThemeColors';
import { useColorScheme } from '@/hooks/useColorScheme';

// 黑金主题的 TabBar 背景组件
const GameTabBarBackground = () => (
  <LinearGradient
    colors={GameThemeColors.gradients.background}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={styles.gameTabBarBackground}
  >
    <View style={styles.glowEffect} />
  </LinearGradient>
);

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: GameThemeColors.primary, // 金色
        tabBarInactiveTintColor: GameThemeColors.text.muted, // 弱化文字颜色
        headerShown: false,
        tabBarBackground: GameTabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
            height: 80,
            borderTopWidth: 0,
            elevation: 0,
            shadowOpacity: 0,
          },
          default: {
            height: 80,
            paddingTop: 8,
            paddingBottom: 8,
            borderTopWidth: 0,
            elevation: 0,
          },
        }),
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: 'bold',
          marginTop: 2,
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'GAME',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
              <IconSymbol size={28} name="gamecontroller.fill" color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="mine"
        options={{
          title: 'PROFILE',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
              <IconSymbol size={28} name="person.circle.fill" color={color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  gameTabBarBackground: {
    flex: 1,
    position: 'relative',
  },
  glowEffect: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: GameThemeColors.primary,
    shadowColor: GameThemeColors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  iconContainer: {
    padding: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  activeIconContainer: {
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderColor: GameThemeColors.primary,
    shadowColor: GameThemeColors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
  },
});
