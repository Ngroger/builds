import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Platform, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/HistoryScreenStyles';

function HistoryScreen() {
   const navigation = useNavigation();

   return (
      <SafeAreaView style={styles.background}>
         <View
            style={{ paddingHorizontal: 20, marginTop: Platform.OS === 'android' && 32 }}
         >
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
               <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
               <Text style={styles.title}>История покупок</Text>
            </TouchableOpacity>
         </View>
         <View style={styles.content}>
            <View style={styles.noItems}>
               <View>
                  <Text style={styles.noItemsTitle}>
                     Вы пока ничего не купили
                  </Text>
                  <Text style={styles.noItemsSubtitle}>
                     Все оформленные заказы будут отображаться в этом разделе
                  </Text>
               </View>
               <TouchableOpacity onPress={() => navigation.navigate('Main')} style={styles.btn}>
                  <Text style={styles.btnTxt}>Искать товары</Text>
               </TouchableOpacity>
            </View>
         </View>
      </SafeAreaView>
   )
};

export default HistoryScreen;