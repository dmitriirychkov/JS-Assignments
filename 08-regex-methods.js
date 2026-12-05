/*
test() true/false Проверка
match() Массив/null Найти значение
replace() Новая строка Заменить
 */

let email = "test@test.com";
let regex = /@/;

// test - просто проверить
console.log(regex.test(email)); // true

// match - вытащить домен
let domain = email.match(/@(.+)/); // находит @ и всё, что идёт после него
console.log(domain[1]); // test.com

// replace - скрыть часть email
let hidden = email.replace(/(.{2}).+(@.+)/, "$1***$2"); // берёт первые два символа, пропускает середину и берёт домен (@...).
console.log(hidden); // te***@test.com