import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: '#FFF',
      gap: 8
   },
   header: {
      width: '100%',
      paddingHorizontal: 20,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: Platform.OS === 'android' && 32
   },
   title: {
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      fontSize: '24@ms'
   },
   statsContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 8,
      borderBottomColor: '#F6F6F6',
      borderBottomWidth: 4,
   },
   rate: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6
   },
   rateTxt: {
      fontSize: '20@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   stat: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   reviewHeader: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   reviewContainer: {
      gap: 8,
      borderBottomColor: '#F6F6F6',
      borderBottomWidth: 4,
      paddingVertical: 6,
      marginBottom: 16
   },
   stars: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4
   },
   profile: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8
   },
   date: {
      fontSize: '18@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   image: {
      width: 42,
      height: 42,
      backgroundColor: '#F6F6F6',
      borderRadius: 8,
   },
   fullname: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   comment: {
      fontSize: '14@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
      width: '100%'
   },
   noDataTitle: {
      fontSize: '18@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium',
      textAlign: 'center'
   },
   noDataSubtitle: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
      textAlign: 'center'
   }
});

export default styles;