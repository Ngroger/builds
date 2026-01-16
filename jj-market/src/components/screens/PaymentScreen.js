import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Platform, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/PaymentScreenStyles';
import BankCards from '../ui/BankCards';
import Transactions from '../ui/Transactions';
import { StatusBar } from 'expo-status-bar';
import LoadModal from '../ui/modals/LoadModal';

function PaymentScreen() {
   const navigation = useNavigation();
   const [tab, setTab] = useState('Cards');
   const [isLoad, setIsLoad] = useState(false);
   const tabs = [
      { title: 'Мои карты', slug: 'Cards' },
      { title: 'История', slug: 'History' }
   ];

   return (
      <SafeAreaView style={styles.background}>
         <View
            style={{ paddingHorizontal: 20, marginTop: Platform.OS === 'android' && 32 }}
         >
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
               <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
               <Text style={styles.title}>Способы оплаты</Text>
            </TouchableOpacity>
         </View>
         <View style={styles.content}>
            <View style={styles.tabsContainer}>
               {tabs.map((item, index) => (
                  <TouchableOpacity
                     key={index}
                     onPress={() => setTab(item.slug)}
                     style={[styles.tab, { backgroundColor: tab === item.slug ? '#B367E5' : 'transparent' }]}
                  >
                     <Text style={[styles.tabTxt, { color: tab === item.slug ? '#FFF' : '#1A1A1A' }]}>{item.title}</Text>
                  </TouchableOpacity>
               ))}
            </View>
            {tab === 'Cards' && <BankCards onLoad={setIsLoad} isLoad={isLoad}/>}
            {tab === 'History' && <Transactions onLoad={setIsLoad} isLoad={isLoad}/>}
         </View>
         <LoadModal modalVisible={isLoad}/>
         <StatusBar style='dark'/>
      </SafeAreaView>
   )
};

export default PaymentScreen;