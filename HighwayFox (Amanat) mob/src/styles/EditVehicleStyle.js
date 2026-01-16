import { ScaledSheet } from 'react-native-size-matters';

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF',
    },
    navbar: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        paddingVertical: '36@msr',
        paddingHorizontal: '36@msr',
        position: 'absolute',
        zIndex: 100,
        justifyContent: 'center',
    },
    menuIconContainer: {
        position: 'absolute',
        left: '5%', // Отступ слева на 5% ширины родительского контейнера
    },
    title: {
        fontSize: '18@s',
        color: '#412300',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 20,
        color: '#412300',
        textAlign: 'center',
        marginBottom: 24,
        fontWeight: '300'
    },
    selectContainer: {
        flexDirection: 'row',
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
    },
    selectTitle: {
        fontSize: 20,
        color: '#412300',
    },
    selectButton: {
        borderWidth: 2,
        borderColor: '#FF8800',
        borderRadius: 100,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    addCardButton: {
        width: '100%',
        borderRadius: 24,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FF8800',
        marginTop: 10,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 20
    },
    dot: {
        backgroundColor: '#FF8800',
        borderRadius: 100,
        height: 10,
        width: 10
    },
});

export default styles;