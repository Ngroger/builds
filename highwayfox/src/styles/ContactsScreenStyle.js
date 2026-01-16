import { ScaledSheet } from "react-native-size-matters";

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
    content: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center'
    },
    logotype: {
        width: 300,
        height: 300
    },
    contentTitle: {
        fontSize: 24,
        fontWeight: '500',
        color: '#464853'
    },
    subtitle: {
        textAlign: 'center',
        marginTop: 10,
        fontSize: 20,
        fontWeight: '300',
        color: '#464853'
    },
    item: {
        fontSize: 20,
        fontWeight: '400',
        color: '#412300'
    }
});

export default styles;