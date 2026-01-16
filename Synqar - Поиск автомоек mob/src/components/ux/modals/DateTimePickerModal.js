import { Modal, TouchableOpacity, View } from "react-native";
import createStyles from "../../../styles/DateTimePickerModalStyles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../../../theme/ThemeProvider";
import DateTimePicker from '@react-native-community/datetimepicker';

function DateTimePickerModal({ modalVisible, onClose, value, name, onChangeValue }) {
   const { colors } = useTheme();
   const styles = createStyles(colors);
   const insets = useSafeAreaInsets();

   return (
      <Modal
         visible={modalVisible}
         animationType="fade"
         transparent={true}
         statusBarTranslucent={true}
      >
         <TouchableOpacity onPress={() => onClose()} style={styles.closeBtn}/>
         <View style={[styles.container, { paddingBottom: insets.bottom }]}>
            <DateTimePicker
               value={value}
               mode="time"
               is24Hour={true}
               display="spinner"
               onChange={(event, selectedDate) => {
                  onClose(false);
                  if (selectedDate) {
                     onChangeValue(name, selectedDate);
                  }
               }}
            />
         </View>
      </Modal>
   )
};

export default DateTimePickerModal;