// 1.Write an arrow function to calculate the sum of all elements in an array.//

const sumArray = arr => arr.reduce((sum, num) => sum +num,0);
console.log(sumArray([2,5,6,-10,30]));

// 2. Program to calculate the factorial of a nummber using 'for' and 'while' loop. //
//with for loop
const forCalcFact = num => {
    let fact = 1;
    for (let i = num; i > num; i--){
        fact *= i;
    }
    console.log(`Using for loop , factorial of ${num} is: `)
    return fact;
};
console.log(`${forCalcFact(10)}`);

//with while loop
const whileCalcFact = num => {
    let fact = 1;
    let i = num;
    while(i>0){
        fact *=i;
        i--;
    }
    console.log(`Using WHILE loop, factorial of ${num} is: `)
    return fact;
};
console.log(`${whileCalcFact(10)}`);

//3. Write a function to check if a string is a palindrome.
function isPalindrome(str)
{
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    return cleaned === cleaned.split("").reverse().join("");
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));

//4. Difference between var, let and const inside a loop

// var (function-scoped)
for (var i = 0; i < 3; i++) 
{
    console.log("var inside loop:", i);
}
console.log("var outside loop:", i); // Accessible

// let (block-scoped)
for (let j = 0; j < 3; j++) 
{
    console.log("let inside loop:", j);
}
// console.log(j); //  ReferenceError

// const (block-scoped, value cannot change)
for (const k of [1, 2, 3])
{
    console.log("const inside loop:", k);
}

// 5. Create an arrow function that returns an object and use template literals to print:
//                 Hello, my name is ___ and I am ___ years old.


const createUser = (userName, age) => { 
    return {
        name: userName,
        age: age
    }
};

user = createUser("Sandy", 25);
let {name, age} = user;
console.log(`Hello, my name is ${name} and I am ${age} years old.`);


// 6. Check for Index.html

// 7. Write a function using rest parameters that accepts any number of arguments and returns their product.

function multiplyAll(...numbers) 
{
  return numbers.reduce((product, num) => product * num, 1);
}

console.log(multiplyAll(2, 3, 4, 5));

// 8. Copy an object using the spread operator and modify one property.

const student = {
  name: "Ram",
  age: 20,
  marks: 80
};

const updatedStudent = {
  ...student,
  marks: 90
};

console.log(updatedStudent);

// 9. Convert an array of strings to uppercase using map().

const fruits = ["apple", "banana", "mango"];

const upperFruits = fruits.map(fruit => fruit.toUpperCase());

console.log(upperFruits);


// 10. Remove duplicate elements from an array.

const numbers = [1, 2, 2, 3, 4, 4, 5];

const uniqueNumbers = [...new Set(numbers)];

console.log(uniqueNumbers);

// 11. Sort an array of objects based on age or marks.

const students = [
  { name: "A", age: 22, marks: 85 },
  { name: "B", age: 20, marks: 90 },
  { name: "C", age: 21, marks: 78 }
];

// Sort by age
students.sort((a, b) => a.age - b.age); //ascending order
console.log(students);

// Sort by marks
students.sort((a, b) => b.marks - a.marks); //ascending order
console.log(students);

// 12. Loop through object properties using for...in

const person = {
  name: "Reynij",
  age: 22,
  city: "Kathmandu"
};

for (let key in person) 
{
    console.log(`${key}: ${person[key]}`);
}