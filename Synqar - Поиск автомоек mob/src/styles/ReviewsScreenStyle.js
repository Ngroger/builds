import { Platform } from "react-native";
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
    header: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '18@msr',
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
    rateContainer: {
        borderWidth: 1,
        borderColor: colors.card,
        borderRadius: 12,
        padding: 12
    },
    rateHeader: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-between'
    },
    totalRate: {
        fontSize: 24,
        color: colors.text,
        fontFamily: 'ManporeSemibold'
    },
    starContainer: {
        marginVertical: 4,
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center'
    },
    graphContainer: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%'
    },
    graph: {
        borderRadius: 100,
        backgroundColor: colors.thinText,
        flex: 1,
        marginHorizontal: 6
    },
    line: {
        width: '50%',
        height: 4,
        backgroundColor: '#0F3DF3',
        borderRadius: 100
    },
    buttonContainer: {
        width: '100%',
        paddingHorizontal: 18,
        position: 'absolute',
        zIndex: 10,
        bottom: 0
    },
    button: {
        width: '100%',
        padding: 16,
        backgroundColor: '#0F3DF3',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 100
    },
    buttonText: {
        fontSize: 20,
        fontFamily: 'ManporeSemibold',
        color: '#FFF'
    }
});

export default createStyles;