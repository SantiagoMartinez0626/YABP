import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

const PinkTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#ff69b4',
    background: '#ff69b4',
    card: '#fff',
    text: '#fff',
    border: '#fff',
    notification: '#ff69b4',
  },
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={PinkTheme}>
      <Stack>
        <Stack.Screen name="(tabs)/index" options={{ headerShown: false }} />
        <Stack.Screen name="CalendarScreen" options={{ title: 'Calendario', headerStyle: { backgroundColor: '#ff69b4' }, headerTintColor: '#fff' }} />
      </Stack>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}
