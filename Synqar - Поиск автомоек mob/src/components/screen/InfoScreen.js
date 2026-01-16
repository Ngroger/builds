import { MaterialIcons, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import createStyles from '../../styles/InfoScreenStyle';
import { useTheme } from '../../theme/ThemeProvider';

function InfoScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <SafeAreaView>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
          <SimpleLineIcons name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>Профиль</Text>
          <Text style={styles.subtitle}>Справка</Text>
        </View>
      </View>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.navigate("PrivacyPolicy")} style={[styles.button, { backgroundColor: colors.card }]}>
          <Text style={[styles.buttonText, { color: colors.text }]}>Политика конфиденциальности</Text>
          <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("PublicOffer")} style={[styles.button, { backgroundColor: colors.card }]}>
          <Text style={[styles.buttonText, { color: colors.text }]}>Публичная оферта</Text>
          <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("PaymentsTerms")} style={[styles.button, { backgroundColor: colors.card }]}>
          <Text style={[styles.buttonText, { color: colors.text }]}>Условие оплаты</Text>
          <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("ReturnPolicy")} style={[styles.button, { backgroundColor: colors.card }]}>
          <Text style={[styles.buttonText, { color: colors.text }]}>Политика возврата</Text>
          <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  )
};

export default InfoScreen;