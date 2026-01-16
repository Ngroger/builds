import { useEffect, useState } from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";
import {
   CodeField,
   Cursor,
} from 'react-native-confirmation-code-field';
import styles from "../../styles/AuthScreenStyles";
import { useNavigation } from "@react-navigation/native";

const CELL_COUNT = 6;

function CodeConfirmField({ data, onChangeData, onStep, type, onCheck }) {

   useEffect(() => {
      if (data.code.length === 6) {
         onCheck();
      }
   }, [data.code]);

   return (
      <View style={{ gap: 12, marginTop: 42 }}>
         <View>
            <Text style={styles.title}>
               Введите полученный код из СМС
            </Text>
            <Text style={styles.subtitle}>
               Код выслан на номер {data.phone}
            </Text>
         </View>
         <CodeField
            value={data.code}
            onChangeText={(text) => onChangeData('code', text)}
            cellCount={CELL_COUNT}
            rootStyle={styles.codeFieldRoot}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            autoComplete={Platform.select({ android: 'sms-otp', default: 'one-time-code' })}
            testID="my-code-input"
            renderCell={({ index, symbol, isFocused }) => (
               <Text
                  key={index}
                  style={[styles.cell, isFocused && styles.focusCell]}
               >
                  {symbol || (isFocused ? <Cursor /> : null)}
               </Text>
            )}
         />
         <TouchableOpacity style={styles.btn}>
            <Text style={styles.btnText}>Получить новый код</Text>
         </TouchableOpacity>
         { type === 'auth' && (
            <TouchableOpacity onPress={() => onStep(2)} style={[styles.btn, { backgroundColor: '#F6F6F6' }]}>
               <Text style={[styles.btnText, { color: '#1A1A1A' }]}>Войти по паролю</Text>
            </TouchableOpacity>
         ) }
      </View>
   )
};

export default CodeConfirmField;