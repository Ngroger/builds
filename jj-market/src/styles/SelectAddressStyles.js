import { ScaledSheet, moderateScale, verticalScale } from "react-native-size-matters";
import { Platform } from "react-native";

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
   mapContainer: {
      position: 'relative',
      flex: 1,
      width: '100%'
   },
   map: {
      flex: 1
   },
   container: {
      width: '100%',
      padding: 20,
      paddingVertical: 25
   },
   field: {
      width: '100%',
      paddingHorizontal: moderateScale(16),
      paddingVertical: Platform.select({
         ios: verticalScale(14),
         android: verticalScale(10),
      }),
      borderRadius: moderateScale(8),
      backgroundColor: '#F6F6F6',
      marginTop: 20
   },
   input: {
      fontSize: '16@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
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
      fontSize: '18@s',
      color: '#FFF',
      fontFamily: 'GeologicaLight'
   },
   closeKeyboardBtn: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      zIndex: 1000
   },
   toolsContainer: {
      position: 'absolute',
      zIndex: 100,
      right: 20,
      bottom: 30
   },
   toolBtn: {
      width: 50,
      height: 50,
      borderRadius: moderateScale(8),
      backgroundColor: '#FFF',
      shadowColor: "#000",
      shadowOffset: {
         width: 0,
         height: 1,
      },
      shadowOpacity: 0.18,
      shadowRadius: 1.00,

      elevation: 1,
      justifyContent: 'center',
      alignItems: 'center'
   },
   fieldsContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   smallField: {
      width: '23%',
   },
   smallInput: {
      fontSize: '14@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
            paddingVertical: Platform.select({
         ios: '12@msr',
         android: '8@msr'
      })
   },
   line: {
      width: '100%',
      height: 6,
      borderRadius: 1000,
      backgroundColor: '#F6F6F6'
   },
   btnContainer: {
      position: 'absolute',
      zIndex: 100,
      bottom: 0,
      width: '100%',
      padding: 20
   },
   modalBackground: {
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.2)', 
      position: 'absolute',
      zIndex: 10
   },
   modalContainer: {
      width: '100%',
      height: '75%',
      position: 'absolute',
      zIndex: 100,
      bottom: 0,
      padding: 20,
      paddingVertical: 25,
      backgroundColor: '#FFF',
      borderTopLeftRadius: moderateScale(12),
      borderTopRightRadius: moderateScale(12)
   },
   modalHeader: {
      width: '100%',
      alignItems: 'flex-end'
   },
   modalCloseBtn: {
      width: 30,
      height: 30,
      borderRadius: 100,
      backgroundColor: '#F6F6F6',
      justifyContent: 'center',
      alignItems: 'center'
   },
   modalContent: {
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
      fontSize: '30@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium',
      textAlign: 'center'
   },
   successSubtitle: {
      fontSize: '18@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
      textAlign: 'center'
   }
});

export default styles;