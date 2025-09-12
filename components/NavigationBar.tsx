import { GameThemeColors } from '@/constants/ThemeColors';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface NavigationBarProps {
  title: string;
  onBackPress?: () => void;
  onMenuPress?: () => void;
  showBackButton?: boolean;
  showMenuButton?: boolean;
}

export default function NavigationBar({ 
  title, 
  onBackPress, 
  onMenuPress,
  showBackButton = true,
  showMenuButton = true 
}: NavigationBarProps) {
  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      router.back();
    }
  };

  const handleMenuPress = () => {
    if (onMenuPress) {
      onMenuPress();
    }
  };

  return (
    <View style={styles.navigationBar}>
      {showBackButton ? (
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleBackPress}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}
      
      <Text style={styles.navigationTitle}>{title}</Text>
      
      {showMenuButton ? (
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={handleMenuPress}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  navigationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 215, 0, 0.2)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  backIcon: {
    fontSize: 24,
    color: GameThemeColors.primary,
    fontWeight: 'bold',
  },
  navigationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: GameThemeColors.primary,
    textShadowColor: GameThemeColors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  menuIcon: {
    fontSize: 18,
    color: GameThemeColors.primary,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 40,
    height: 40,
  },
});
