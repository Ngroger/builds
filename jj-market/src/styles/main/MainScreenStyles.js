import { Platform } from "react-native";
import { ScaledSheet, verticalScale, moderateScale } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: '#FFF',
      alignItems: 'center',
      gap: 12
   },
   inDevelopTxt: {
      fontSize: '24@ms',
      color: '#1A1A1A',
      textAlign: 'center',
      textAlignVertical: 'center'
   },
   navbarContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: Platform.OS === 'android' && 32,
      paddingHorizontal: '20@msr'
   },
   address: {
      gap: 6,
      flexDirection: 'row',
      alignItems: 'center'
   },
   addressTxt: {
      fontSize: '14@ms',
      fontFamily: 'GeologicaLight',
      color: '#1A1A1A'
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
   searchContainer: {
      width: '100%',
      paddingHorizontal: '20@msr',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12
   },
   search: {
      flex: 1,
      paddingHorizontal: '20@msr',
      paddingVertical: Platform.select({
         ios: verticalScale(14),
         android: verticalScale(10),
      }),
      backgroundColor: '#F6F6F6',
      borderRadius: 8
   },
   searchInput: {
      fontSize: Platform.OS === 'android' ? '16@ms' : '14@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   filtersBtn: {
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#F6F6F6',
   },
   loadContainer: {
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 6
   },
   loadTitleTxt: {
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
      fontSize: '18@ms'
   },
   loadTxt: {
      color: '#1A1A1A',
      opacity: 0.5,
      fontFamily: 'GeologicaLight',
      fontSize: '16@ms'
   }
});

export default styles;