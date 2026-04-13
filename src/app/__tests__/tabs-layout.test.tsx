import React from 'react';
import { render } from '@testing-library/react-native';
import { colors } from '@/theme/colors';

// Track calls to Tabs and Tabs.Screen
const tabsScreenCalls: any[] = [];
let tabsProps: any = {};

// Mock expo-router with Tabs that tracks its props and Tabs.Screen calls
jest.mock('expo-router', () => {
  const TabsScreen = (props: any) => {
    tabsScreenCalls.push(props);
    return null;
  };

  const Tabs = (props: any) => {
    tabsProps = props;
    // Render children so Tabs.Screen components get called
    return <>{props.children}</>;
  };
  Tabs.Screen = TabsScreen;

  return {
    Tabs,
    useRouter: jest.fn(() => ({
      push: jest.fn(),
      replace: jest.fn(),
    })),
  };
});

// Mock Ionicons
jest.mock('@expo/vector-icons/Ionicons', () => {
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: View,
  };
});

// Mock auth provider -- return a user with completed onboarding
jest.mock('@/providers/auth-provider', () => ({
  useAuth: jest.fn(() => ({
    user: { id: 'test-user-id' },
    session: { user: { id: 'test-user-id' } },
    isLoading: false,
  })),
}));

// Mock supabase to return onboarding_completed = true
jest.mock('@/lib/supabase', () => ({
  supabase: {
    from: jest.fn(() => ({
      select: jest.fn(() => ({
        eq: jest.fn(() => ({
          single: jest.fn(() =>
            Promise.resolve({
              data: { onboarding_completed: true },
              error: null,
            }),
          ),
        })),
      })),
    })),
  },
}));

// Mock LoadingIndicator
jest.mock('@/components/ui/loading-indicator', () => ({
  LoadingIndicator: () => null,
}));

// Mock ScreenContainer
jest.mock('@/components/layout/screen-container', () => {
  const { View } = require('react-native');
  return {
    ScreenContainer: ({ children }: { children: React.ReactNode }) => (
      <View>{children}</View>
    ),
  };
});

import TabsLayout from '../(tabs)/_layout';

describe('TabsLayout', () => {
  beforeEach(() => {
    tabsScreenCalls.length = 0;
    tabsProps = {};
  });

  it('renders 4 tab screens (Home, Discover, Paths, Profile)', async () => {
    render(<TabsLayout />);

    // Wait for async onboarding check to complete
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(tabsScreenCalls).toHaveLength(4);

    const tabTitles = tabsScreenCalls.map(
      (call: any) => call.options?.title,
    );
    expect(tabTitles).toContain('Home');
    expect(tabTitles).toContain('Discover');
    expect(tabTitles).toContain('Paths');
    expect(tabTitles).toContain('Profile');
  });

  it('uses lavender[500] as active tint color', async () => {
    render(<TabsLayout />);

    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(tabsProps.screenOptions.tabBarActiveTintColor).toBe(
      colors.lavender[500],
    );
  });

  it('does not crash on render', () => {
    expect(() => render(<TabsLayout />)).not.toThrow();
  });
});
