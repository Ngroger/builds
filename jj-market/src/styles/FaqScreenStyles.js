import { Platform } from "react-native";
import { ScaledSheet, moderateScale, verticalScale } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: '#FFF'
   },
   title: {
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      fontSize: '24@ms'
   },
   content: {
      gap: 12,
      marginTop: 24,
      paddingHorizontal: 20,
      flex: 1,
   },
   accordion: {
      width: '100%',
      borderRadius: 8,
      backgroundColor: '#F6F6F6',
      paddingHorizontal: moderateScale(16),
      paddingVertical: Platform.select({
         ios: verticalScale(14),
         android: verticalScale(10),
      }),
      borderRadius: moderateScale(8),
      marginTop: 12
   },
   accordionContent: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   question: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
      width: '80%'
   },
   answer: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   btn: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      backgroundColor: '#B367E5',
      marginTop: 6,
      padding: 14
   },
   btnTxt: {
      fontFamily: 'GeologicaLight',
      color: '#FFF',
      fontSize: '16@ms'
   }
});

export default styles;