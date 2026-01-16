import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/InfoScreenStyle';

function InfoScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.background}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navbar}>
        <TouchableOpacity style={styles.menuIconContainer} onPress={() => navigation.goBack()}>
          <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
        </TouchableOpacity>
        <Text style={styles.title}>Справка</Text>
      </TouchableOpacity>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.navigate("PrivatePolicy")} style={styles.button}>
          <Text style={styles.buttonText}>Политика конфиденциальности</Text>
          <SimpleLineIcons name="arrow-right" size={16} color="#412300" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("PublicOffer")} style={styles.button}>
          <Text style={styles.buttonText}>Публичная оферта</Text>
          <SimpleLineIcons name="arrow-right" size={16} color="#412300" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("PaymentTerms")} style={styles.button}>
          <Text style={styles.buttonText}>Условие оплаты</Text>
          <SimpleLineIcons name="arrow-right" size={16} color="#412300" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("ReturnPolicy")} style={styles.button}>
          <Text style={styles.buttonText}>Политика возврата</Text>
          <SimpleLineIcons name="arrow-right" size={16} color="#412300" />
        </TouchableOpacity>
      </View>
      <StatusBar translucent={true} backgroundColor='transparent' />
    </SafeAreaView>
  )
};

export default InfoScreen;