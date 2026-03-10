import React, { useEffect, useState } from 'react';
import {
  TamaguiProvider,
  View,
  Text,
  YStack,
  Heading,
  Spinner,
  Button,
  Theme,
  XStack
} from 'tamagui';
import { StatusBar } from 'expo-status-bar';
import config from './tamagui.config';
import { useAuthStore } from './src/store/useAuthStore';
import { authService } from './src/services/authService';
import { LoginScreen } from './src/features/auth/LoginScreen';
import { RegisterScreen } from './src/features/auth/RegisterScreen';
import { LogOut } from '@tamagui/lucide-icons';

/**
 * Main App Entry Point.
 * Handles top-level authentication state and screen transitions.
 */
export default function App() {
  const { isAuthenticated, isLoading, user } = useAuthStore();
  const [showRegister, setShowRegister] = useState(false);

  // Initialize Firebase Auth listener on mount
  useEffect(() => {
    const unsubscribe = authService.initAuthObserver();
    return () => unsubscribe();
  }, []);

  // Show a clean loading state while checking the user session
  if (isLoading) {
    return (
      <TamaguiProvider config={config} defaultTheme="light">
        <View flex={1} alignItems="center" justifyContent="center" backgroundColor="$background">
          <YStack gap="$4" alignItems="center">
            <Spinner size="large" color="$blue10" />
            <Text fontSize="$5" color="$gray11" fontWeight="bold">Cloud Manager</Text>
            <Text color="$gray9">Checking your session...</Text>
          </YStack>
        </View>
      </TamaguiProvider>
    );
  }

  return (
    <TamaguiProvider config={config} defaultTheme="light">
      <View flex={1} backgroundColor="$background">
        {isAuthenticated ? (
          // Post-Login "Home" Layout (Quick Preview for Phase 2)
          <YStack flex={1} padding="$6" gap="$8" justifyContent="center" alignItems="center">
            <YStack gap="$2" alignItems="center">
              <Heading size="$9">Welcome Back!</Heading>
              <Text fontSize="$5" color="$gray11" textAlign="center">
                {user?.email}
              </Text>
            </YStack>

            <YStack gap="$4" width="100%" maxWidth={400}>
              <View
                padding="$6"
                backgroundColor="$blue2"
                borderRadius="$4"
                borderWidth={1}
                borderColor="$blue4"
              >
                <Text fontSize="$4" textAlign="center" color="$blue11">
                  Phase 2: Authentication System is active. You are successfully logged in via Firebase!
                </Text>
              </View>

              <Button
                size="$6"
                theme="red"
                onPress={() => authService.logout()}
                icon={<LogOut size="$1" />}
              >
                Sign Out
              </Button>
            </YStack>
          </YStack>
        ) : showRegister ? (
          <RegisterScreen onNavigateToLogin={() => setShowRegister(false)} />
        ) : (
          <LoginScreen onNavigateToRegister={() => setShowRegister(true)} />
        )}
        <StatusBar style="auto" />
      </View>
    </TamaguiProvider>
  );
}
