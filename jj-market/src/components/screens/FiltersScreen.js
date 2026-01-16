import { MaterialIcons } from '@expo/vector-icons';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Dimensions, Platform, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/FiltersScreenStyles';

function FiltersScreen() {
   const navigation = useNavigation();
   const [isSale, setIsSale] = useState(false);
   const [priceRange, setPriceRange] = useState([11700, 320700]);
   const screenWidth = Dimensions.get('window').width;
   const [selectedBrands, setSelectedBrands] = useState([]);
   const brands = ['Zara', 'H&M', 'Nike', 'Adidas', 'Tommy Hilfiger', 'Levi’s', 'Uniqlo', 'Mango', 'Puma', 'Columbia'];
   const colors = ['Белый', 'Cерый']

   const toggleBrand = (brand) => {
      setSelectedBrands(prev =>
         prev.includes(brand)
            ? prev.filter(b => b !== brand)
            : [...prev, brand]
      );
   };

   return (
      <SafeAreaView style={styles.background}>
         <View
            style={{ paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Platform.OS === 'android' && 32 }}
         >
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
               <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
               <Text style={styles.title}>Фильтры</Text>
            </TouchableOpacity>
            <TouchableOpacity>
               <Text style={styles.clearButtonTxt}>
                  Очистить
               </Text>
            </TouchableOpacity>
         </View>
         <View style={styles.content}>
            <TouchableOpacity style={styles.sortContainer}>
               <Text style={styles.sortTxt}>Настроить сортировку</Text>
               <MaterialIcons name="arrow-forward-ios" size={16} color="#1A1A1A" />
            </TouchableOpacity>

            <View style={styles.saleContainer}>
               <Text style={styles.saleTxt}>Товары со скидкой</Text>
               <TouchableOpacity onPress={() => setIsSale(!isSale)} style={[styles.saleSwitch, { alignItems: isSale ? 'flex-end' : 'flex-start', backgroundColor: isSale ? '#B367E520' : '#F6F6F6' }]}>
                  <View style={[styles.dotSwith, { backgroundColor: isSale ? '#B367E5' : '#FFF' }]} />
               </TouchableOpacity>
            </View>
            <View>
               <Text style={styles.priceTxt}>Цена</Text>
               <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, gap: 6 }}>
                  <Text style={styles.priceText}>от {priceRange[0].toLocaleString()}₸</Text>
                  <Text style={styles.priceText}>до {priceRange[1].toLocaleString()}₸</Text>
               </View>
               <MultiSlider
                  values={[priceRange[0], priceRange[1]]}
                  sliderLength={screenWidth - 40}
                  onValuesChange={setPriceRange}
                  min={0}
                  max={500000}
                  step={1000}
                  selectedStyle={{ backgroundColor: '#B367E5' }}
                  unselectedStyle={{ backgroundColor: '#ECDAFA' }}
                  customMarker={() => (
                     <View style={{
                        width: 28,
                        height: 28,
                        borderRadius: 14,
                        backgroundColor: '#B367E5',
                     }} />
                  )}
               />
            </View>
            <View style={styles.multiSelector}>
               <Text style={styles.selectorTitle}>Бренд</Text>
               <View style={styles.selectorContainer}>
                  {brands.map((item, index) => {
                     const isSelected = selectedBrands.includes(item);
                     return (
                     <TouchableOpacity
                        key={index}
                        onPress={() => toggleBrand(item)}
                        style={[
                           styles.selectorBtn,
                           isSelected && { backgroundColor: '#EBD6FF' } // фиолетовый фон при выборе
                        ]}
                     >
                        <Text
                           style={[
                           styles.selectorTxt,
                           isSelected && { color: '#B367E5', fontWeight: '600' }
                           ]}
                        >
                           {item}
                        </Text>
                     </TouchableOpacity>
                     );
                  })}
               </View>
            </View>
         </View>
      </SafeAreaView>
   )
};

export default FiltersScreen;