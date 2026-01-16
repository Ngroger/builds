import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Platform, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/SalesScreenStyles';

function SalesScreen() {
   const navigation = useNavigation();

   return (
      <SafeAreaView style={styles.background}>
         <View
            style={{ paddingHorizontal: 20, marginTop: Platform.OS === 'android' && 32 }}
         >
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
               <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
               <Text style={styles.title}>Акции</Text>
            </TouchableOpacity>
         </View>
         <View style={styles.noSalesContainer}>
            <Text style={styles.noSalesTitle}>
               Акционные предложения появятся здесь
            </Text>
            <Text style={styles.noSalesSubtitle}>
               Здесь будут уведомления о выгодных предложениях и скидках
            </Text>
         </View>
      </SafeAreaView>
   )
};

export default SalesScreen;