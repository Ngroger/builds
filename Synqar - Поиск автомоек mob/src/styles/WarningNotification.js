import { ScaledSheet } from "react-native-size-matters";

const createStyles = (colors) => ScaledSheet.create({
  background: {
    width: '100%',
    padding: 16,
    position: 'absolute',
    zIndex: 100000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: colors.background,
    padding: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    position: 'absolute',
    zIndex: 1000000000,
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    display: 'flex',
    shadowColor: colors.text,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontFamily: 'ManporeBold',
  },
  description: {
    color: colors.thinText,
    fontSize: 16,
    fontFamily: 'Manpore',
  }
});

export default createStyles;