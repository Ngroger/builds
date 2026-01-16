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
      fontSize: '24@s'
   },
   content: {
      flex: 1,
      gap: 12,
      marginTop: 24,
      paddingHorizontal: 20
   },
   field: {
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
   input: {
      fontSize: '16@s',
      color: '#1A1A1A',
      fontFamily: '#1A1A1A'
   },
   btn: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#B367E5',
      padding: 16,
      borderRadius: 8
   },
   btnTxt: {
      color: '#FFF',
      fontFamily: 'GeologicaLight',
      fontSize: '16@s'
   },
   notation: {
      fontSize: '16@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   }
});

export default styles;