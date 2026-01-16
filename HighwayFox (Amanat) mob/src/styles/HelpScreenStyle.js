import { Platform } from "react-native";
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
        marginTop: Platform.OS === 'android' ? '36@msr' : '48@msr',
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
    messagesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        justifyContent: 'space-between',
        marginVertical: 12,
        position: 'absolute',
        zIndex: 1000,
        paddingHorizontal: 24,
        backgroundColor: '#FFF'
    },
    messageField: {
        backgroundColor: '#FFF',
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: 1000,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
        padding: Platform.select({
            ios: '20@msr',
            android: '16@msr'
        }),
        width: '100%',
        paddingHorizontal: 24
    },
    messageInput: {
        fontSize: 18,
        fontWeight: '300',
        width: 200,
    },
    messageContainer: {
        marginBottom: 10,
        backgroundColor: '#412300',
        padding: 12,
        borderRadius: 24,
        display: 'flex',
        flexDirection: 'row',
    },
    messageText: {
        color: '#FFF',
        fontSize: 18,
        maxWidth: 200
    },
    messageInfo: {
        flexDirection: 'row',
        display: 'flex',
        marginTop: 10
    },
    deleteButton: {
        width: 32,
        height: 32,
        borderRadius: 100,
        backgroundColor: '#FFF',
        borderWidth: 2,
        borderColor: '#DFDEE7',
        position: 'absolute',
        zIndex: 100000,
        top: -10,
        right: -10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    imagesContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        display: 'flex',
        flexWrap: 'wrap',
        width: 200
    },
    image: {
        width: 50,
        height: 50,
        margin: 6,
        borderRadius: 10
    },
    noMessagesContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 6
    },
    noMessageTitle: {
        color: '#000',
        fontSize: '18@s',
        fontWeight: '500',
        textAlign: 'center'
    },
    noMessageSubtitle: {
        color: '#000',
        fontSize: '14@s',
        fontWeight: '300',
        textAlign: 'center'
    }
});

export default styles;
