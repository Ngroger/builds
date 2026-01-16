import { ScaledSheet } from 'react-native-size-matters';
import { Platform } from 'react-native';

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    container: {
        padding: 16,
    },
    goBack: {
        width: 50,
        height: 50,
        borderRadius: 100,
        backgroundColor: colors.backButton,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 100,
        left: 0
    },
    title: {
        fontSize: 24,
        color: colors.text,
        fontFamily: 'ManporeSemibold',
        textAlign: 'center',
    },
    clear: {
        fontSize: 16,
        color: colors.thinText,
        fontFamily: 'ManporeLight'
    },
    header: {
        width: '100%',
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Platform.OS === 'android' && '32@msr'
    },
    notification: {
        paddingHorizontal: 16,
        marginTop: 12
    },
    notificationHeader: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    notificationTitle: {
        color: colors.text,
        fontSize: '20@s',
        fontFamily: 'ManporeSemibold'
    },
    notificationDate: {
        color: colors.thinText,
        fontSize: '12@s',
        fontFamily: 'Manpore'
    },
    notificationContent: {
        color: colors.thinText,
        fontSize: '20@s',
        fontFamily: 'Manpore',
        marginTop: 4,
        width: '100%'
    }
});

export default createStyles;