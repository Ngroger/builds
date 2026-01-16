import { View, Text, TextInput, TouchableOpacity } from "react-native";
import styles from "../../styles/AuthScreenStyles";
import { useState } from "react";
import { AntDesign } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { moderateScale } from "react-native-size-matters";

function PassField({ data, onChangeData, onAuth }) {
   const navigation = useNavigation();
   const [isSecurePass, setIsSecurePass] = useState(true)
   return (
      <View style={{ gap: 12, marginTop: 42 }}>
         <View>
            <Text style={styles.title}>
               Используйте пароль для входа
            </Text>
            <Text style={styles.subtitle}>
               Введите пароль, который вы указывали при регистрации для входа
            </Text>
         </View>
         <View style={styles.field}>
            <TextInput 
               value={data.password}
               onChangeText={(text) => onChangeData('password', text)}
               placeholder="Введите пароль"
               placeholderTextColor='rgba(26, 26, 26, 0.5)'
               style={[styles.input, { width: '75%' }]}
               secureTextEntry={isSecurePass}
            />
            <TouchableOpacity onPress={() => setIsSecurePass(!isSecurePass)}>
               <AntDesign name={ isSecurePass ? "lock1" : "unlock" } size={moderateScale(20)} color='#1A1A1A'/>
            </TouchableOpacity>
         </View>
         <TouchableOpacity 
            onPress={() => onAuth()}
            disabled={!data.password} 
            style={[styles.btn, { opacity: !data.password ? 0.5 : 1 }]}
         >
            <Text style={styles.btnText}>Войти</Text>
         </TouchableOpacity>
      </View>
   )
};

export default PassField;