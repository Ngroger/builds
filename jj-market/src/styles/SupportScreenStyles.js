import { Platform } from "react-native";
import { moderateScale, ScaledSheet, verticalScale } from "react-native-size-matters";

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
      paddingHorizontal: 20
   },
   messageContainer: {
      width: '100%',
      padding: 20,
      flexDirection: 'row',
      gap: 12,
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'absolute',
      zIndex: 100,
      bottom: 0,
      backgroundColor: '#FFF',
   },
   message: {
      flex: 1,
      paddingHorizontal: moderateScale(16),
      paddingVertical: Platform.select({
         ios: verticalScale(14),
         android: verticalScale(10),
      }),
      backgroundColor: '#F6F6F6',
      borderRadius: 8
   },
   input: {
      fontSize: Platform.OS === 'android' ? '16@ms' : '14@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   sendBtn: {
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#F6F6F6',
   },
   noMsgs: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
   },
   noMsgsTitle: {
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      fontSize: '24@ms',
      textAlign: 'center'
   },
   noMsgsSubtitle: {
      fontFamily: 'GeologicaLight',
      color: '#1A1A1A',
      fontSize: '18@ms',
      textAlign: 'center'
   }
});

export default styles;