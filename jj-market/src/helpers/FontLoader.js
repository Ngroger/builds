// FontLoader.js
import * as Font from 'expo-font';

export const FontLoader = async () => {
   await Font.loadAsync({
      'GeologicaBlack': require('../../assets/fonts/Geologica-Black.ttf'),
      'GeologicaBold': require('../../assets/fonts/Geologica-Bold.ttf'),
      'GeologicaExtraBold': require('../../assets/fonts/Geologica-ExtraBold.ttf'),
      'GeologicaExtraLight': require('../../assets/fonts/Geologica-ExtraLight.ttf'),
      'GeologicaLight': require('../../assets/fonts/Geologica-Light.ttf'),
      'GeologicaMedium': require('../../assets/fonts/Geologica-Medium.ttf'),
      'GeologicaRegular': require('../../assets/fonts/Geologica-Regular.ttf'),
      'GeologicaSemiBold': require('../../assets/fonts/Geologica-SemiBold.ttf'),
      'GeologicaThin': require('../../assets/fonts/Geologica-Thin.ttf'),
   })
};