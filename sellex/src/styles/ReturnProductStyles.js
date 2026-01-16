import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   goBack: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      zIndex: 10,
      backgroundColor: 'rgba(0, 0, 0, 0.5)'
   },
   container: {
      width: '100%',
      backgroundColor: '#FFF',
      position: 'absolute',
      zIndex: 20,
      borderTopRightRadius: 24,
      borderTopLeftRadius: 24,
      bottom: 0,
      padding: 20
   },
   title: {
      fontSize: 24,
      marginBottom: 16,
      color: '#000',
      fontFamily: 'Cambria'
   },
   label: {
      fontSize: '18@ms',
      marginBottom: 8,
      color: '#555',
      fontFamily: 'Cambria'
   },
   dropdownToggle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#FB851E',
      borderRadius: 8,
      paddingVertical: 10,
      paddingHorizontal: 12,
      marginBottom: 8
   },
   dropdownText: {
      fontSize: '16@ms',
      color: '#000',
      fontFamily: 'Cambria'
   },
   dropdownList: {
      borderWidth: 1,
      borderColor: '#FB851E',
      borderRadius: 8,
      backgroundColor: '#fff',
      marginBottom: 12
   },
   dropdownItem: {
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderBottomWidth: 1,
      borderBottomColor: '#eee'
   },
   dropdownItemText: {
      fontSize: '16@ms',
      color: '#000',
      fontFamily: 'Cambria'
   },
   input: {
      borderWidth: 1,
      borderColor: '#FB851E',
      borderRadius: 8,
      padding: 10,
      marginBottom: 16,
      fontSize: '16@ms',
      color: '#000',
      height: 80,
      fontFamily: 'Cambria'
   },
   imagesRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 20
   },
   imagePreview: {
      width: 100,
      height: 100,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#ddd'
   },
   addPhotoBtn: {
      width: 100,
      height: 100,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#aaa',
      justifyContent: 'center',
      alignItems: 'center'
   },
   submitBtn: {
      backgroundColor: '#FB851E',
      borderRadius: 10,
      paddingVertical: 14,
      alignItems: 'center'
   },
   submitText: {
      color: '#fff',
      fontSize: '20@ms',
      fontFamily: 'Cambria'
   },
   error: {
      textAlign: 'center',
      fontSize: '16@ms',
      color: 'red',
      opacity: 0.5,
      fontFamily: 'Cambria',
      marginBottom: 6
   }
});

export default styles;
