// Массив создаём один раз, снаружи функций, чтобы обе функции работали с ним
const numbers = [];

// Функция 1: добавляет число в массив
function addNumber(number) {
    numbers.push(number);
    console.log(`Число ${number} добавлено в массив.`);
}

// Функция 2: считает положительные, отрицательные и нули
function analyzeNumbers() {
    let positive = 0;
    let negative = 0;
    let zero = 0;

    for (let n of numbers) {
        if (n > 0) {
            positive++;
        } else if (n < 0) {
            negative++;
        } else {
            zero++;
        }
    }

    console.log(`Всего чисел: ${numbers.length}`);
    console.log(`Положительных: ${positive}`);
    console.log(`Отрицательных: ${negative}`);
    console.log(`Нулей: ${zero}`);
}

// Проверка
addNumber(5);
addNumber(-3);
addNumber(0);
addNumber(10);
addNumber(-7);

console.log(numbers); // [5, -3, 0, 10, -7]

analyzeNumbers();
// Всего чисел: 5
// Положительных: 2
// Отрицательных: 2
// Нулей: 1