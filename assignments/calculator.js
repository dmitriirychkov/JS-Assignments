function calculator(a, b, operator) {
    // 1. Проверка: a и b должны быть числами
    if (typeof a !== "number" || typeof b !== "number") {
        return "Ошибка: параметры должны быть числами";
    }

    // 2. Выбираем действие по оператору
    if (operator === "+") {
        return a + b;
    } else if (operator === "-") {
        return a - b;
    } else if (operator === "*") {
        return a * b;
    } else if (operator === "/") {
        // 3. Проверка деления на ноль
        if (b === 0) {
            return "Ошибка: на ноль делить нельзя";
        }
        return a / b;
    } else {
        // 4. Если оператор не подошёл ни под один вариант
        return "Ошибка: неизвестный оператор";
    }
}

console.log(calculator(10, 5, "+")); // 15
console.log(calculator(10, 5, "-")); // 5
console.log(calculator(10, 5, "*")); // 50
console.log(calculator(10, 5, "/")); // 2
console.log(calculator(10, 0, "/")); // Ошибка: на ноль делить нельзя
console.log(calculator(10, 5, "%")); // Ошибка: неизвестный оператор
console.log(calculator("10", 5, "+")); // Ошибка: параметры должны быть числами
