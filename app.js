// 1---------------------------------------------------------------------------------------1
// let n = prompt("So'z kiriting");

// const user = {
//   age: 34,
//   job: "Level up",
//   name: "Abdujabbor",
// };

// console.log(user[n]);
// 2---------------------------------------------------------------------------------------2
// function getUserInfo(user) {
//   return `Foydlanuvchi ismi: ${user.name}, yoshi: ${user.year}`;
// }

// const user = {
//   name: "Ali",
//   year: 25,
// };;

// alert(getUserInfo(user));
// 3---------------------------------------------------------------------------------------3
// function addTax(product) {
//   product.priceWithTax = product.price * 1.12;
//   return product;
// }

// const product = {
//   name: "Telefon",
//   price: 1000,
// };

// console.log(addTax(product));
// 4---------------------------------------------------------------------------------------4
// const car = {
//   model: "Cobalt",
//   year: 2022,
//   color: "Oq rang",
// };

// function carInfo(car) {
//   return `Modeli  ${car.model}\nYili: ${car.year} \nRangi ${car.color}`;
// }

// carInfo(car);

// alert(carInfo(car));
// 5---------------------------------------------------------------------------------------5
// function getTotalSalary(emp1, emp2) {
//   const yigindi = emp1.salary + emp2.salary;
//   alert(`Umumiy oylik: ${yigindi}`);
// }

// const salary1 = {
//   name: "Vali",
//   salary: 1000,
// };

// const salary2 = {
//   name: "Ali",
//   salary: 1500,
// };

// getTotalSalary(salary1, salary2);

// const car = {
//   model: "Cobalt",
//   distance: 150,
//   time: 3,
// };
// 6---------------------------------------------------------------------------------------6
// function calculateSpeed(car) {
//   let speed = car.distance / car.time;
//   return speed;
// }

// calculateSpeed(car);

// alert("O'rtacha tezlik " + calculateSpeed(car));

// function calculateVolume(cube) {
//   cube.volume = Math.pow(cube.side, 3);
//   return cube;
// }

// const result = calculateVolume({ side: 5 });

// console.log(result);

// const user = {
//   password: "12345678",
// };
// 7---------------------------------------------------------------------------------------7
// function isPasswordStrong(user) {
//   return user.password.length >= 8;
// }

// alert(isPasswordStrong(user));

// const person = {
//   name: "Laylo",
//   age: 20,
// };
// 8---------------------------------------------------------------------------------------8
// function calculateBirthYear(person) {
//   let currentYear = 2025;
//   let ayir = currentYear - person.age;
//   return ayir;
// }

// calculateBirthYear(person);

// let yil = calculateBirthYear(person);
// alert("Sizning yilingiz: " + yil);
// 9---------------------------------------------------------------------------------------9

// const book = { title: "JS Fundamentals", author: "Abdulloh" };
// function checkProperty(obj, key) {
//   return key in obj;
// }
// 10---------------------------------------------------------------------------------------10
// const result = checkProperty(book, "author");

// console.log(result);

// function isItSealed(obj) {
//   if (Object.isSealed(obj)) {
//     alert("Sealed");
//   } else {
//     alert("Not Sealed");
//   }
// }

// const phone = { name: "iPhone" };
// Object.seal(phone);
// isItSealed(phone);
// 11---------------------------------------------------------------------------------------11
// function addProperty(obj, key, value) {
//   if (Object.isSealed(obj)) {
//     alert("cannot add new property");
//   } else {
//     obj[key] = value;
//     alert("Property qo'shildi: " + key + " = " + value);
//   }
// }

// const obj = {
//   name: "Ali",
// };

// addProperty(obj, "age", 20);
// // -------------------------------------------
// // Object.seal(obj);

// // addProperty(obj, "city", "Tashkent");
// // -------------------------------------------
// console.log(obj);
// end---------------------------------------------------------------------------------------end
