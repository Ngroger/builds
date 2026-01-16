import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.2)'
   },
   container: {
      padding: 20,
      backgroundColor: '#FFF',
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      position: 'absolute',
      zIndex: 10,
      bottom: 0,
      width: '100%',
      gap: 12
   },
   header: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   title: {
      fontSize: '24@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   btn: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 14,
      borderRadius: 8
   },
   btnTxt: {
      fontSize: '16@s',
      fontFamily: 'GeologicaLight'
   }
});

export default styles;