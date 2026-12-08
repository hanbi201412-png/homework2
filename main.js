let a = +prompt("Первое число");
let b = +prompt("Второе число");
let c = prompt("Операция");

if (c == "+") {
    alert(a + b);
} else if (c == "-") {
    alert(a - b);
} else if (c == "*") {
    alert(a * b);
} else if (c == "/") {
    alert(a / b);
}

let num = +prompt("Введите число");

if (num % 2 == 0) {
    alert("Чётное");
} else {
    alert("Нечётное");
}

let login = prompt("Логин");
let password = prompt("Пароль");

if (login == "admin" && password == "1234") {
    alert("Добро пожаловать");
} else {
    alert("Ошибка");
}

let age = +prompt("Введите возраст");

if (age < 7 || age > 65) {
    alert("Бесплатно");
} else {
    alert("300 рублей");
}

let color = prompt("Введите цвет");

if (color == "красный") {
    alert("Стой");
} else if (color == "жёлтый") {
    alert("Жди");
} else if (color == "зелёный") {
    alert("Иди");
} else {
    alert("Нет такого цвета");
}

let secret = 4;
let guess = +prompt("Угадай число от 1 до 5");

if (guess == secret) {
    alert("Угадал");
} else if (guess < secret) {
    alert("Больше");
} else {
    alert("Меньше");
}