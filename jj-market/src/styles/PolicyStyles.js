import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.25)'
   },
   container: {
      width: '100%',
      height: '75%',
      position: 'absolute',
      zIndex: 10,
      bottom: 0,
      backgroundColor: '#FFF',
      borderTopRightRadius: 12,
      borderTopLeftRadius: 12
   },
   header: {
      padding: 20,
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   title: {
      fontSize: '20@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   closeBtn: {
      backgroundColor: '#F6F6F6',
      borderRadius: 100,
      justifyContent: 'center',
      alignItems: 'center',
      height: 30,
      width: 30
   },
   policyTxt: {
      fontSize: '16@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   }
});

export default styles;