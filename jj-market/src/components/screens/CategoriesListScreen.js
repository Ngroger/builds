import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Platform, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/main/CategoriesScreenStyles';

function CategoriesListScreen() {
   const navigation = useNavigation();
   const route = useRoute();
   const { title, subcategories } = route.params;

   return (
      <SafeAreaView style={styles.background}>
         <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ paddingHorizontal: 20, gap: 12, flexDirection: 'row', alignItems: 'center', marginTop: Platform.OS === 'android' && 32 }}
         >
            <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
            <Text style={styles.categoryTitle}>{title}</Text>
         </TouchableOpacity>
         <View style={styles.content}>
            { subcategories.map((item, index) => (
               <TouchableOpacity key={index} style={styles.categoryBtn}>
                  <View style={styles.info}>
                     <Text style={styles.categoryTxt}>{item.title}</Text>
                     <Text style={styles.countTxt}>({item.count})</Text>
                  </View>
                  <MaterialIcons name="arrow-forward-ios" size={16} color="#1A1A1A" />
               </TouchableOpacity>
            )) }
         </View>
      </SafeAreaView>
   )
};

export default CategoriesListScreen;