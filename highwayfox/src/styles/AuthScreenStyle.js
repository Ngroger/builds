import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
  background: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFF',
  },
  closeKeyboardBtn: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    zIndex: 100
  },
  container: {
    paddingHorizontal: 32,
    width: '100%',
    alignItems: 'center'
  },
  inputField: {
    width: '100%',
    borderRadius: 100,
    backgroundColor: '#FFF',
    padding: Platform.select({
      ios: '18@msr',
      android: '12@msr'
    }),
    borderWidth: 0.5,
    borderColor: '#E7E6ED',
    marginTop: 16,
    shadowColor: "#C5C5C5",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.00,

    elevation: 6,
    paddingHorizontal: 24
  },
  input: {
    color: '#ABA9B9',
    width: '100%',
    fontSize: 20
  },
  title: {
    fontSize: 24,
    color: '#FF8800',
    marginTop: Platform.OS === 'android' ? '48@msr' : '24@msr'
  },
  description: {
    fontSize: 18,
    color: '#412300',
    textAlign: 'center',
    fontWeight: '300',
    marginTop: 8
  },
  buttonConfirm: {
    backgroundColor: '#FF8800',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    padding: 20,
  },
  buttonConfirmText: {
    color: '#FFF',
    fontSize: 18
  },
  goBackBtn: {
    width: '100%',
    justifyContent: 'center',
    alignContent: 'center',
    padding: 24,
    position: 'absolute',
    zIndex: 10,
    bottom: 0,
  },
  goBackTxt: {
    fontSize: 18,
    fontWeight: '300',
    textDecorationLine: 'underline',
    textAlign: 'center',
    color: '#412300'
  }
});

export default styles;