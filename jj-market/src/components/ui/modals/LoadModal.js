import { BlurView } from "expo-blur";
import { ActivityIndicator, Modal } from "react-native";
import styles from "../../../styles/LoadModalStyles";

function LoadModal({ modalVisible }) {
   return (
      <Modal
         visible={modalVisible}
         animationType="fade"
         transparent={true}
         statusBarTranslucent={true}
      >
         <BlurView experimentalBlurMethod='dimezisBlurView' intensity={25} tint="light" style={styles.background}>
            <ActivityIndicator size='large' color='#B367E5' />
         </BlurView>
      </Modal>
   )
};

export default LoadModal;