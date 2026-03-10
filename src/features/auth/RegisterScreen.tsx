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

interface RegisterScreenProps {
    onNavigateToLogin: () => void;
}

/**
 * Register Screen - Clear and accessible for non-technical users.
 */
export const RegisterScreen = ({ onNavigateToLogin }: RegisterScreenProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { isLoading, error, setError } = useAuthStore();

    const handleRegister = async () => {
        if (!email || !password || !confirmPassword) return;

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        try {
            await authService.register(email, password);
        } catch (e) {
            // Error is managed by store
        }
    };

    return (
        <YStack flex={1} padding="$6" gap="$6" justifyContent="center" backgroundColor="$background">
            <YStack gap="$2" alignItems="center">
                <Heading size="$10" color="$blue10">Create Account</Heading>
                <Text fontSize="$5" color="$gray11">Start managing your files effortlessly</Text>
            </YStack>

            <Form onSubmit={handleRegister} gap="$4">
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

                <YStack gap="$2">
                    <Label fontSize="$3" color="$gray11" marginLeft="$2">Confirm Password</Label>
                    <Input
                        size="$5"
                        placeholder="Re-type your password"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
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
                    onPress={handleRegister}
                    disabled={isLoading || !email || !password || !confirmPassword}
                    icon={isLoading ? <Spinner color="white" /> : null}
                    pressStyle={{ opacity: 0.8 }}
                >
                    {isLoading ? 'Creating Account...' : 'Register'}
                </Button>
            </Form>

            <XStack justifyContent="center" gap="$2" marginTop="$4">
                <Text fontSize="$4">Already have an account?</Text>
                <Text
                    fontSize="$4"
                    color="$blue10"
                    onPress={onNavigateToLogin}
                    fontWeight="bold"
                    textDecorationLine="underline"
                >
                    Log In
                </Text>
            </XStack>
        </YStack>
    );
};
