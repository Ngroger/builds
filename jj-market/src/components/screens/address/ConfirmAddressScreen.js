import { View, Text, SafeAreaView, Platform, TouchableOpacity, TextInput, Keyboard, Animated, Easing } from 'react-native';
import styles from '../../../styles/SelectAddressStyles';
import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { s } from 'react-native-size-matters';
import { useState, useRef, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getAuthToken } from '../../../store/UserStorage';
import SuccessAddress from '../../ui/modals/SuccessAddress';

function ConfirmAddressScreen() {
   const navigation = useNavigation();
   const route = useRoute();
   const { address } = route.params;
   const insets = useSafeAreaInsets();
   const [isLoad, setIsLoad] = useState(false);
   const [isSuccess, setIsSuccess] = useState(false);
   const keyboardHeight = useRef(new Animated.Value(0)).current;
   const [data, onChangeData] = useState({
      address: address || '',
      apartment: '',
      entrance: '',
      intercom: '',
      floor: ''
   });

   const [isBlurField, setIsBlurField] = useState({
      apartment: false,
      entrance: false,
      intercom: false,
      floor: false
   });

   const fields = [
      { key: 'apartment', placeholder: 'Квартира' },
      { key: 'entrance', placeholder: 'Подъезд' },
      { key: 'intercom', placeholder: 'Домофон' },
      { key: 'floor', placeholder: 'Этаж' }
   ];

   useEffect(() => {
      const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
         Animated.timing(keyboardHeight, {
               toValue: e.endCoordinates.height,
               duration: 10,
               useNativeDriver: false,
               easing: Easing.out(Easing.poly(5))
         }).start();
      });
      const hideSub = Keyboard.addListener('keyboardDidHide', () => {
         Animated.timing(keyboardHeight, {
               toValue: 0,
               duration: 10,
               useNativeDriver: false,
               easing: Easing.out(Easing.poly(5))
         }).start();
      });

      return () => {
         showSub.remove();
         hideSub.remove();
      };
   }, []);

   const handleChangeData = (name, value) => {
      onChangeData(prevData => ({
         ...prevData,
         [name]: value
      }))
   };

   const handleFocus = (name) => {
      setIsBlurField(prev => ({ ...prev, [name]: true }));
   };

   const handleBlur = (name, value) => {
      if (!value) {
         setIsBlurField(prev => ({ ...prev, [name]: false }));
      }
   };

   const generateCustomAddress = () => {
      const { address, apartment, entrance, intercom, floor } = data;

      const parts = [address];

      if (apartment) parts.push(`кв. ${apartment}`);
      if (entrance) parts.push(`подъезд ${entrance}`);
      if (floor) parts.push(`эт. ${floor}`);
      if (intercom) parts.push(`домофон ${intercom}`);

      return parts.join(', ');
   };

   const saveAddress = async _ => {
      try {
         const token = await getAuthToken();
         if (!token) return

         const customAddress = generateCustomAddress();
         const response = await fetch('https://jj-market.garcom.kz/api/v1/ru/user/address', {
            method: 'POST',
            headers: {
               'Authorization': `Bearer ${token}`,
               'Content-Type': 'application/json'
            },
            body: JSON.stringify({
               address: customAddress
            })
         });

         const responseJson = await response.json();
         console.log("responseJson: ", responseJson);

         if (responseJson.success) {
            setIsLoad(false)
            setIsSuccess(true)
         } else {
            setIsLoad(false)
         };
      } catch (error) {
         console.log('Save Address Error: ', error);
      } finally {
         setIsLoad(false)
      };
   };

   const isDisabled = isLoad || Object.values(data).some((val) => !val?.trim());

   return (
      <SafeAreaView style={styles.background}>
         <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ paddingHorizontal: 20, gap: 12, flexDirection: 'row', alignItems: 'center', marginTop: Platform.OS === 'android' && 32, marginBottom: 12 }}
         >
            <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
            <Text style={styles.title}>Уточнение адреса</Text>
         </TouchableOpacity>
         <View style={[styles.container, { paddingVertical: 20 }]}>
            <Text style={[styles.title, { fontSize: s(18) }]}>Город, улица, дом</Text>
            <View style={styles.field}>
               <TextInput
                  style={styles.input}
                  placeholder='Введите адрес'
                  value={data.address}
                  onChangeText={(text) => handleChangeData('address', text)}
               />
            </View>
            <Text style={[styles.title, { fontSize: s(18), marginTop: 16 }]}>Детали адреса</Text>
            <View style={styles.fieldsContainer}>
               {fields.map(({ key, placeholder }) => (
                  <View key={key} style={styles.smallField}>
                     <TextInput
                        style={styles.smallInput}
                        placeholder={placeholder}
                        placeholderTextColor="#1A1A1A"
                        value={data[key]}
                        onChangeText={(text) => handleChangeData(key, text)}
                        onFocus={() => handleFocus(key)}
                        onBlur={() => handleBlur(key)}
                     />
                     <View
                        style={[
                           styles.line,
                           { backgroundColor: isBlurField[key] ? '#B367E5' : '#F6F6F6' }
                        ]}
                     />
                  </View>
               ))}
            </View>
         </View>
         <Animated.View style={[styles.btnContainer, { bottom: keyboardHeight }]}>
            <TouchableOpacity 
               disabled={isDisabled}
               onPress={() => saveAddress()} 
               style={
                  isDisabled ? 
                  [styles.nextBtn, { marginBottom: insets.bottom, opacity: 0.5 }] :
                  [styles.nextBtn, { marginBottom: insets.bottom }]
            }
            >
               <Text style={styles.nextBtnTxt}>Сохранить адрес</Text>
            </TouchableOpacity>
         </Animated.View>
         <StatusBar style='dark'/>
         <SuccessAddress modalVisible={isSuccess} onClose={() => setIsSuccess(false)}/>
      </SafeAreaView>
   )
};

export default ConfirmAddressScreen;