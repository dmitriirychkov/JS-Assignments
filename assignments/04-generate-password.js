const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";

function generatePassword(length) {
    let password = "";

    for (let i = 0; i < length; i++) {
        // случайный индекс от 0 до (длина строки - 1)
        const randomIndex = Math.floor(Math.random() * charset.length);

        // берём символ по этому индексу и добавляем к паролю
        password += charset[randomIndex];
    }

    return password;
}

console.log(generatePassword(4));  // например: *j6x
console.log(generatePassword(8));  // например: 8b4mFRce
console.log(generatePassword(12)); // например: NU@PZ0llfxAq
