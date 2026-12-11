// Массив всех рейсов
const flights = [];

// Вспомогательная функция: ищет рейс по номеру и возвращает его индекс в массиве.
// Если рейса нет, возвращает -1.
function findFlightIndex(flightNumber) {
    for (let i = 0; i < flights.length; i++) {
        if (flights[i].flightNumber === flightNumber) {
            return i;
        }
    }
    return -1;
}

// 1. Добавить рейс
function addFlight(flightNumber, destination, departureTime, capacity) {
    const flight = {
        flightNumber: flightNumber,
        destination: destination,
        departureTime: departureTime,
        capacity: capacity,
        passengers: []
    };

    flights.push(flight);
    console.log(`Рейс ${flightNumber} в ${destination} добавлен.`);
}

// 2. Отменить рейс
function cancelFlight(flightNumber) {
    const index = findFlightIndex(flightNumber);

    if (index === -1) {
        console.log(`Рейс ${flightNumber} не найден.`);
        return;
    }

    flights.splice(index, 1); // удаляем 1 элемент начиная с позиции index
    console.log(`Рейс ${flightNumber} отменён.`);
}

// 3. Зарегистрировать пассажира
function registerPassenger(flightNumber, passengerName) {
    const index = findFlightIndex(flightNumber);

    if (index === -1) {
        console.log(`Рейс ${flightNumber} не найден.`);
        return;
    }

    const flight = flights[index];

    if (flight.passengers.length >= flight.capacity) {
        console.log(`На рейсе ${flightNumber} нет свободных мест.`);
        return;
    }

    flight.passengers.push(passengerName);
    console.log(`Пассажир ${passengerName} зарегистрирован на рейс ${flightNumber}.`);
}

// 4. Найти рейс по номеру и вывести информацию
function findFlightByNumber(flightNumber) {
    const index = findFlightIndex(flightNumber);

    if (index === -1) {
        console.log(`Рейс ${flightNumber} не найден.`);
        return;
    }

    const flight = flights[index];
    console.log(`Рейс ${flight.flightNumber}: ${flight.destination}, вылет ${flight.departureTime}, мест ${flight.capacity}, зарегистрировано ${flight.passengers.length}`);
}

// 5. Показать все рейсы
function showAllFlights() {
    if (flights.length === 0) {
        console.log("Рейсов нет.");
        return;
    }

    for (let flight of flights) {
        console.log(`Рейс ${flight.flightNumber}: ${flight.destination}, вылет ${flight.departureTime}, мест ${flight.capacity}, зарегистрировано ${flight.passengers.length}`);
    }
}

// 6. Показать пассажиров рейса
function showFlightPassengers(flightNumber) {
    const index = findFlightIndex(flightNumber);

    if (index === -1) {
        console.log(`Рейс ${flightNumber} не найден.`);
        return;
    }

    const flight = flights[index];

    if (flight.passengers.length === 0) {
        console.log(`На рейсе ${flightNumber} пока нет пассажиров.`);
        return;
    }

    console.log(`Пассажиры рейса ${flightNumber}:`);
    for (let i = 0; i < flight.passengers.length; i++) {
        console.log(`${i + 1}. ${flight.passengers[i]}`);
    }
}

// Проверка
addFlight("SU100", "Москва", "10:30", 2);
addFlight("S7200", "Сочи", "15:45", 3);

registerPassenger("SU100", "Иван");
registerPassenger("SU100", "Ирина");
registerPassenger("SU100", "Олег"); // мест нет

findFlightByNumber("SU100");
showAllFlights();
showFlightPassengers("SU100");

cancelFlight("S7200");
showAllFlights();
findFlightByNumber("S7200"); // не найден