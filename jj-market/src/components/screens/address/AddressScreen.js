import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Platform, SafeAreaView, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import styles from '../../../styles/AddressScreenStyles';
import { useCallback, useState } from 'react';
import { getAuthToken } from '../../../store/UserStorage';
import LoadModal from '../../ui/modals/LoadModal';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function AddressScreen() {
   const navigation = useNavigation();
   const [isLoad, setIsLoad] = useState(false);
   const [addresses, setAddresses] = useState([]);
   const [token, setToken] = useState(null);
   const insets = useSafeAreaInsets();

   useFocusEffect(
      useCallback(() => {
         fetchAddresses();
      }, [])
   )

   const fetchAddresses = async _ => {
      try {
         setIsLoad(true)
         const access_token = await getAuthToken();
         if (!access_token) return;

         setToken(access_token);
         const response = await fetch('https://jj-market.garcom.kz/api/v1/ru/user/address', {
            method: 'GET',
            headers: {
               'Authorization': `Bearer ${access_token}`
            }
         });

         const responseJson = await response.json();

         if (responseJson.success) {
            setAddresses(responseJson.addresses);
            setIsLoad(false)
         }
      } catch (error) {
         console.log('Fetch Addresses Error: ', error);
      } finally {
         setIsLoad(false);
      }
   };

   const updateAddress = async (address) => {
      try {
         const response = await fetch('https://jj-market.garcom.kz/api/v1/ru/user/address', {
            method: 'POST',
            headers: {
               'Authorization': `Bearer ${token}`,
               'Content-Type': 'application/json'
            },
            body: JSON.stringify({
               address: address
            })
         });

         const responseJson = await response.json();

         if (responseJson.success) {
            fetchAddresses();
         }
      } catch (error) {
         console.log('Save Address Error: ', error);
      }
   }

   return (
      <SafeAreaView style={styles.background}>
         <TouchableOpacity
            onPress={() => navigation.navigate('Main')}
            style={{ paddingHorizontal: 20, gap: 12, flexDirection: 'row', alignItems: 'center', marginTop: Platform.OS === 'android' && 32 }}
         >
            <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
            <Text style={styles.categoryTitle}>Ваши адреса</Text>
         </TouchableOpacity>
         { addresses && addresses.length > 0 ? (
            <>
               <ScrollView contentContainerStyle={{ paddingBottom: 120 }} style={[styles.content, { marginTop: 20 }]}>
                  { addresses.map((item, index) => (
                     <View key={index} style={styles.addressContainer}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                           <FontAwesome5 name="map-marker-alt" size={24} color="black" />
                           <Text style={styles.address}>{item.address}</Text>
                        </View>
                        <TouchableOpacity 
                           disabled={item.is_active === 1}
                           onPress={() => updateAddress(item.address)}
                           style={
                              item.is_active === 1 ?
                                 [styles.selector, { backgroundColor: '#ECDAFA' }] : 
                                 [styles.selector, { backgroundColor: '#F6F6F6' }]
                           }
                        >
                           { item.is_active === 1 && <View style={styles.dot}/> }
                        </TouchableOpacity>
                     </View>
                  )) }
               </ScrollView>
               <View style={{ padding: 20, marginBottom: insets.bottom }}>
                  <TouchableOpacity 
                     onPress={() => navigation.navigate('SelectAddress')} style={styles.addAddressBtn}>
                     <Text style={styles.addAddressBtnTxt}>Добавить адрес</Text>
                  </TouchableOpacity>
               </View>
            </>
         ) : (
            <View style={styles.content}>
               <View style={styles.noAddressContainer}>
                  <Text style={styles.noAddressTitle}>Пока нет сохраненных адресов</Text>
                  <Text style={styles.noAddressSubtitle}>Пока нет сохраненных адресов</Text>
                  <TouchableOpacity onPress={() => navigation.navigate('SelectAddress')} style={styles.addAddressBtn}>
                     <Text style={styles.addAddressBtnTxt}>Добавить адрес</Text>
                  </TouchableOpacity>
               </View>
            </View>
         ) }
         <LoadModal modalVisible={isLoad}/>
         <StatusBar style='dark'/>
      </SafeAreaView>
   )
};

export default AddressScreen;