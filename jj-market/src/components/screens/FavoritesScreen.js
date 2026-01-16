import { MaterialIcons, AntDesign, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Platform, SafeAreaView, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import styles from '../../styles/FavoritesScreenStyles';
import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import LoadModal from '../ui/modals/LoadModal';
import CardsContainer from '../ui/CardsContainer';
import { getAuthToken } from '../../store/UserStorage';

function FavoritesScreen() {
   const navigation = useNavigation();
   const [isLoad, setIsLoad] = useState(false);
   const [favourites, setFavourites] = useState([]);

   const fetchFavourites = async () => {
      try {
         setIsLoad(true);
         const token = await getAuthToken();
         const res = await fetch('https://jj-market.garcom.kz/api/v1/kz/products/favourites/list', {
            headers: {
               Authorization: `Bearer ${token}`
            }
         });
         const json = await res.json();
         if (json.success && Array.isArray(json.favourites)) {
            setFavourites(json.favourites);
         }
      } catch (err) {
         console.error('Ошибка при получении избранного:', err);
      } finally {
         setIsLoad(false);
      }
   };

   useEffect(() => {
      fetchFavourites();
   }, []);

   return (
      <SafeAreaView style={styles.background}>
         <View
            style={{ paddingHorizontal: 20, marginTop: Platform.OS === 'android' && 32, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
         >
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
               <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
               <View>
                  <Text style={styles.title}>Избранное</Text>
                  <Text style={styles.count}>{favourites.length} товаров</Text>
               </View>
            </TouchableOpacity>
            {/* <TouchableOpacity>
               <AntDesign name="search1" size={24} color="#1A1A1A" />
            </TouchableOpacity> */}
         </View>
         <View style={styles.content}>
            {/* <View style={[styles.tabs, { paddingHorizontal: 20 }]}>
               <TouchableOpacity style={styles.tab}>
                  <Ionicons name="swap-vertical" size={24} color="#1A1A1A" />
                  <Text style={styles.tabTxt}>Популярное</Text>
               </TouchableOpacity>

               <TouchableOpacity style={styles.tab}>
                  <AntDesign name="filter" size={24} color="#1A1A1A" />
                  <Text style={styles.tabTxt}>Фильтры</Text>
               </TouchableOpacity>
            </View> */}

            {favourites.length > 0 ? (
               <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
                  <CardsContainer data={favourites} />
               </ScrollView>
            ) : (
               <View style={styles.noItems}>
                  <Text style={styles.noItemsTitle}>
                     У Вас нет избранных товаров
                  </Text>
                  <Text style={styles.noItemsSubtitle}>
                     Здесь будет отображаться список избранных товаров
                  </Text>
               </View>
            )}
         </View>
         <StatusBar style='dark'/>
         <LoadModal modalVisible={isLoad}/>
      </SafeAreaView>
   );
};

export default FavoritesScreen;
