import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from 'react-native-paper';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

// 抑制 pointerEvents 弃用警告
// LogBox.ignoreLogs([
//   'props.pointerEvents is deprecated. Use style.pointerEvents',
// ]);

export default function RootLayout() {
  const colorScheme = useColorScheme();


  return (
    <PaperProvider theme={colorScheme === "dark" ? MD3DarkTheme : MD3LightTheme}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
          <Stack.Screen name="authInfo/login" options={{ headerShown: false }} />
          <Stack.Screen name="authInfo/register" options={{ headerShown: false }} />
          <Stack.Screen name="pay/recharge" options={{ headerShown: false }} />
          <Stack.Screen name="pay/withdrawal" options={{ headerShown: false }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </PaperProvider>
  );
}
