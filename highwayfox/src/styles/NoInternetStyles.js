import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      padding: 24,
      backgroundColor: '#FFF',
      justifyContent: 'center',
      alignItems: 'center'
   },
   title: {
      fontSize: '20@s',
      color: '#2E2571',
      fontWeight: '500',
      textAlign: 'center'
   },
   subtitle: {
      fontSize: '16@s',
      color: '#2E2571',
      fontWeight: '400',
      textAlign: 'center'
   }
});

export default styles;