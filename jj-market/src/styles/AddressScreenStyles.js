import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: '#FFF'
   },
   categoryTitle: {
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      fontSize: '24@s'
   },
   content: {
      flex: 1,
      paddingHorizontal: 20
   },
   noAddressContainer: {
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
   },
   noAddressTitle: {
      textAlign: 'center',
      fontSize: '24@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   noAddressSubtitle: {
      textAlign: 'center',
      fontSize: '18@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   addAddressBtn: {
      marginTop: 24,
      backgroundColor: '#B367E5',
      width: '100%',
      padding: 14,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center'
   },
   addAddressBtnTxt: {
      color: '#FFF',
      fontFamily: 'GeologicaLight',
      fontSize: '18@s'
   },
   addressContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 20
   },
   address: {
      width: '85%',
      fontSize: '18@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   selector: {
      width: 24,
      height: 24,
      borderRadius: 100,
      backgroundColor: '#F6F6F6',
      justifyContent: 'center',
      alignItems: 'center'
   },
   dot: {
      width: 12,
      height: 12,
      borderRadius: 100,
      backgroundColor: '#B367E5'
   }
});

export default styles;