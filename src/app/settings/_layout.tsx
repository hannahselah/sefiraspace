import { TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import Stack from 'expo-router/stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors } from '@/theme/colors';

export default function SettingsLayout() {
  const router = useRouter();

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
      <Stack.Screen
        name="index"
        options={{
          title: 'Settings',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={24} color={colors.text.primary} />
            </TouchableOpacity>
          ),
        }}
      />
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
