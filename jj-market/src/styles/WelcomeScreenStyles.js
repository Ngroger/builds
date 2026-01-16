import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

import { Dimensions } from 'react-native';
const { width: screenWidth } = Dimensions.get('window');

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: '#FFF',
   },
   content: {
      paddingHorizontal: 20,
      marginTop: Platform.OS === 'android' && '32@vs'
   },
   skipContainer: {
      paddingHorizontal: 20,
      paddingVertical: 16,
      alignItems: 'flex-end'
   },
   tab: {
      flex: 1,
      borderRadius: 100,
      backgroundColor: '#F6F6F6',
      padding: 4
   },
   sliderNavigation: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 10,
   },
   slider: {
      width: '100%',
      flex: 1,
   },
   slide: {
      width: screenWidth,
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 20
   },    
   title: {
      textAlign: 'center',
      fontSize: '24@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   subtitle: {
      textAlign: 'center',
      fontSize: '20@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaThin',
   },
   image: {
      width: '170@vs',
      height: '350@vs',
      marginTop: 48
   }
});

export default styles;