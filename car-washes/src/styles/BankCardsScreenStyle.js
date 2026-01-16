import { ScaledSheet } from "react-native-size-matters";
import { Platform } from "react-native";

const createStyles = (colors) => ScaledSheet.create({
    background: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        padding: 16,
    },
    closeKeyboardBtn: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        zIndex: 10000
    },
    title: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'ManporeSemibold',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'ManporeLight',
        textAlign: 'center',
    },
    header: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: Platform.OS === 'android' && '36@msr'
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
        left: 10
    },
    emptyListTitle: {
        fontSize: 20,
        fontFamily: 'ManporeSemibold',
        color: colors.text,
        textAlign: 'center'
    },
    emptyListSubtitle: {
        fontSize: 18,
        fontFamily: 'ManporeLight',
        color: colors.text,
        textAlign: 'center',
        width: '80%',
        marginTop: 6
    },
    addCardButton: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
        backgroundColor: colors.card,
        borderRadius: 12,
        marginTop: 12,
        width: '100%'
    },
    addCardIcon: {
        width: 50,
        height: 35,
        borderRadius: 6,
        backgroundColor: '#0F3DF3',
        justifyContent: 'center',
        alignItems: 'center'
    },
    addCardButtonText: {
        fontSize: 18,
        fontFamily: 'Manpore',
        color: colors.text,
        marginLeft: 12
    },
    backgroundBlur: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        backgroundColor: 'rgba(16, 16, 16, 0.4)'
    },
    containerModal: {
        width: '100%',
        padding: 24,
        background: '#101010',
        position: 'absolute',
        zIndex: 1000,
        bottom: 0,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        backgroundColor: colors.background
    },
    modalTitle: {
        fontSize: 18,
        fontFamily: 'Manpore',
        color: colors.text
    },
    field: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        backgroundColor: colors.card,
        padding: Platform.select({
            ios: '18@msr',
            android: '12@msr'
        }),
        borderRadius: 12,
        marginTop: 12,
    },
    input: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'Manpore',
        width: '80%'
    },
    clearButton: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 20,
        height: 20,
        borderRadius: 1000,
        backgroundColor: '#101010'
    },
    button: {
        width: '100%',
        padding: 16,
        backgroundColor: '#0F3DF3',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 1000,
        marginTop: 16
    },
    buttonText: {
        fontSize: 18,
        color: '#FFF',
        fontFamily: 'ManporeSemibold'
    },
    cardContainer: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
        backgroundColor: colors.card,
        borderRadius: 12,
        marginTop: 12,
        width: '100%'
    },
    cardNumber: {
        fontSize: 18,
        fontFamily: 'Manpore',
        color: colors.text,
        marginLeft: 12
    },
    iconContainer: {
        width: 50,
        height: 35,
        backgroundColor: colors.text,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 6
    },
    icon: {
        width: '100%',
        height: '100%',
    },
    error: {
        fontSize: 18,
        fontFamily: 'ManporeLight',
        color: '#FF0000',
        textAlign: 'center',
        marginTop: 6
    }
});

export default createStyles;