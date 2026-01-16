import { Text, SafeAreaView, Image } from 'react-native';
import createStyles from '../../styles/NoInternetScreenStyles';
import { useTheme } from '../../theme/ThemeProvider';

function NoInternet() {
   const { colors, dark } = useTheme();
   const styles = createStyles(colors);
   
   console.log('colors: ', colors);
   console.log('dark: ', dark);

   return (
      <SafeAreaView style={styles.background}>
         <Image style={styles.icon} source={require('../../images/icons/wifi.png')}/>
         <Text style={styles.title}>Нет подключения к интернету</Text>
         <Text style={styles.subtitle}>Пожалуйста проверьте соединение к интернету и повторите попытку снова</Text>
      </SafeAreaView>
   )
};

export default NoInternet;