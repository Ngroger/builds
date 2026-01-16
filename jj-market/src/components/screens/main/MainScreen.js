import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, SafeAreaView, ScrollView, Text, View } from 'react-native';
import styles from '../../../styles/main/MainScreenStyles';
import BottomTabs from '../../ui/BottomTabs';
import CardsContainer from '../../ui/CardsContainer';
import Navbar from '../../ui/Navbar';
import SalesSlider from '../../ui/SalesSlider';
import SearchBar from '../../ui/SearchBar';

function MainScreen() {
   const navigation = useNavigation();
   const [products, setProducts] = useState([]);
   const [filteredProducts, setFilteredProducts] = useState([]);
   const [isLoad, setIsLoad] = useState(false);
   const [search, onChangeSearch] = useState('');

   useEffect(() => {
      fetchProducts();
   }, [])

   const handleChangeSearch = (text) => {
      onChangeSearch(text);
   }

   useEffect(() => {
      if (search.trim() === '') {
         setFilteredProducts(products);
         return;
      }

      const lowerSearch = search.toLowerCase();

      const filtered = products.filter(product => {
         const title = product.info.title.toLowerCase();
         const category = product.info.category.toLowerCase();
         const seller = product.seller.shop_title.toLowerCase();
         return (
            title.includes(lowerSearch) ||
            category.includes(lowerSearch) ||
            seller.includes(lowerSearch)
         );
      });

      setFilteredProducts(filtered);
   }, [search, products]);

   
   const fetchProducts = async _ => {
      setIsLoad(true);

      try {
         const response = await fetch('https://jj-market.garcom.kz/api/v1/kz/products/', {
            method: 'GET',
            headers: {
               'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InRlc3RfZW1haWxfdjVAZ21haWwuY29tIiwiaWF0IjoxNzQ0NTQ0NTI1LCJleHAiOjE3NDUxNDkzMjV9.7odeGwppLsUYHEp-03g5ZTezmCJ8AUVCULymen5ZyLg'
            }
         });

         const responseJson = await response.json();

         if (responseJson.success) {
            setProducts(responseJson.products);
            setFilteredProducts(responseJson.products);
            setIsLoad(false);
         }
      } catch (error) {
         console.log('Fetch Products Error: ', error);
      } finally {
         setIsLoad(false);
      }
   }

   return (
      <SafeAreaView style={[styles.background, { flex: 1 }]}>
         <Navbar/>
         <SearchBar 
            onFilters={() => navigation.navigate('Filters')} 
            search={search} 
            onChangeSearch={handleChangeSearch} 
         />
         <ScrollView>
            <SalesSlider />

            {isLoad && (
               <View style={styles.loadContainer}>
                  <ActivityIndicator size='large' color='#B367E5' />
                  <Text style={styles.loadTxt}>Это может занять немного времени</Text>
               </View>
            )}
            {!isLoad && (
               <>
                  {filteredProducts.length > 0 && filteredProducts ? (
                     <CardsContainer data={filteredProducts} />
                  ) : (
                     <View style={[styles.loadContainer, { gap: 0 }]}>
                        <Text style={styles.loadTitleTxt}>Товаров не найдено</Text>
                        <Text style={styles.loadTxt}>Попробуйте ещё раз</Text>
                     </View>
                  )}
               </>
            )}

            <View style={{ marginBottom: 64 }} />
         </ScrollView>
         <BottomTabs />
         <StatusBar style='dark' />
      </SafeAreaView>
   );
}

export default MainScreen;
