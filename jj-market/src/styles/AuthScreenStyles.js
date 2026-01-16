import { Platform } from "react-native";
import { ScaledSheet, moderateScale, verticalScale } from "react-native-size-matters";


const styles = ScaledSheet.create({
   content: {
      width: '100%',
      height: '100%',
      paddingHorizontal: '20@msr',
   },
   closeKeyboardBtn: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      zIndex: 1000
   },
   header: {
      width: '100%',
      alignItems: 'flex-end',
      marginTop: Platform.OS === 'ios' ? 0 : 36,
      justifyContent: 'space-between',
   },
   skipBtnTxt: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
   },
   title: {
      fontSize: '28@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   subtitle: {
      fontFamily: 'GeologicaLight',
      fontSize: '18@ms',
      color: '#1A1A1A'
   },
   field: {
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
   input: {
      fontSize: '18@ms',
      color: '#1A1A1A',
      width: '100%'
   },
   btn: {
      backgroundColor: '#B367E5',
      borderRadius: 8,
      justifyContent: 'center',
      alignContent: 'center',
      padding: moderateScale(13)
   },
   btnText: {
      fontSize: 20,
      color: '#FFF',
      fontFamily: 'GeologicaLight',
      textAlign: 'center'
   },
   agree: {
      textAlign: 'center',
      fontSize: '14@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   noAccount: {
      width: '100%',
      padding: 20,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      zIndex: 10,
      bottom: 0
   },
   noAccountTxt: {
      textAlign: 'center',
      fontSize: '14@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   codeFieldRoot: {
      paddingHorizontal: 32
   },
   cell: {
      width: 40,
      height: 50,
      lineHeight: 38,
      fontSize: 24,
      color: '#1A1A1A',
      borderBottomWidth: 4,
      borderBottomColor: 'rgba(221, 188, 246, 0.35)',
      textAlign: 'center',
      textAlignVertical: 'center'
   },
   focusCell: {
      borderBottomWidth: 4,
      borderBottomColor: 'rgba(221, 188, 246, 1)'
   },
   goBack: {
      backgroundColor: '#F6F6F6',
      borderRadius: 1009,
      justifyContent: 'center',
      alignItems: 'center',
      alignContent: 'center',
      height: '30@vs',
      width: '30@vs'
   }
});

export default styles;