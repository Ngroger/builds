import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import createStyles from '../../../styles/WarningNotification';
import { AntDesign } from '@expo/vector-icons';
import { useTheme } from '../../../theme/ThemeProvider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function WarningNotification({ onClose, title, description }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const insets = useSafeAreaInsets();

  const position = useRef(new Animated.Value(-56)).current; // Начальная позиция
  const fadeOpacity = useRef(new Animated.Value(1)).current; // Начальное значение opacity

  useEffect(() => {
    // Анимация выезжания сверху вниз
    Animated.timing(position, {
      toValue: 56 + insets.top, // Конечная позиция
      duration: 500, // Продолжительность анимации (мс)
      useNativeDriver: true,
    }).start();

    // Запуск анимации исчезновения после 3 секунд
    const timeoutId = setTimeout(() => {
      Animated.timing(fadeOpacity, {
        toValue: 0, // Конечное значение opacity
        duration: 5000, // Продолжительность анимации исчезновения (мс)
        useNativeDriver: true,
      }).start(() => {
        onClose(); // Вызов onClose после завершения анимации
      });
    }, 3000); // Задержка перед началом исчезновения (мс)

    // Очистка таймера при размонтировании компонента
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <Animated.View style={[styles.background, { opacity: fadeOpacity, transform: [{ translateY: position }] }]}>
      <View style={styles.container}>
        <View style={{ width: '70%' }}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
        <TouchableOpacity onPress={onClose}>
          <AntDesign name='close' color={colors.text} size={24} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

export default WarningNotification;
