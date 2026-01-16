import { Platform } from "react-native";
import { ScaledSheet, moderateScale, verticalScale } from "react-native-size-matters";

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
   clearButtonTxt: {
      fontFamily: 'GeologicaLight',
      color: '#1A1A1A',
      fontSize: '16@s'
   },
   content: {
      flex: 1,
      gap: 16,
      marginTop: 12,
      paddingHorizontal: 20
   },
   sortContainer: {
      paddingHorizontal: moderateScale(16),
      paddingVertical: Platform.select({
         ios: verticalScale(14),
         android: verticalScale(10),
      }),
      backgroundColor: '#F6F6F6',
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   sortTxt: {
      color: '#1A1A1A',
      fontSize: '16@s',
      fontFamily: 'GeologicaLight'
   },
   saleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      justifyContent: 'space-between'
   },
   saleTxt: {
      fontSize: '18@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   saleSwitch: {
      width: 64,
      padding: 4,
      backgroundColor: '#F6F6F6',
      borderRadius: 100
   },
   dotSwith: {
      width: 28,
      height: 28,
      borderRadius: 100,
      backgroundColor: '#FFF'
   },
   priceTxt: {
      fontSize: '18@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium',
      marginBottom: 12,
   },
   priceText: {
      backgroundColor: '#F6F6F6',
      padding: 12,
      borderRadius: 8,
      flex: 1,
      fontSize: '18@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
   },
   multiSelector: {
      gap: 8
   },
   selectorTitle: {
      fontSize: '18@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   multiSelector: {
      marginTop: 24,
   },
   selectorTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: '#1A1A1A',
      marginBottom: 12,
   },
   selectorContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
   },
   selectorBtn: {
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 8,
      backgroundColor: '#F6F6F6',
   },
   selectorTxt: {
      fontSize: 16,
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },

});

export default styles;