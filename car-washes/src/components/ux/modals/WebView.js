
import { AntDesign } from '@expo/vector-icons';
import { useCallback, useState } from 'react';
import { Modal, TouchableOpacity } from 'react-native';
import WebView from 'react-native-webview';
import styles from '../../../styles/WebViewStyle';

function WebViewModal({ modalVisible, onClose, url, onSuccess, onFailure, type }) {
   const [callbackUrl, setCallbackUrl] = useState('');

   const hideHeaderScript = `
      (function() {
         const hideHeader = () => {
            const header = document.querySelector('.m-header');
            if (header) {
               header.style.display = 'none';
            }

            const content = document.querySelector('.acquiring-content');
            if (content) {
               content.style.display = 'flex';
               content.style.justifyContent = 'center';
               content.style.alignItems = 'center';
            }
         };

         hideHeader();
         const observer = new MutationObserver(() => hideHeader());
         observer.observe(document.body, { childList: true, subtree: true });
      })();
      true;
   `;

   const handleNavigationChange = (navState) => {
      const { url } = navState;

      if (url.includes("/success")) {
         console.log("✅ Платёж успешен!");
         setCallbackUrl("success");
      } else if (url.includes("/failure")) {
         console.log("❌ Платёж не прошёл!");
         setCallbackUrl("failure");
      }
   };

   const handleClose = useCallback(() => {
      if (callbackUrl === "success") {
         onSuccess?.();
      } else if (callbackUrl === "failure") {
         onFailure?.();
      }
      onClose?.();
   }, [callbackUrl, onSuccess, onFailure, onClose]);

   return (
      <Modal
         statusBarTranslucent={true}
         transparent={true}
         animationType='fade'
         visible={modalVisible}
      >
         <TouchableOpacity onPress={() => type === 'card' ? handleClose() : onClose()} style={styles.closeModal}>
            <AntDesign name='close' color='#382C8F' size={24} />
         </TouchableOpacity>

         <WebView
            style={styles.container}
            source={{ uri: url }}
            injectedJavaScript={hideHeaderScript}
            onNavigationStateChange={handleNavigationChange}
         />
      </Modal>
   )
};

export default WebViewModal;