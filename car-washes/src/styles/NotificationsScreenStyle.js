import { ScaledSheet } from 'react-native-size-matters';

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#101010'
    },
    container: {
        padding: '18@msr'
    },
    title: {
        fontSize: '20@s',
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'ManporeSemibold',
        textAlign: 'center',
    },
    header: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24
    },
});

export default styles;