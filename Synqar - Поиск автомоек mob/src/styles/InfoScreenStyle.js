import { ScaledSheet } from "react-native-size-matters";
import { Platform } from "react-native";

const createStyles = (colors) => ScaledSheet.create({
  background: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.background,
  },
  container: {
    paddingHorizontal: 16
  },
  buttonBack: {
    width: 50,
    height: 50,
    borderRadius: 1000,
    backgroundColor: colors.backButton,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    zIndex: 100,
    left: 16
  },
  header: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    marginTop: Platform.OS === 'android' && '32@msr'
  },
  title: {
    fontSize: 18,
    color: colors.text,
    fontFamily: 'Manpore',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'ManporeLight',
    fontSize: 16,
    color: colors.text,
    marginTop: 2,
    textAlign: 'center'
  },
  button: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'space-between',
    backgroundColor: '#3D3D3D',
    padding: 12,
    marginTop: 16,
    borderRadius: 12
  },
  buttonText: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 1)',
    fontFamily: 'Manpore'
  },
  info: {
    marginBottom: 16,
    width: '100%'
  },
  infoTitle: {
    fontSize: '24@s',
    color: colors.text,
    fontFamily: 'ManporeSemibold',
    marginBottom: 8
  },
  infoDescription: {
    fontSize: '16@s',
    color: colors.thinText,
    fontFamily: 'Manpore'
  }
});

export default createStyles;