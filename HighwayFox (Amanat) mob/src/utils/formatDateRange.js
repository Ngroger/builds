export const formatDateRange = (datetimeLoading, datetimeUnloading) => {
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
    
    // Разбиваем дату и время на составляющие
    const loadingParts = datetimeLoading.split(/[\s,:.-]+/);
    const unloadingParts = datetimeUnloading.split(/[\s,:.-]+/);
    
    // Форматируем даты
    const loadingDate = `${parseInt(loadingParts[0])} ${months[parseInt(loadingParts[1]) - 1]}`;
    const unloadingDate = `${parseInt(unloadingParts[0])} ${months[parseInt(unloadingParts[1]) - 1]}`;
    
    // Форматируем время
    const loadingTime = `${loadingParts[3]}:${loadingParts[4]}`;
    const unloadingTime = `${unloadingParts[3]}:${unloadingParts[4]}`;
    
    // Собираем итоговую строку
    const formattedDateTimeRange = `${loadingDate}, ${loadingTime} - ${unloadingDate}, ${unloadingTime}`;
    
    return formattedDateTimeRange;
}