import { Platform } from "react-native";
import { ScaledSheet, moderateScale, verticalScale } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: '#FFF',
      gap: 8
   },
   search: {
      width: '100%',
      paddingHorizontal: moderateScale(16),
      paddingVertical: Platform.select({
         ios: verticalScale(14),
         android: verticalScale(10),
      }),
      backgroundColor: '#F6F6F6',
      borderRadius: 8
   },
   searchInput: {
      fontSize: Platform.OS === 'android' ? '16@s' : '14@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   categories: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      flexWrap: 'wrap',
      marginBottom: 100
   },
   category: {
      width: '49%',

      backgroundColor: '#F6F6F6',
      borderRadius: 8,
      marginBottom: 8
   },
   image: {
      width: '100%',
      height: '150@vs',
      resizeMode: 'center'
   },
   titleTxt: {
      fontSize: '14@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   count: {
      fontSize: '14@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   categoryTitle: {
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      fontSize: '24@s'
   },
   content: {
      paddingHorizontal: 20,
      marginTop: 12,
      gap: 12
   },
   categoryBtn: {
      width: '100%',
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
   info: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4
   },
   categoryTxt: {
      fontSize: Platform.OS === 'android' ? '16@s' : '14@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   countTxt: {
      color: '#1A1A1A80',
      fontFamily: 'GeologicaLight',
      fontSize: Platform.OS === 'android' ? '16@s' : '14@s',
   },
   noItemsTitle: {
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium',
      fontSize: '20@ms',
      textAlign: 'center'
   },
   noItemsSubtitle: {
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
      fontSize: '16@ms',
      textAlign: 'center'
   },
});

export default styles;