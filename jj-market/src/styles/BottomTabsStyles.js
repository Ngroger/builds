import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   container: {
      width: '100%',
      padding: 12,
      paddingHorizontal: 20,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'absolute',
      zIndex: 10,
      bottom: 0,
      backgroundColor: '#FFF'
   },
   tab: {
      justifyContent: 'center',
      alignItems: 'center',
   },
   title: {
      fontSize: '14@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   }
});

export default styles;