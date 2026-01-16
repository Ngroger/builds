import { ScaledSheet } from "react-native-size-matters";

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(16, 16, 16, 1)',
    },
    container: {
        padding: 16,
    },
    title: {
        fontSize: '20@s',
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'ManporeSemibold',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: '18@s',
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'ManporeLight',
        textAlign: 'center',
        marginTop: 4
    },
    header: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24
    },
    goBack: {
        width: 50,
        height: 50,
        borderRadius: 100,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 100,
        left: 10
    },
    emptyListTitle: {
        fontSize: '18@s',
        fontFamily: 'ManporeSemibold',
        color: '#FFF',
        textAlign: 'center'
    },
    emptyListSubtitle: {
        fontSize: '16@s',
        fontFamily: 'ManporeLight',
        color: '#FFF',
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
        backgroundColor: '#3D3D3D',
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
        fontSize: '16@s',
        fontFamily: 'Manpore',
        color: 'rgba(255, 255, 255, 1)',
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
        padding: 12,
        borderRadius: 12,
        marginTop: 12
    },
    input: {
        fontSize: '18@s',
        color: '#FFF',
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
        backgroundColor: '#3D3D3D',
        borderRadius: 12,
        marginTop: 12,
        width: '100%'
    },
    cardNumber: {
        fontSize: '16@s',
        fontFamily: 'Manpore',
        color: 'rgba(255, 255, 255, 1)',
        marginLeft: 12
    },
    iconContainer: {
        width: 50,
        height: 35,
        backgroundColor: '#FFF',
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 6
    },
    icon: {
        width: '100%',
        height: '100%',
    },
    rateContainer: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        display: 'flex',
        marginVertical: 6
    },
    commentInput: {
        fontFamily: 'Manpore',
        color: "rgba(255, 255, 255, 1)",
        fontSize: 18,
        textAlignVertical: 'top',
        height: '100%'
    }
});

export default createStyles;