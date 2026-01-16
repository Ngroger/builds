import { SafeAreaView, Text } from 'react-native';
import styles from '../../styles/NoInternetStyles';

function NoInternetScreen() {
   return (
      <SafeAreaView style={styles.background}>
         <Text style={styles.title}>Нет подключения к интернету</Text>
         <Text style={styles.subtitle}>Вы не подключены к интернету. Повторите попытку позже</Text>
      </SafeAreaView>
   )
};

export default NoInternetScreen;