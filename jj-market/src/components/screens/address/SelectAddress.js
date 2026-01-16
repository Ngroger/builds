import { 
   View, 
   Text, 
   SafeAreaView, 
   TouchableOpacity, 
   Platform, 
   TextInput, 
   Animated,
   Easing, 
   Keyboard,
   TouchableWithoutFeedback
} from 'react-native';
import styles from '../../../styles/SelectAddressStyles';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons, AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';   
import { useState, useRef, useEffect } from 'react';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Location from 'expo-location';

function SelectAddressScreen() {
   const navigation = useNavigation();
   const mapRef = useRef(null);
   const insets = useSafeAreaInsets();
   const keyboardHeight = useRef(new Animated.Value(0)).current;
   const [isShowKeyboard, setIsShowKeyboard] = useState(false);
   const [data, onChangeData] = useState({
      longitude: null,
      latitude: null,
      address: ''
   });

   useEffect(() => {
      const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
         setIsShowKeyboard(true)
         Animated.timing(keyboardHeight, {
               toValue: e.endCoordinates.height,
               duration: 10,
               useNativeDriver: false,
               easing: Easing.out(Easing.poly(5))
         }).start();
      });
      const hideSub = Keyboard.addListener('keyboardDidHide', () => {
         setIsShowKeyboard(false)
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

   const approachMap = () => {
      mapRef.current?.animateToRegion({
         latitude: data.latitude || 43.238949,
         longitude: data.longitude || 76.889709,
         latitudeDelta: 0.01, 
         longitudeDelta: 0.01,
      }, 300);
   };

   const pullBackMap = () => {
      mapRef.current?.animateToRegion({
         latitude: data.latitude || 43.238949,
         longitude: data.longitude || 76.889709,
         latitudeDelta: 0.2,
         longitudeDelta: 0.2,
      }, 300);
   };

   const fetchMyLocation = async () => {
      try {
         const { status } = await Location.requestForegroundPermissionsAsync();
         if (status !== 'granted') {
            console.log('Разрешение на геолокацию не получено');
            return;
         }

         const location = await Location.getCurrentPositionAsync({});
         const { latitude, longitude } = location.coords;

         const [addressObj] = await Location.reverseGeocodeAsync({ latitude, longitude });

         const fullAddress = `${addressObj.city || ''}, ${addressObj.street || ''}, ${addressObj.name || ''}`;

         onChangeData(prev => ({
            ...prev,
            latitude,
            longitude,
            address: fullAddress.trim()
         }));

         mapRef.current?.animateToRegion({
            latitude: latitude,
            longitude: longitude,
            latitudeDelta: 0.01, 
            longitudeDelta: 0.01,
         }, 300);
      } catch (error) {
         console.log('Fetch My Location Error:', error);
      }
   };

   const isAddressAvailable = data.latitude && data.longitude

   return (
      <SafeAreaView style={styles.background}>
         { isShowKeyboard && (
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>  
               <View style={styles.closeKeyboardBtn}/>
            </TouchableWithoutFeedback>
         ) }
         <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ paddingHorizontal: 20, gap: 12, flexDirection: 'row', alignItems: 'center', marginTop: Platform.OS === 'android' && 32, marginBottom: 12 }}
         >
            <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
            <Text style={styles.title}>Добавление адреса</Text>
         </TouchableOpacity>
         <View style={styles.mapContainer}>
            <MapView 
               ref={mapRef}
               provider={ PROVIDER_GOOGLE }
               style={styles.map}
               initialRegion={{
                  latitude: data.latitude ? parseFloat(data.latitude) : 43.238949,
                  longitude: data.longitude ? parseFloat(data.longitude) : 76.889709,
                  latitudeDelta: 0.0922,
                  longitudeDelta: 0.0421,
               }}
            >
               { isAddressAvailable && (
                  <Marker
                     image={require('../../../images/icons/lollipop.png')}
                     coordinate={{
                        latitude: data.latitude,
                        longitude: data.longitude
                     }}
                     anchor={{ x: 0.5, y: 0.5 }}
                  />
               ) }
            </MapView>
            <View style={styles.toolsContainer}>
               <View style={{ gap: 12 }}>
                  <TouchableOpacity onPress={() => approachMap()} style={styles.toolBtn}>
                     <AntDesign name="plus" size={20} color="#1A1A1A" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => pullBackMap()} style={styles.toolBtn}>
                     <AntDesign name="minus" size={20} color="#1A1A1A" />
                  </TouchableOpacity>
               </View>
               <TouchableOpacity onPress={() => fetchMyLocation()} style={[styles.toolBtn, { marginTop: 30 }]}>
                  <MaterialCommunityIcons 
                     name="navigation-variant" 
                     size={20} 
                     color={ isAddressAvailable ? "#B367E5" : "#1A1A1A"} 
                  />
               </TouchableOpacity>
            </View>
         </View>
         <Animated.View style={[styles.container, { marginBottom: keyboardHeight }]}>
            <Text style={styles.title}>Добавьте адрес получателя</Text>
            <View style={styles.field}>
               <TextInput 
                  style={styles.input}
                  placeholder='Введите свой адрес'
                  placeholderTextColor='#1A1A1A80'
                  value={data.address}
                  onChangeText={(text) => handleChangeData('address', text)}
               />
            </View>
            <TouchableOpacity
               style={
                  !data.address ? 
                     [styles.nextBtn, { marginBottom: Platform.OS === 'android' && insets.bottom, opacity: 0.5 }] :
                     [styles.nextBtn, { marginBottom: Platform.OS === 'android' && insets.bottom }]
               }
               disabled={!data.address}
               onPress={() => navigation.navigate('ConfirmAddress', { address: data.address })}
            >
               <Text style={styles.nextBtnTxt}>Продолжить</Text>
            </TouchableOpacity>
         </Animated.View>
         <StatusBar style='dark'/>
      </SafeAreaView>
   )
};

export default SelectAddressScreen;