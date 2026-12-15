
// 1. Оголошення змінних різних типів

let age = 20;
let userName = "Олександр";
let isStudent = true;
let hobbies = ["games", "programming", "music"];

const user = {
    name: "Олександр",
    age: 20,
    city: "Одеса"
};

// Виводимо значення та їхні типи
console.log("1. Типи даних:");

console.log("age:", age, "| type:", typeof age);
console.log("name:", userName, "| type:", typeof userName);
console.log("isStudent:", isStudent, "| type:", typeof isStudent);
console.log("hobbies:", hobbies, "| type:", typeof hobbies);
console.log("Це масив:", Array.isArray(hobbies));

console.log("user:", user, "| type:", typeof user);


// 2. Повторне присвоєння та мутація об'єкта

console.log("\n2. Повторне присвоєння та мутація:");

let number = 10;

console.log("Число до зміни:", number);

number = 25;

console.log("Число після зміни:", number);

// Змінюємо властивість об'єкта, оголошеного через const
console.log("Об'єкт до зміни:", user);

user.age = 21;

console.log("Об'єкт після зміни:", user);


// 3. Форматування числа

console.log("\n3. Форматування числа:");

const price = 125.5;
const formattedPrice = price.toFixed(2);

console.log("Початкове число:", price);
console.log("Відформатоване число:", formattedPrice);
console.log("Тип результату:", typeof formattedPrice);


// 4. Числові граничні випадки

console.log("\n4. Числові граничні випадки:");

const invalidNumber = Number("hello");

console.log("Результат перетворення:", invalidNumber);
console.log("Чи є результат NaN:", Number.isNaN(invalidNumber));

// Number і BigInt не можна безпосередньо додавати, оскільки це різні числові типи. Наприклад, 10 + 5n викличе TypeError.
// Для обчислення потрібно привести значення до одного типу.


// 5. Арифметика BigInt

console.log("\n5. Арифметика BigInt:");

let bigNumber = 123n;

console.log("Початкове значення:", bigNumber);

bigNumber = bigNumber + 1n;

console.log("Після додавання 1n:", bigNumber);
