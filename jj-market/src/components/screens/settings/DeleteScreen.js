import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Platform, SafeAreaView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/DeleteScreenStyles';
import { deleteAuthToken } from '../../../store/UserStorage';

function DeleteScreen() {
   const navigation = useNavigation();
   const [reason, onChangeReason] = useState('');

   const deleteAccount = async _ => {
      navigation.navigate('SuccessDelete')
   }

   return (
      <SafeAreaView style={styles.background}>
         <View
            style={{ paddingHorizontal: 20, marginTop: Platform.OS === 'android' && 32 }}
         >
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
               <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
               <Text style={styles.title}>Удаление аккаунта</Text>
            </TouchableOpacity>
         </View>
         <View style={styles.content}>
            <Text style={[styles.title, { fontSize: 30 }]}>
               Что повлияло на ваше решение?
            </Text>
            <View style={styles.field}>
               <TextInput
                  placeholder='Причина удаления аккаунта'
                  placeholderTextColor='#1A1A1A80'
                  style={styles.input}
                  value={reason}
                  onChangeText={(text) => onChangeReason(text)}
               />
            </View>
            <TouchableOpacity
               onPress={() => deleteAccount()}
               disabled={!reason}
               style={[styles.btn, { opacity: !reason ? 0.5 : 1 }]}
            >
               <Text style={styles.btnTxt}>Продолжить</Text>
            </TouchableOpacity>
            <Text style={styles.notation}>
               Вы потеряете историю заказов, избранное и все сохраненные данные. Вход в аккаунт будет невозможен
            </Text>
         </View>
      </SafeAreaView>
   )
};

export default DeleteScreen;