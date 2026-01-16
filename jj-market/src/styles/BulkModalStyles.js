import { Platform } from "react-native";
import { moderateScale, ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   closeBtn: {
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      position: 'absolute',
      zIndex: 100
   },
   container: {
      width: '100%',
      padding: 20,
      backgroundColor: '#FFF',
      position: 'absolute',
      zIndex: 1000,
      bottom: 0,
      borderTopLeftRadius: moderateScale(12),
      borderTopRightRadius: moderateScale(12)
   },
   header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%'
   },
   title: {
      fontSize: '24@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   closeIconBtn: {
      width: '24@vs',
      height: '24@vs',
      backgroundColor: '#F6F6F6',
      borderRadius: 100,
      justifyContent: 'center',
      alignItems: 'center'
   },
   costContainer: {
      gap: 8,
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8
   },
   costTxt: {
      fontSize: '18@ms',
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A'
   },
   minCountContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%'
   },
   minCountTxt: {
      fontFamily: 'GeologicaLight',
      fontSize: '16@ms',
      color: '#1A1A1A'
   },
   countContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginVertical: 12
   },
   count: {
      backgroundColor: '#F6F6F6',
      width: 50,
      height: 40,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: moderateScale(8)
   },
   countTxt: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GenologicaLight'
   },
   field: {
      width: '100%',
      backgroundColor: '#F6F6F6',
      borderRadius: moderateScale(8),
      padding: Platform.select({
         ios: '16@msr',
         android: '12@msr'
      })
   },
   input: {
      fontFamily: 'GeologicaLight',
      fontSize: '18@ms',
      color: '#1A1A1A'
   },
   btn: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#B367E5',
      borderRadius: moderateScale(8),
      padding: Platform.select({
         ios: '16@msr',
         android: '12@msr'
      }),
      marginTop: 12
   },
   btnTxt: {
      fontSize: '18@ms',
      color: '#FFF',
      fontFamily: 'GeologicaLight'
   },
   message: {
      textAlign: 'center',
      marginTop: 6,
      color: 'red',
      opacity: 0.8,
      fontSize: '14@ms',
      fontFamily: 'GeologicaLight'
   }
});

export default styles;