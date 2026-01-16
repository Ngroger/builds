import { ScaledSheet, moderateScale } from "react-native-size-matters";
import { Platform } from "react-native";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.2)',
      position: 'absolute',
      zIndex: 100,
      paddingBottom: 0
   },
   container: {
      width: '100%',
      borderTopLeftRadius: moderateScale(12),
      paddingHorizontal: 20,
      paddingVertical: 25,
      backgroundColor: '#FFF',
      position: 'absolute',
      zIndex: 1000,
      bottom: 0
   },
   header: {
      width: '100%',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
   },
   title: {
      fontSize: '20@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   closeBtn: {
      width: 30,
      height: 30,
      backgroundColor: '#F6F6F6',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 1000
   },
   languageContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   language: {
      fontSize: '18@s',
      color: '#1A1A1A',
      fontFamily: 'Geologica',
      marginTop: 14
   },
   selector: {
      width: 24,
      height: 24,
      backgroundColor: '#F6F6F6',
      borderRadius: 100,
      justifyContent: 'center',
      alignItems: 'center'
   },
   dot: {
      width: 12,
      height: 12,
      backgroundColor: '#B367E5',
      borderRadius: 100
   },
});

export default styles;