import { Platform } from "react-native";
import { moderateScale, ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: '#FFF'
   },
   header: {
      width: '100%',
      paddingHorizontal: 20,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: Platform.OS === 'android' && 32
   },
   title: {
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      fontSize: '24@ms'
   },
   notificationsBtn: {
      width: 32,
      height: 32,
      position: 'relative'
   },
   notificationCounter: {
      width: 18,
      height: 18,
      borderRadius: 100,
      backgroundColor: '#B367E5',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'absolute',
      zIndex: 0,
      right: 0,
      top: 0
   },
   notificationCounterTxt: {
      color: '#FFF',
      fontFamily: 'GeologicaRegular',
      fontSize: '8@ms'
   },
   content: {
      marginTop: 20,
      paddingHorizontal: 20
   },
   profileContainer: {
      borderRadius: 8,
      backgroundColor: '#F6F6F6',
      padding: 16,
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   photo: {
      backgroundColor: '#E6E6E6',
      borderRadius: moderateScale(8),
      width: '40@vs',
      height: '40@vs'
   },
   info: {
      fontSize: Platform.OS === 'android' ? '16@ms' : '12@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
   },
   btn: {
      borderRadius: 8,
      backgroundColor: '#F6F6F6',
      padding: 16,
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 12
   },
   btnTxt: {
      fontFamily: 'GeologicaLight',
      fontSize: Platform.OS === 'android' ? '16@ms' : '14@ms',
      color: '#1A1A1A'
   },
   loadContainer: {
      flex: 1,
      marginTop: 24,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20
   },
   loadTxt: {
      fontSize: '18@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
      textAlign: 'center'
   }
});

export default styles;