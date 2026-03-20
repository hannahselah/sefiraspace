import Stack from 'expo-router/stack';
import { colors } from '@/theme/colors';

export default function SettingsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text.primary,
        headerBackTitle: 'Back',
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Settings' }} />
      <Stack.Screen name="account" options={{ title: 'Account' }} />
      <Stack.Screen
        name="privacy-policy"
        options={{ title: 'Privacy & Security' }}
      />
      <Stack.Screen
        name="delete-account"
        options={{ title: 'Delete Account' }}
      />
    </Stack>
  );
}
