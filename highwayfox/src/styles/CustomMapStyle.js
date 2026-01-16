export const darkMapStyle = [
    {
        elementType: 'geometry',
        stylers: [
            {
                color: '#212121' // Цвет фона карты
            }
        ]
    },
    {
        elementType: 'labels.text.fill',
        stylers: [
            {
                color: '#BDBDBD' // Цвет текста меток
            }
        ]
    },
    {
        elementType: 'labels.text.stroke',
        stylers: [
            {
                color: '#000000' // Цвет обводки текста меток
            }
        ]
    },
    {
        featureType: 'administrative',
        elementType: 'geometry',
        stylers: [
            {
                visibility: 'off' // Отключаем отображение административных границ
            }
        ]
    },
    {
        featureType: 'poi',
        elementType: 'geometry',
        stylers: [
            {
                color: '#757575' // Цвет местоположений интереса (POI)
            }
        ]
    },
    {
        featureType: 'poi',
        elementType: 'labels.text.fill',
        stylers: [
            {
                color: '#9E9E9E' // Цвет текста меток местоположений интереса (POI)
            }
        ]
    },
    {
        featureType: 'poi',
        elementType: 'labels.text.stroke',
        stylers: [
            {
                color: '#000000' // Цвет обводки текста меток местоположений интереса (POI)
            }
        ]
    },
    {
        featureType: 'road',
        elementType: 'geometry',
        stylers: [
            {
                visibility: 'on', // Включаем видимость дорог
                color: '#424242' // Цвет дорог
            }
        ]
    },
    {
        featureType: 'road',
        elementType: 'labels.text.fill',
        stylers: [
            {
                color: '#BDBDBD' // Цвет текста меток дорог
            }
        ]
    },
    {
        featureType: 'road',
        elementType: 'labels.text.stroke',
        stylers: [
            {
                color: '#000000' // Цвет обводки текста меток дорог
            }
        ]
    },
    {
        featureType: 'road.highway',
        elementType: 'geometry',
        stylers: [
            {
                color: '#616161' // Цвет геометрии автомагистралей
            }
        ]
    },
    {
        featureType: 'road.highway',
        elementType: 'labels.text.fill',
        stylers: [
            {
                color: '#FFFFFF' // Цвет текста меток автомагистралей
            }
        ]
    },
    {
        featureType: 'road.highway',
        elementType: 'labels.text.stroke',
        stylers: [
            {
                color: '#000000' // Цвет обводки текста меток автомагистралей
            }
        ]
    },
    {
        featureType: 'transit',
        elementType: 'geometry',
        stylers: [
            {
                color: '#757575' // Цвет геометрии транзитных линий
            }
        ]
    },
    {
        featureType: 'transit',
        elementType: 'labels.text.fill',
        stylers: [
            {
                color: '#9E9E9E' // Цвет текста меток транзитных линий
            }
        ]
    },
    {
        featureType: 'transit',
        elementType: 'labels.text.stroke',
        stylers: [
            {
                color: '#000000' // Цвет обводки текста меток транзитных линий
            }
        ]
    },
    {
        featureType: 'water',
        elementType: 'geometry',
        stylers: [
            {
                color: '#000000' // Цвет воды
            }
        ]
    },
    {
        featureType: 'water',
        elementType: 'labels.text.fill',
        stylers: [
            {
                color: '#9E9E9E' // Цвет текста меток воды
            }
        ]
    },
    {
        featureType: 'water',
        elementType: 'labels.text.stroke',
        stylers: [
            {
                color: '#000000' // Цвет обводки текста меток воды
            }
        ]
    }
];
