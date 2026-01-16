import { ScaledSheet } from 'react-native-size-matters';

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(16, 16, 16, 1)',
    },
    container: {
        padding: '18@msr'
    },
    buttonBack: {
        width: 50,
        height: 50,
        borderRadius: 1000,
        backgroundColor: 'rgba(255, 255, 255, 1)',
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
        marginTop: 18
    },
    title: {
        fontSize: 18,
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'Manpore',
        textAlign: 'center',
    },
    subtitle: {
        fontFamily: 'ManporeLight',
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.8)',
        marginTop: 2,
        textAlign: 'center'
    },
    imageContainer: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center'
    },
    image: {
        width: 70,
        height: 70,
        borderRadius: 12,
        backgroundColor: '#BDBDBD'
    },
    editImageButtonText: {
        fontSize: 18,
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'Manpore',
        marginTop: 6
    },
    fieldsContainer: {
        flexDirection: 'row',
        display: 'flex',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    field: {
        backgroundColor: 'rgba(61, 61, 61, 1)',
        padding: '8@msr',
        paddingHorizontal: '12@msr',
        borderRadius: 12,
        width: '100%'
    },
    input: {
        fontSize: 20,
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'Manpore'
    },
    buttonSave: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 1000,
        padding: 16,
        backgroundColor: 'rgb(15, 61, 243)',
        marginTop: 16
    },
    buttonText: {
        fontSize: 20,
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'Manpore'
    },
    buttonDelete: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 1000,
        padding: 16,
        marginTop: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 100, 100, 1)'
    }
});

export default styles;