// FontLoader.js
import * as Font from 'expo-font'

export const FontLoader = async () => {
    await Font.loadAsync({
        'ManporeBold': require('../../assets/fonts/Manrope-Bold.ttf'),
        'ManporeExtraBold': require('../../assets/fonts/Manrope-ExtraBold.ttf'),
        'ManporeExtraLight': require('../../assets/fonts/Manrope-ExtraLight.ttf'),
        'ManporeLight': require('../../assets/fonts/Manrope-Light.ttf'),
        'ManporeMedium': require('../../assets/fonts/Manrope-Medium.ttf'),
        'Manpore': require('../../assets/fonts/Manrope-Regular.ttf'),
        'ManporeSemibold': require('../../assets/fonts/Manrope-SemiBold.ttf'),
    });
};
