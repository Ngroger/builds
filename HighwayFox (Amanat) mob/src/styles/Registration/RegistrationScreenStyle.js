import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#fff',
    },
    container: {
        paddingHorizontal: 32,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        color: '#FF8800',
        marginTop: Platform.OS === 'android' ? '48@msr' : '24@msr'
    },
    methodRegistration: {
        display: 'flex',
        flexDirection: 'row',
        backgroundColor: '#EBEAF4',
        padding: 4,
        borderRadius: 100,
        marginTop: 16,
        width: '100%',
        justifyContent: 'space-between'
    },
    methodButtonActive: {
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 100,
        padding: 16,
        backgroundColor: '#FFF',
        width: '49%'
    },
    methodButton: {
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 100,
        padding: 16,
        width: '49%'
    },
    methodButtonText: {
        fontSize: 18,
        color: '#412300'
    }
});

export default styles;