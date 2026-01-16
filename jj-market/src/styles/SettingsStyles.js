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
      flex: 1,
      paddingHorizontal: 20,
      gap: 12,
      marginTop: 24
   },
   btn: {
      width: '100%',
      borderRadius: 8,
      backgroundColor: '#F6F6F6',
      paddingHorizontal: moderateScale(16),
      paddingVertical: Platform.select({
         ios: verticalScale(14),
         android: verticalScale(10),
      }),
      borderRadius: moderateScale(8),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   btnTxt: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   deleteBtn: {
      padding: 14,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#E82B2B10',
      borderRadius: 8
   },
   deleteBtnTxt: {
      color: '#E82B2B',
      fontSize: '16@ms',
      fontFamily: 'GeologicaLight'
   },
   pushContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: Platform.select({
         ios: verticalScale(12),
         android: verticalScale(8),
      }),
   },
   switch: {
      width: 64,
      padding: 4,
      backgroundColor: '#F6F6F6',
      borderRadius: 100
   },
   dotSwith: {
      width: 28,
      height: 28,
      borderRadius: 100,
      backgroundColor: '#FFF'
   },
   container: {
      flex: 1,
      justifyContent: 'center',
      width: '100%',
      alignItems: 'center'
   },
   successIcon: {
      width: 150,
      height: 150,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 1000,
      backgroundColor: '#F6F6F6'
   },
   successTitle: {
      fontSize: '30@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium',
      textAlign: 'center'
   },
   successSubtitle: {
      fontSize: '18@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
      textAlign: 'center'
   },
   nextBtn: {
      backgroundColor: '#B367E5',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: moderateScale(8),
      paddingVertical: Platform.select({
         ios: verticalScale(14),
         android: verticalScale(10),
      }),
      marginTop: 12
   },
   nextBtnTxt: {
      fontSize: '18@ms',
      color: '#FFF',
      fontFamily: 'GeologicaLight'
   },
   btnContainer: {
      padding: 20 
   }
});

export default styles;