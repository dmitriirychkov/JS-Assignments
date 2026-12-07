function getSeason(month, temperature) {
    // 1. Проверка типов: только числа
    if (typeof month !== "number" || typeof temperature !== "number") {
        return "Неверный Тип данных";
    }

    // 2. Проверка диапазона месяца: от 1 до 12
    if (month < 1 || month > 12) {
        return "Ошибка - такого месяца нету";
    }

    // 3. Определяем сезон
    if ((month === 12 || month === 1 || month === 2) && temperature <= 5) {
        return "Зима";
    } else if (month >= 3 && month <= 5 && temperature < 20) {
        return "Весна";
    } else if (month >= 6 && month <= 8 && temperature > 20) {
        return "Лето";
    } else if (month >= 9 && month <= 11 && temperature >= 5 && temperature <= 20) {
        return "Осень";
    } else {
        return "Несоответствия сезона";
    }
}

console.log(getSeason(1, -10));    // Зима
console.log(getSeason(4, 10));     // Весна
console.log(getSeason(7, 25));     // Лето
console.log(getSeason(10, 12));    // Осень
console.log(getSeason("7", 25));   // Неверный Тип данных
console.log(getSeason(7, 5));      // Несоответствия сезона
console.log(getSeason(13, 10));    // Ошибка - такого месяца нету
