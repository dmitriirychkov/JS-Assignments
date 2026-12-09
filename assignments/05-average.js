// Массив создаём один раз, снаружи функций
const numbers = [];

// Функция 1: добавляет число в массив и пишет сообщение
function addNumber(number) {
    numbers.push(number);
    console.log(`Число ${number} занесено в массив.`);
}

// Функция 2: считает среднее значение по массиву
function calculateAverage() {
    let sum = 0;

    for (let n of numbers) {
        sum += n;
    }

    const average = sum / numbers.length;

    console.log(`Среднее значение: ${average.toFixed(2)}`);
}

// Проверка
addNumber(5);
addNumber(10);
addNumber(7);

console.log(numbers); // [5, 10, 7]

calculateAverage(); // Среднее значение: 7.33