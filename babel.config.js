module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            [
                'transform-inline-environment-variables',
                {
                    include: 'TAMAGUI_TARGET',
                },
            ],
            [
                '@tamagui/babel-plugin',
                {
                    config: './tamagui.config.ts',
                    components: ['tamagui'],
                },
            ],
            'react-native-reanimated/plugin',
        ],
    };
};
