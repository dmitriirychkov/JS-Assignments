
/*
 * Асинхронность (Asynchronous JavaScript)
 *
 * Асинхронность позволяет продолжать выполнение
 * кода, не дожидаясь завершения операции.
 */

// 1. setTimeout

console.log("start");

setTimeout(function () {
    console.log("async");
}, 1000);

console.log("end");

/*
Результат:
start
end
async
*/

// 2. Когда используется асинхронность

/*
- API-запросы
- Работа с файлами
- Базы данных
- Таймеры
*/

// 3. Promise

function wait() {
    return new Promise(function (resolve) {
        setTimeout(resolve, 1000);
    });
}

// 4. async / await

async function run() {
    console.log("1");

    await wait();

    console.log("2");
}

// run();

/*
Результат при отдельном запуске run():
1
(пауза)
2
*/

// 5. Практическое применение

// async await -> networks (goto(www.google.com))
// async await -> request(https://api.com/v1)
