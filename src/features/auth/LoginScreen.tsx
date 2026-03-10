import React, { useState } from 'react';
import {
    Button,
    Input,
    Text,
    YStack,
    XStack,
    Heading,
    Spinner,
    Theme,
    Label,
    Form
} from 'tamagui';
import { useAuthStore } from '../../store/useAuthStore';
import { authService } from '../../services/authService';

interface LoginScreenProps {
    onNavigateToRegister: () => void;
}

/**
 * Login Screen - Simple, high-contrast UI for non-technical users.
 * Focuses on readability and clear error messages.
 */
export const LoginScreen = ({ onNavigateToRegister }: LoginScreenProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { isLoading, error } = useAuthStore();

    const handleLogin = async () => {
        if (!email || !password) return;
        try {
            await authService.login(email, password);
        } catch (e) {
            // Error message is managed by useAuthStore.setError
        }
    };

    return (
        <YStack flex={1} padding="$6" gap="$6" justifyContent="center" backgroundColor="$background">
            <YStack gap="$2" alignItems="center">
                <Heading size="$10" color="$blue10">Cloud Manager</Heading>
                <Text fontSize="$5" color="$gray11">Simple & Secure Cloud Storage</Text>
            </YStack>

            <Form onSubmit={handleLogin} gap="$4">
                <YStack gap="$2">
                    <Label fontSize="$3" color="$gray11" marginLeft="$2">Email Address</Label>
                    <Input
                        size="$5"
                        placeholder="example@mail.com"
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        keyboardType="email-address"
                        borderWidth={2}
                        borderColor="$gray4"
                        focusStyle={{ borderColor: '$blue10' }}
                    />
                </YStack>

                <YStack gap="$2">
                    <Label fontSize="$3" color="$gray11" marginLeft="$2">Password</Label>
                    <Input
                        size="$5"
                        placeholder="Minimum 6 characters"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        borderWidth={2}
                        borderColor="$gray4"
                        focusStyle={{ borderColor: '$blue10' }}
                    />
                </YStack>

                {error && (
                    <Theme name="red">
                        <Text color="$color" textAlign="center" padding="$2" backgroundColor="$red2" borderRadius="$2">
                            {error}
                        </Text>
                    </Theme>
                )}

                <Button
                    size="$6"
                    theme="active"
                    backgroundColor="$blue10"
                    onPress={handleLogin}
                    disabled={isLoading || !email || !password}
                    icon={isLoading ? <Spinner color="white" /> : null}
                    pressStyle={{ opacity: 0.8 }}
                >
                    {isLoading ? 'Logging in...' : 'Log In'}
                </Button>
            </Form>

            <XStack justifyContent="center" gap="$2" marginTop="$4">
                <Text fontSize="$4">New to Cloud Manager?</Text>
                <Text
                    fontSize="$4"
                    color="$blue10"
                    onPress={onNavigateToRegister}
                    fontWeight="bold"
                    textDecorationLine="underline"
                >
                    Create Account
                </Text>
            </XStack>
        </YStack>
    );
};
