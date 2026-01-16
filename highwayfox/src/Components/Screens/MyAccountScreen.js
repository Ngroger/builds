import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from '../../styles/MyAccountScreenStyle';
import PayoutModal from '../ui/modals/PayoutModal';

function MyAccountScreen() {
   const navigation = useNavigation();
   const route = useRoute();
   const { userData } = route.params;
   const [balance, setBalance] = useState(0);
   const [isOpenPayout, setIsOpenPayout] = useState(false);
   const insets = useSafeAreaInsets();

   useEffect(() => {
      fetchBalance();
   }, []);

   const fetchBalance = async _ => {
      try {
         console.log("LOG: ", userData.userId);
         const response = await fetch(`https://amanat-global.garcom.kz/api-driverBalance/${userData.userId}`);

         const responseJson = await response.json();

         if (responseJson.success) {
            setBalance(responseJson.balance);
         }
      } catch (error) {
         console.log('fetch balance error: ', error);
      }
   }


   return (
      <View style={styles.background}>
         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navbar}>
            <View style={styles.menuIconContainer}>
               <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
            </View>
            <View style={styles.balanceContainer}>
               <Text style={styles.title}>Мой счёт</Text>
               <Text style={styles.balanceTitle}>{balance} тг</Text>
            </View>
         </TouchableOpacity>
         <View style={[styles.buttonContainer, { marginBottom: insets.bottom }]}>
            <TouchableOpacity onPress={() => setIsOpenPayout(true)} style={styles.button}>
               <Text style={styles.buttonTxt}>Запросить выплату</Text>
            </TouchableOpacity>
            <Text style={styles.description}>
               Минимальная выплаты 0 тенге. Максимальная 1,000,000 тенге
            </Text>
         </View>
         <PayoutModal
            modalVisible={isOpenPayout}
            onClose={() => setIsOpenPayout(false)}
            updateBalance={fetchBalance}
            userData={userData}
         />
         <StatusBar translucent={true} backgroundColor='transparent' />
      </View>
   )
};

export default MyAccountScreen;