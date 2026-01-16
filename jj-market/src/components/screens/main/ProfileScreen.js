import { Fontisto, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, SafeAreaView, Text, TouchableOpacity, View, Image, ScrollView } from 'react-native';
import { getAuthToken } from '../../../store/UserStorage';
import styles from '../../../styles/main/ProfileScreenStyles';
import BottomTabs from '../../ui/BottomTabs';
import PolicyModal from '../../ui/modals/Policy';
import SelectLanguageModal from '../../ui/modals/SelectLanguageModal';

function ProfileScreen() {
   const navigation = useNavigation();
   const [isLoad, setIsLoad] = useState(true);
   const [userData, setUserData] = useState(null);
   const [isOpenPolicy, setIsOpenPolicy] = useState(false);
   const [isOpenLanguage, setIsOpenLanguage] = useState(false);

   useEffect(() => {
      fetchUserData();
   }, []);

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

            if (responseJson.success) {
               setUserData(responseJson.user);
               setIsLoad(false);
            }
         }
      } catch (error) {
         console.log('Fetch user data error: ', error);
      }
   };

   return (
      <>
         <SafeAreaView style={styles.background}>
            <View style={styles.header}>
               <Text style={styles.title}>Профиль</Text>
               <TouchableOpacity onPress={() => navigation.navigate('Sales')} style={styles.notificationsBtn}>
                  <MaterialCommunityIcons name="sale" size={26} color="#1A1A1A" />
                  {/* <View style={styles.notificationCounter}>
                     <Text style={styles.notificationCounterTxt}>5</Text>
                  </View> */}
               </TouchableOpacity>
            </View>
            {isLoad && (
               <View style={styles.loadContainer}>
                  <ActivityIndicator size='large' color='#B367E5' />
                  <Text style={styles.loadTxt}>Это может занять немного времени</Text>
               </View>
            )}
            {!isLoad && (
               <ScrollView contentContainerStyle={{ paddingBottom: 100 }} style={styles.content}>
                  <TouchableOpacity onPress={() => navigation.navigate('EditProfile')} style={styles.profileContainer}>
                     <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Image source={{ uri: `https://jj-market.garcom.kz/api/v1/kz/user/avatar/${userData?.photo_url}` }} style={styles.photo}/>
                        <View>
                           <Text style={styles.info}>{userData?.fullname} {userData?.surname}</Text>
                           <Text style={[styles.info, { fontSize: 14 }]}>{userData?.phone}</Text>
                        </View>
                     </View>
                     <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => navigation.navigate('Favorites')} style={styles.btn}>
                     <Text style={styles.btnTxt}>Избранное</Text>
                     <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => navigation.navigate('Payment')} style={styles.btn}>
                     <Text style={styles.btnTxt}>Способы оплаты</Text>
                     <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => navigation.navigate('History')} style={styles.btn}>
                     <Text style={styles.btnTxt}>История покупок</Text>
                     <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={styles.btn}>
                     <Text style={styles.btnTxt}>Настройка</Text>
                     <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => navigation.navigate('Faq')} style={styles.btn}>
                     <Text style={styles.btnTxt}>Поддержка</Text>
                     <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setIsOpenLanguage(true)} style={styles.btn}>
                     <Text style={styles.btnTxt}>Смена языка</Text>
                     <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setIsOpenPolicy(!isOpenPolicy)} style={styles.btn}>
                     <Text style={styles.btnTxt}>Пользовательское соглашение</Text>
                     <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
                  </TouchableOpacity>
               </ScrollView>
            )}
            <BottomTabs />
         </SafeAreaView>
         <PolicyModal modalVisible={isOpenPolicy} onClose={() => setIsOpenPolicy(false)}/>
         <SelectLanguageModal modalVisible={isOpenLanguage} onClose={() => setIsOpenLanguage(false)}/>
      </>
   )
};

export default ProfileScreen;