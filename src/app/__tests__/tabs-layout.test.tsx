import React from 'react';
import { render } from '@testing-library/react-native';

// Mock expo-router Tabs
const mockTabsScreen = jest.fn(() => null);
const MockTabs = jest.fn(({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
});
MockTabs.Screen = mockTabsScreen;

jest.mock('expo-router', () => ({
  Tabs: MockTabs,
  useRouter: jest.fn(() => ({ push: jest.fn() })),
}));

// Mock Ionicons
jest.mock('@expo/vector-icons/Ionicons', () => {
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: View,
  };
});

import TabsLayout from '../(tabs)/_layout';
import { colors } from '@/theme/colors';

describe('TabsLayout', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders 4 tab screens (Home, Discover, Paths, Profile)', () => {
    render(<TabsLayout />);

    // MockTabs.Screen should be called 4 times (for 4 tabs)
    expect(mockTabsScreen).toHaveBeenCalledTimes(4);

    // Extract all tab names from calls
    const tabNames = mockTabsScreen.mock.calls.map(
      (call: any[]) => call[0]?.options?.title,
    );
    expect(tabNames).toContain('Home');
    expect(tabNames).toContain('Discover');
    expect(tabNames).toContain('Paths');
    expect(tabNames).toContain('Profile');
  });

  it('uses lavender[500] as active tint color', () => {
    render(<TabsLayout />);

    // MockTabs should be called with screenOptions containing activeTintColor
    const tabsCall = MockTabs.mock.calls[0][0];
    expect(tabsCall.screenOptions.tabBarActiveTintColor).toBe(
      colors.lavender[500],
    );
  });

  it('does not crash on render', () => {
    expect(() => render(<TabsLayout />)).not.toThrow();
  });
});
