import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useState, useEffect, useRef } from 'react';
import { Platform, SafeAreaView, Text, TextInput, TouchableOpacity, View, Animated, Easing, Keyboard } from 'react-native';
import styles from '../../styles/SupportScreenStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function SupportScreen() {
   const navigation = useNavigation();
   const [height, setHeight] = useState(0);
   const [message, onChangeMessage] = useState('');
   const insets = useSafeAreaInsets();
   const keyboardHeight = useRef(new Animated.Value(0)).current;

   useEffect(() => {
      const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
         Animated.timing(keyboardHeight, {
               toValue: e.endCoordinates.height,
               duration: 1,
               useNativeDriver: false,
               easing: Easing.out(Easing.poly(5))
         }).start();
      });
      const hideSub = Keyboard.addListener('keyboardDidHide', () => {
         Animated.timing(keyboardHeight, {
               toValue: 0,
               duration: 1,
               useNativeDriver: false,
               easing: Easing.out(Easing.poly(5))
         }).start();
      });

      return () => {
         showSub.remove();
         hideSub.remove();
      };
   }, []);

   const customBottom = Platform.OS === 'android' ? (keyboardHeight + insets.bottom) : keyboardHeight

   return (
      <SafeAreaView style={styles.background}>
         <View
            style={{ paddingHorizontal: 20, marginTop: Platform.OS === 'android' && 32 }}
         >
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
               <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
               <Text style={styles.title}>Служба поддержки</Text>
            </TouchableOpacity>
         </View>
         <View style={styles.content}>
            <View style={styles.noMsgs}>
               <Text style={styles.noMsgsTitle}>Обращений пока нет</Text>
               <Text style={styles.noMsgsSubtitle}>Нужна помощь? Начните чат с нашей поддержкой!</Text>
            </View>
         </View>
         <Animated.View style={[styles.messageContainer, { bottom: keyboardHeight, marginBottom: Platform.OS === 'android' ? insets.bottom : 0 }]}>
            <View
               style={styles.message}
               onLayout={(e) => {
                  const { height } = e.nativeEvent.layout;
                  setHeight(height);
               }}
            >
               <TextInput
                  placeholder='Сообщение'
                  placeholderTextColor='#1A1A1A80'
                  style={styles.input}
                  value={message}
                  onChangeText={(text) => onChangeMessage(text)}
               />
            </View>
            <TouchableOpacity
               disabled={!message}
               style={[
                  styles.sendBtn,
                  { width: height, height: height, backgroundColor: !message ? '#F6F6F6' : '#B367E5' }
               ]}
            >
               <MaterialIcons name="arrow-upward" size={24} color={ !message ? '#1A1A1A' : '#FFF' } />
            </TouchableOpacity>
         </Animated.View>
      </SafeAreaView>
   )
};

export default SupportScreen;