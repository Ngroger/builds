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
      paddingHorizontal: 20,
      gap: 8,
      marginTop: 24
   },
   infoContainer: {
      width: '100%',
      flexDirection: 'row',
      gap: 12
   },
   photo: {
      width: 100,
      height: 100,
      borderRadius: 8
   },
   info: {
      justifyContent: 'space-between'
   },
   fullname: {
      fontFamily: 'GeologicaLight',
      fontSize: '18@s',
      color: '#1A1A1A'
   },
   phone: {
      fontFamily: 'GeologicaLight',
      fontSize: '14@s',
      color: '#1A1A1A'
   },
   editPhotoTxt: {
      fontFamily: 'GeologicaLight',
      fontSize: '14@s',
      color: '#1A1A1A',
      borderBottomColor: '#1A1A1A',
      borderBottomWidth: 1,
      alignSelf: 'flex-start',
   },
   fieldContainer: {
      marginTop: 0
   },
   fieldTitle: {
      fontSize: '14@s',
      color: '#1A1A1A80',
      fontFamily: 'GeologicaLight',
      marginBottom: 4
   },
   field: {
      backgroundColor: '#F6F6F6',
      paddingHorizontal: moderateScale(14),
      paddingVertical: Platform.select({
         ios: verticalScale(12),
         android: verticalScale(8),
      }),
      borderRadius: moderateScale(8),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   input: {
      fontSize: Platform.OS ? '16@s' : '14@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   logout: {
      width: '100%',
      padding: 16,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      backgroundColor: '#E82B2B1A',
      marginTop: 8
   },
   logoutTxt: {
      color: '#E82B2B',
      fontSize: '18@s',
      fontFamily: 'GeologicaLight'
   },
   btnContainer: {
      width: '100%',
      padding: 20,
      position: 'absolute',
      zIndex: 100,
      bottom: 0
   },
   btn: {
      width: '100%',
      padding: 16,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      backgroundColor: '#B367E5',
   },
   btnTxt: {
      color: '#FFF',
      fontSize: '18@s',
      fontFamily: 'GeologicaLight'
   },
   text: {
      fontSize: '30@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   subtitle: {
      fontSize: '18@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   closeKeyboardBtn: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      zIndex: 100
   }
});

export default styles;