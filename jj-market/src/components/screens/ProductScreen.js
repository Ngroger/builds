import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View, Alert } from 'react-native';
import Swiper from 'react-native-swiper';
import styles from '../../styles/ProductScreenStyles';
import { addToCart } from '../../store/CartStorage'
import CurrencyStore from '../../store/CurrencyStore';
import { moderateScale } from 'react-native-size-matters';
import { useEffect, useState } from 'react';
import { getAuthToken } from '../../store/UserStorage';
import SizesModal from '../ui/modals/SizesModal';
import RateModal from '../ui/modals/RateModal';
import BulkModal from '../ui/modals/BulkModal';
import ProductDetailsModal from '../ui/modals/ProductDetailsModal';

function ProductScreen() {
   const navigation = useNavigation();
   const route = useRoute();
   const { data } = route.params;
   const [isShowSizes, setIsShowSizes] = useState(false);
   const [isShowRate, setIsShowRate] = useState(false);
   const [selectedSize, setSelectedSize] = useState(null);
   const [isShowBulk, setIsShowBulk] = useState(false);
   const [isFavourite, setIsFavourite] = useState(false);
   const [isShowDetails, setIsShowDetails] = useState(false);

   useEffect(() => {
      updateViewsCount();
      checkFavourite();
   }, []);

   const checkFavourite = async () => {
      try {
         const token = await getAuthToken();
         const response = await fetch(`https://jj-market.garcom.kz/api/v1/kz/products/favourite/${data.info.id}`, {
            method: 'GET',
            headers: {
               'Authorization': `Bearer ${token}`
            }
         });
         const json = await response.json();
         if (json.success && json.is_favourite) {
            setIsFavourite(true);
         }
      } catch (err) {
         console.log('Ошибка при проверке избранного:', err);
      }
   };

   const toggleFavourite = async () => {
      try {
         const token = await getAuthToken();
         const response = await fetch(`https://jj-market.garcom.kz/api/v1/kz/products/favourite/${data.info.id}`, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
               'Authorization': `Bearer ${token}`
            }
         });
         const json = await response.json();
         if (json.success) {
            setIsFavourite(!isFavourite);
         }
      } catch (err) {
         console.log('Ошибка при добавлении в избранное:', err);
      }
   };

   const updateViewsCount = async _ => {
      try {
         const token = await getAuthToken();
         if (!token) return;

         const response = await fetch(`https://jj-market.garcom.kz/api/v1/kz/products/views/${data.info.id}`, {
            method: 'GET',
            headers: {
               'Authorization': `Bearer ${token}`
            }
         });
         const responseJson = await response.json();

         console.log('response: ', responseJson);
      } catch (error) {
         console.log('Update Views Count Error: ', error);
      }
   }

   const exchangeCurrency = async (price) => {
      const amount = await CurrencyStore.convertPrice(price);
      return amount
   };

   const addCart = async _ => {
      if (!selectedSize) 
         Alert.alert('Предупреждение', 'Перед добавлением в корзину нужно выбрать размер');
      else await addToCart(data, selectedSize, 1);
   };

   const addCartBulk = async _ => {
      if (!selectedSize) 
         Alert.alert('Предупреждение', 'Перед добавлением в корзину нужно выбрать размер');
      else setIsShowBulk(true);
   };

   const toggleSelectSize = (size) => {
      if (selectedSize === size) 
         setSelectedSize(null);
      else setSelectedSize(size)
   };


   return (
      <>
         <SafeAreaView style={styles.background}>
            <ScrollView>
               <View style={styles.swiperWrapper}>
                  <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goBack}>
                     <MaterialIcons name="arrow-back-ios-new" size={moderateScale(24)} color="#FFF" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => toggleFavourite()} style={styles.favouriteBtn}>
                     <FontAwesome name="heart" size={moderateScale(20)} color={isFavourite ? '#B367E5' : '#FFF'} />
                  </TouchableOpacity>
                  <Swiper
                     loop
                     dotStyle={styles.dot}
                     activeDotStyle={styles.activeDot}
                     paginationStyle={{ bottom: 0 }}
                  >
                     {data.photos.map((image, index) => (
                        <View key={index} style={styles.image}>
                           <Image source={{ uri: `https://jj-market.garcom.kz/api/v1/kz/products/photo/${image}` }} style={styles.image} />
                           {data.details.sale > 0 && (
                              <View style={styles.saleContainer}>
                                 <Text style={styles.saleTxt}>{data.details.sale}</Text>
                              </View>
                           )}
                        </View>
                     ))}
                  </Swiper>
               </View>
               <View style={styles.content}>
                  <View style={styles.productHeader}>
                     <View style={styles.priceContainer}>
                        <Text style={styles.price}>{exchangeCurrency(data.info.price)}</Text>
                        {data.info.old_price > 0 && <Text style={styles.oldPrice}>{exchangeCurrency(data.info.old_price)}</Text>}
                     </View>
                     <Text style={[styles.status, { color: '#33CC38' }]}>В наличии</Text>
                  </View>
                  <Text style={styles.title}>
                     {data.info.title}
                  </Text>
                  <Text style={styles.category}>
                     {data.info.category} и {data.info.subcategory}
                  </Text>
                  <View style={styles.sizeContainer}>
                     {data.details.sizes.map((item, index) => (
                        <TouchableOpacity 
                           onPress={() => toggleSelectSize(item)} 
                           key={index} 
                           style={ item === selectedSize ? styles.activeSize : styles.size }
                        >
                           <Text
                              style={ item === selectedSize ? styles.activeSizeTxt : styles.sizeTxt }
                           >
                              {item}
                           </Text>
                        </TouchableOpacity>
                     ))}
                  </View>
                  <TouchableOpacity onPress={() => setIsShowSizes(true)} style={{ marginTop: 8 }}>
                     <Text style={styles.underlineBtnTxt}>Таблицы размеров</Text>
                  </TouchableOpacity>
                  <View style={styles.info}>
                     <TouchableOpacity onPress={() => setIsShowRate(true)} style={styles.infoContainer}>
                        <View>
                           <View style={styles.infoHeader}>
                              <FontAwesome name="star" size={moderateScale(20)} color="#FAE932" />
                              <Text style={styles.infoTitle}>{data.details.rate}</Text>
                           </View>
                           <Text style={styles.infoSubtitle}>{data.details.reviewsCount} оценки</Text>
                        </View>
                        <MaterialIcons name="arrow-forward-ios" size={moderateScale(14)} color="#1A1A1A" />
                     </TouchableOpacity>
                     <TouchableOpacity onPress={() => navigation.navigate('Reviews', { product_id: data.info.id })} style={styles.infoContainer}>
                        <View>
                           <View style={styles.infoHeader}>
                              <MaterialIcons name="comment" size={moderateScale(20)} color="#3D61F2" />
                              <Text style={styles.infoTitle}>{data.details.reviewsCount}</Text>
                           </View>
                           <Text style={styles.infoSubtitle}>Комментарии</Text>
                        </View>
                        <MaterialIcons name="arrow-forward-ios" size={moderateScale(14)} color="#1A1A1A" />
                     </TouchableOpacity>
                  </View>
                  <View style={styles.buttonsContainer}>
                     <TouchableOpacity onPress={() => addCart()} style={[styles.btn, { backgroundColor: '#B367E5' }]}>
                        <Text style={[styles.btnTxt, { color: '#FFF' }]}>В корзину</Text>
                     </TouchableOpacity>
                     <TouchableOpacity onPress={() => addCartBulk()} style={styles.btn}>
                        <Text style={[styles.btnTxt, { textAlign: 'center' }]}>Крупным оптом</Text>
                     </TouchableOpacity>
                  </View>
                  <View style={styles.additional}>
                     <Text style={[styles.additionTitle, { fontFamily: 'GeologicaMedium' }]}>Описание</Text>
                     <Text style={styles.additionalInfo}>
                        {data.info.description}
                     </Text>
                     <TouchableOpacity onPress={() => setIsShowDetails(true)}>
                        <Text style={styles.underlineBtnTxt}>Детали товара</Text>
                     </TouchableOpacity>
                  </View>
                  <View style={styles.additional}>
                     <Text style={[styles.additionTitle, { fontFamily: 'GeologicaMedium' }]}>Продавец</Text>
                     <View style={styles.additionalContainer}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                           <Text style={styles.additionalInfo}>{data.seller.shop_title}</Text>
                           <FontAwesome name="star" size={18} color="#FAE932" />
                           <Text style={styles.additionalInfo}>0.0</Text>
                        </View>
                        <MaterialIcons name="arrow-forward-ios" size={14} color="#1A1A1A" />
                     </View>
                  </View>
                  <View style={styles.additional}>
                     <Text style={[styles.additionTitle, { fontFamily: 'GeologicaMedium' }]}>Бренд</Text>
                     <View style={styles.additionalContainer}>
                        <Text style={styles.additionalInfo}>{data.details.brand}</Text>
                        <MaterialIcons name="arrow-forward-ios" size={14} color="#1A1A1A" />
                     </View>
                  </View>
               </View>
            </ScrollView>
            <StatusBar style='dark' />
         </SafeAreaView>
         <SizesModal
            modalVisible={isShowSizes}
            onClose={() => setIsShowSizes(false)}
            subcategory={data.info.subcategory}
         />
         <RateModal
            modalVisible={isShowRate}
            onClose={() => setIsShowRate(false)}
            product_id={data.info.id}
         />
         <BulkModal
            modalVisible={isShowBulk}
            onClose={() => setIsShowBulk(false)}
            data={data}
            size={selectedSize}
         />
         <ProductDetailsModal
            modalVisible={isShowDetails}
            onClose={() => setIsShowDetails(false)}
            product={data}
         />
      </>
   )
};

export default ProductScreen;