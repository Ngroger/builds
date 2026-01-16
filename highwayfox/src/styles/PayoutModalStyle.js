import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      zIndex: 10
   },
   goBackBtn: {
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.15)',
      position: 'absolute',
      zIndex: 11
   },
   container: {
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      zIndex: 12
   },
   content: {
      position: 'absolute',
      zIndex: 13,
      backgroundColor: '#FFF',
      borderRadius: 48,
      padding: 16,
      width: '85%',
   },
   title: {
      fontSize: 20,
      color: '#412300',
      textAlign: 'center'
   },
   inputField: {
      width: '100%',
      borderRadius: 100,
      backgroundColor: '#FFF',
      padding: 16,
      borderWidth: 0.5,
      borderColor: '#E7E6ED',
      marginTop: 20,
      shadowColor: "#C5C5C5",
      shadowOffset: {
         width: 0,
         height: 1,
      },
      shadowOpacity: 0.18,
      shadowRadius: 1.00,

      elevation: 6,
      paddingHorizontal: 24
   },
   input: {
      color: '#ABA9B9',
      width: '100%',
      fontSize: 20
   },
   dropMenu: {
      gap: 10,
      borderTopWidth: 0.5,
      borderTopColor: '#000',
      paddingTop: 10,
      maxHeight: 150
   },
   card: {
      color: '#ABA9B9',
      fontSize: 20
   },
   load: {
      fontSize: '16@s',
      color: '#ABA9B9',
   },
   button: {
      width: '100%',
      borderRadius: 24,
      padding: '18@s',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#FF8800',
   },
   buttonTxt: {
      color: '#FFF',
      fontSize: '18@s'
   },
   error: {
      fontSize: '16@s',
      color: '#FF0000',
      textAlign: 'center',
      marginVertical: 4,
      fontWeight: '300'
   }
});

export default styles;