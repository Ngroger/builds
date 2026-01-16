import { moderateScale, ScaledSheet } from "react-native-size-matters";
import { isMobile } from "../../helpers/responsive";

const styles = ScaledSheet.create({
    background: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',  // затемненный фон,
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttonBack: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: 'transparent',
    },
    container: {
        left: 0,
        width: '90%',
        padding: 20,
        backgroundColor: '#FFF',
        borderRadius: moderateScale(12),
        justifyContent: 'center',
        alignItems: 'center'
    },
    title: {
        fontSize: isMobile  ? '24@ms' : '20@ms',
        textAlign: 'center',
        fontFamily: 'NotoSansMedium',
        fontFamily: 'PopinsBold',
    },
    description: {
        fontSize: isMobile ? '20@ms' : '16@s',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans',
        textAlign: 'center',
        marginVertical: 12
    },
    button: {
        paddingVertical: 12,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center'
    },
    buttonText: {
        fontSize: '18@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans'
    }
});

export default styles;