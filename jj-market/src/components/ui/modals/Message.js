import { AntDesign, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Animated, Modal, Text, View } from 'react-native';
import styles from '../../../styles/MessageStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function Messsage({ title, modalVisible, onClose, type }) {
   const [fadeAnim] = useState(new Animated.Value(1));
   const insets = useSafeAreaInsets();

   useEffect(() => {
      if (modalVisible) {
         fadeAnim.setValue(1);

         const timer = setTimeout(() => {
            Animated.timing(fadeAnim, {
               toValue: 0,
               duration: 2000,
               useNativeDriver: true
            }).start(onClose)
         }, 2000);

         // Чистим таймер при размонтировании компонента
         return () => clearTimeout(timer);
      };
   }, [modalVisible]);

   const iconMap = {
      success: { Icon: Ionicons, name: "checkmark-sharp", bg: "#33CC38", size: 16 },
      error: { Icon: MaterialIcons, name: "error-outline", bg: "#FF0000", size: 16 },
      warning: { Icon: AntDesign, name: "warning", bg: "#FFF200", size: 24 },
   };

   const getIcon = () => {
      const config = iconMap[type];
      if (!config) return null;

      const { Icon, name, bg, size } = config;
      return (
         <View style={[styles.icon, { backgroundColor: bg }]}>
            <Icon name={name} size={size} color="#FFF" />
         </View>
      );
   };


   return (
      <Modal
         visible={modalVisible}
         transparent={true}
         statusBarTranslucent={true}
         animationType='fade'
      >
         <View style={[styles.container, { marginBottom: insets.bottom }]}>
            <Animated.View style={[styles.msgContainer, { opacity: fadeAnim }]}>
               {getIcon()}
               <Text style={styles.msgTxt}>{title}</Text>
            </Animated.View>
         </View>
      </Modal>
   )
};

export default Messsage;