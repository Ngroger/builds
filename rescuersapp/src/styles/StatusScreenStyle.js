import { ScaledSheet } from "react-native-size-matters";
import { isMobile } from "../helpers/responsive";

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF',
    },
    container: {
        width: '100%',
        paddingHorizontal: '24@msr'
    },
    title: {
        fontFamily: 'NotoSans',
        fontSize: isMobile ? '20@ms' : '18@ms',
        color: 'rgba(31, 31, 31, 0.7)',
    },
    footer: {
        width: '100%',
        height: '145@vs',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 10,
        bottom: 0
    },
    statusContainer: {
        width: '100%',
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 24
    },
    statusButton: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor :'#7D8F9D',
        borderRadius: 12,
        width: '48%',
        padding: isMobile ? '20@msr' : '16@msr'
    },
    statusText: {
        fontSize: '20@ms',
        fontFamily: 'NotoSans',
        color: "#FFF"
    },
    buttonsContainer: {
        position: 'absolute',
        zIndex: 1000,
        padding: 20,
        bottom: 0,
        width: '100%'
    },
    button: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#E13737',
        borderRadius: 100,
        marginBottom: 12,
        padding: 20
    },
    buttonText: {
        fontSize: '20@ms',
        fontFamily: 'NotoSans',
        color: "#FFF"
    }
});

export default styles;