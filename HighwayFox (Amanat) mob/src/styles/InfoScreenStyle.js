import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
  background: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFF',
  },
  container: {
    paddingHorizontal: 24,
    marginTop: Platform.OS === 'ios' ? '40@msr' : '80@msr'
  },
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 24,
    marginTop: '40@msr',
    position: 'absolute',
    zIndex: 100,
    justifyContent: 'center',
  },
  menuIconContainer: {
    position: 'absolute',
    left: '5%'
  },
  title: {
    fontSize: '18@s',
    color: '#412300',
    textAlign: 'center',
  },
  button: {
    width: '100%',
    padding: Platform.select({
      ios: '20@msr',
      android: '16@msr'
    }),
    backgroundColor: '#FFF',
    borderRadius: 12,
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    borderRadius: 100,
    borderWidth: 0.35,
    borderColor: '#412300'
  },
  buttonText: {
    fontSize: '14@s',
    color: '#412300',
  },
  info: {
    marginBottom: 16,
    width: '100%'
  },
  infoTitle: {
    fontSize: '24@s',
    color: '#412300',
    marginBottom: 2
  },
  infoDescription: {
    fontSize: '16@s',
    color: '#412300',
    fontWeight: '300'
  }
});

export default styles;