import { ScaledSheet } from "react-native-size-matters";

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
   noSalesContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20
   },
   noSalesTitle: {
      textAlign: 'center',
      fontSize: '24@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium',
   },
   noSalesSubtitle: {
      textAlign: 'center',
      fontSize: '18@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   }
});

export default styles;