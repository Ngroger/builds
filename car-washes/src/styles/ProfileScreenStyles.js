import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(16, 16, 16, 1)',
    },
    container: {
        padding: 16,
    },
    title: {
        fontSize: 24,
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'ManporeSemibold',
        textAlign: 'center',
        marginTop: 16
    },
    profileContainer: {
        width: '100%',
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        borderWidth: 1,
        borderColor: '#3D3D3D',
        borderRadius: 12,
        padding: 12
    },
    profileImage: {
        width: 40,
        height: 40,
        backgroundColor: 'rgba(61, 61, 61, 1)',
        borderRadius: 8
    },
    fullname: {
        fontFamily: 'Manpore',
        fontSize: 16,
        color: 'rgba(255, 255, 255, 1)'
    },
    phone: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.5)',
        fontFamily: 'ManporeLight'
    },
    card: {
        width: '48%',
        borderWidth: 1,
        borderColor: '#3D3D3D',
        borderRadius: 12,
        padding: 12
    },
    button: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        justifyContent: 'space-between',
        backgroundColor: '#3D3D3D',
        padding: 12,
        marginTop: 16,
        borderRadius: 12
    },
    buttonText: {
        fontSize: 18,
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'Manpore'
    },
    buttonExit: {
        width: '100%',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#FF6464',
        padding: 12,
        justifyContent: 'center',
        alignContent: 'center',
        marginTop: 16
    },
    switch: {
        backgroundColor: '#262626',
        width: 50,
        borderRadius: 100,
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        padding: 2
    },
    activeSwitch: {
        backgroundColor: '#0F3DF3',
        width: 50,
        borderRadius: 100,
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        padding: 2
    },
    dot: {
        width: 20,
        height: 20,
        backgroundColor: '#fff',
        borderRadius: 100
    },
});

export default styles;