import { View, Modal, TouchableOpacity, Text } from "react-native";
import styles from "../../../styles/ProductDetailsStyles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AntDesign, Feather } from "@expo/vector-icons";
import * as Clipboard from 'expo-clipboard';

function ProductDetailsModal({ modalVisible, onClose, product }) {
   const insets = useSafeAreaInsets();

   const clipboard = async () => {
      const article = String(product.info.id);
      await Clipboard.setStringAsync(article);
      alert(`Артикл ${article} был скопирован`)
   }
   
   return (
      <Modal
         visible={modalVisible}
         animationType="fade"
         transparent={true}
         statusBarTranslucent={true}
      >
         <TouchableOpacity style={styles.closeBtn} onPress={onClose} />
         <View style={[styles.container, { marginBottom: insets.bottom }]}>
            <View style={styles.header}>
               <Text style={styles.title}>Детали товара</Text>
               <TouchableOpacity onPress={onClose} style={styles.closeIconBtn}>
                  <AntDesign name="close" size={16} color="#1A1A1A" />
               </TouchableOpacity>
            </View>
            <View>
               <View style={styles.info}>
                  <Text style={styles.infoTitle}>Артикул</Text>
                  <TouchableOpacity onPress={() => clipboard()} style={styles.clipboard}>
                     <Text style={[styles.infoValue, { color: '#3D61F2' }]}>{product.info.id}</Text>
                     <Feather name="copy" size={16} color="#3D61F2" />
                  </TouchableOpacity>
               </View>
               <View style={styles.info}>
                  <Text style={styles.infoTitle}>Цвет</Text>
                  <Text style={styles.infoValue}>{product.details.color}</Text>
               </View>
               <View style={styles.info}>
                  <Text style={styles.infoValue}>{product.details.material}</Text>
                  <Text style={styles.infoValue}>Джинса</Text>
               </View>
               <View style={styles.info}>
                  <Text style={styles.infoTitle}>Сезон</Text>
                  <Text style={styles.infoValue}>{product.details.season}</Text>
               </View>
               <View style={styles.info}>
                  <Text style={styles.infoTitle}>Бренд</Text>
                  <Text style={[styles.infoValue, { color: '#3D61F2' }]}>{product.details.brand}</Text>
               </View>
               <View style={styles.info}>
                  <Text style={styles.infoTitle}>Продавец</Text>
                  <Text style={[styles.infoValue, { color: '#3D61F2' }]}>{product.seller.shop_title}</Text>
               </View>
               <View>
                  <Text style={[styles.infoTitle, { marginVertical: 6 }]}>Описание</Text>
                  <Text style={styles.infoValue}>{product.info.description}</Text>
               </View>
            </View>
         </View>
      </Modal>
   )
};

export default ProductDetailsModal;