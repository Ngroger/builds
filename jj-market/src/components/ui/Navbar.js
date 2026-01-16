import { MaterialIcons, Fontisto, MaterialCommunityIcons  } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/main/MainScreenStyles';
import { useEffect, useState } from 'react';
import { getAuthToken } from '../../store/UserStorage';
import { useNavigation } from '@react-navigation/native';

function Navbar({ onSales }) {
   const navigation = useNavigation();
   const [userData, setUserData] = useState(null);
   const [isLoad, setIsLoad] = useState(false);

   useEffect(() => {
      fetchUserData();
   }, [])

   const fetchUserData = async _ => {
      try {
         const access_token = await getAuthToken();
         if (access_token) {
            const response = await fetch('https://jj-market.garcom.kz/api/v1/kz/user', {
               method: 'GET',
               headers: {
                  'Authorization': `Bearer ${access_token}`
               }
            });

            const responseJson = await response.json();
            console.log("responseJson: ", responseJson);

            if (responseJson.success) {
               setUserData(responseJson.user);
               setIsLoad(false);
            }
         }
      } catch (error) {
         console.log('Fetch user data error: ', error);
      }
   }

   return (
      <View style={styles.navbarContainer}>
         <TouchableOpacity onPress={onSales} style={styles.address}>
            <Text style={styles.addressTxt}>
               {isLoad 
                  ? 'Загрузка' 
                  : (userData?.address 
                     ? (userData.address.length > 36 
                           ? userData.address.slice(0, 36) + '…' 
                           : userData.address)
                     : 'Выберите адрес'
                  )
               }
            </Text>
            <MaterialIcons name="keyboard-arrow-down" size={16} color="#1A1A1A80" />
         </TouchableOpacity>
         <TouchableOpacity onPress={() => navigation.navigate('Sales')} style={styles.notificationsBtn}>
            <MaterialCommunityIcons  name="sale" size={26} color="#1A1A1A" />
            {/* <View style={styles.notificationCounter}>
               <Text style={styles.notificationCounterTxt}>5</Text>
            </View> */}
         </TouchableOpacity>
      </View>
   )
};

export default Navbar;