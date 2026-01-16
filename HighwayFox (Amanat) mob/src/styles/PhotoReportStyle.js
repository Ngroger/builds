import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF',
    },
    navbar: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        paddingVertical: 36,
        paddingHorizontal: 36,
        position: 'absolute',
        zIndex: 100,
    },
    menuIconContainer: {
        position: 'absolute',
        left: '5%',
    },
    title: {
        fontSize: 24,
        color: '#412300',
    },
    container: {
        padding: 12,
        marginTop: 48,
        height: '100%',
    },
    loadPhotoContainer: {
        backgroundColor: '#FFF',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 24,
        backgroundColor: '#FFF',
        borderWidth: 0.5,
        borderColor: '#E7E6ED',
        marginTop: 20,
        shadowColor: "#C5C5C5",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.00,

        elevation: 6,
        height: 360
    },
    pickPhoto: {
        borderRadius: 100,
        padding: 4,
        backgroundColor: '#FF8800',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonContainer: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 1000,
        bottom: 70,
        marginLeft: '3.5%',
    },
    acceptButton: {
        backgroundColor: '#FF8800',
        borderRadius: 28,
        width: '100%',
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFF',
        fontSize: 24
    },
    photoContainer: {
        marginTop: 20,
        borderRadius: 28,
        width: 100,
        height: 100,
        marginRight: 20
    },
    photo: {
        borderRadius: 28,
        width: '100%',
        height: '100%'
    },
    deleteButton: {
        width: 40,
        height: 40,
        borderRadius: 100,
        backgroundColor: '#FFF',
        borderWidth: 2,
        borderColor: '#DFDEE7',
        position: 'absolute',
        zIndex: 1000,
        top: -16,
        right: -16,
        justifyContent: 'center',
        alignItems: 'center'
    },
    photos: {
        width: '100%',
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap'
    },
    notation: {
        fontSize: 18,
        margin: 6,
        color: '#000',
        opacity: 0.5,
        textAlign: 'center',
        textDecorationLine: 'underline'
    }
});

export default styles;