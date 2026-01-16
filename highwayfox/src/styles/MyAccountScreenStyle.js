import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: '#FFF',
   },
   navbar: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      paddingVertical: '36@msr',
      paddingHorizontal: '36@msr',
      position: 'absolute',
      zIndex: 100,
      justifyContent: 'center',
   },
   menuIconContainer: {
      position: 'absolute',
      left: '5%', // Отступ слева на 5% ширины родительского контейнера
   },
   title: {
      fontSize: '18@s',
      color: '#412300',
      textAlign: 'center',
   },
   balanceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6
   },
   balanceTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: '#382C8F'
   },
   buttonContainer: {
      width: '100%',
      padding: 24,
      position: 'absolute',
      zIndex: 10,
      bottom: 0
   },
   button: {
      width: '100%',
      borderRadius: 24,
      padding: '18@s',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#FF8800',
      marginTop: '20@msr',
      marginTop: '60@msr',
   },
   buttonTxt: {
      color: '#FFF',
      fontSize: '18@s'
   },
   description: {
      fontSize: '14@s',
      color: '#412300',
      fontFamily: '300',
      textAlign: 'center',
      marginTop: 6,
      textDecorationLine: 'underline'
   }
});

export default styles;