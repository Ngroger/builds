import { ScaledSheet } from "react-native-size-matters";

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    container: {
        padding: '18@msr'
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
    buttonInfo: {
        width: 50,
        height: 50,
        borderRadius: 1000,
        backgroundColor: colors.backButton,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 100,
        right: 16
    },
    header: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '18@msr',
        marginTop: 18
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
        textAlign: 'center'
    },
    button: {
        width: '100%',
        padding: 20,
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
    noTicketsTitle: {
        color: colors.text,
        fontSize: 20,
        fontFamily: 'ManporeSemibold',
    },
    noTicketsSubtitle: {
        color: colors.text,
        fontSize: 16,
        fontFamily: 'Manpore',
        marginTop: 4,
        width: '85%',
        textAlign: 'center'
    },
    buttonContainer: {
        position: 'absolute',
        zIndex: 100,
        bottom: 0,
        padding: 24,
        width: '100%'
    },
    ticketContainer: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '18@msr'
    },
    ticket: {
        width: '100%',
        height: '60%',
        borderRadius: 36,
    },
    ticketHeader: {
        width: '100%',
        height: '50%',
        borderTopLeftRadius: 36,
        borderTopRightRadius: 36,
        backgroundColor: '#0F3DF3',
        justifyContent: 'center',
        alignItems: 'center'
    },
    ticketBottom: {
        width: '100%',
        height: '50%',
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
        backgroundColor: colors.card,
        padding: 6
    },
    icon: {
        width: 150,
        height: 150,
        justifyContent: 'center',
        alignItems: 'center'
    },
    circle: {
        width: '100%',
        height: '100%',
        borderRadius: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.25)'
    },
    price: {
        fontSize: 32,
        color: '#FFF',
        marginTop: 6,
        fontFamily: 'ManporeExtraBold',
        letterSpacing: 1
    },
    ticketInfo: {
        width: '100%',
        paddingHorizontal: 12,
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row',
        marginTop: 6
    },
    infoTxt: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'ManporeLight'
    },
    error: {
        fontSize: 20,
        color: '#FF0000',
        fontFamily: 'ManporeLight',
        textAlign: 'center',
        marginTop: 6
    }
});

export default createStyles;