import { moderateScale, ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   closeBtn: {
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      position: 'absolute',
      zIndex: 100
   },
   container: {
      width: '100%',
      padding: 20,
      backgroundColor: '#FFF',
      position: 'absolute',
      zIndex: 1000,
      bottom: 0,
      borderTopLeftRadius: moderateScale(12),
      borderTopRightRadius: moderateScale(12)
   },
   header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%'
   },
   title: {
      fontSize: '24@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   closeIconBtn: {
      width: '24@vs',
      height: '24@vs',
      backgroundColor: '#F6F6F6',
      borderRadius: 100,
      justifyContent: 'center',
      alignItems: 'center'
   },
   rateContainer: {
      paddingVertical: 6,
      gap: 4
   },
   rateHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6
   },
   progressContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 24
   },
   progressBar: {
      flex: 1,
      borderRadius: 100,
      height: '4@vs',
      backgroundColor: '#F6F6F6'
   },
   progress: {
      height: '100%',
      backgroundColor: '#B367E5',
      borderRadius: 100
   },
   count: {
      fontSize: '18@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   }
});

export default styles;