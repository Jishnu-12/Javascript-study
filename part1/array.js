/* let teaFlavors = ["grean tea", "black tea", "oolong tea"];

let firstTea = teaFlavors[0];

console.log(firstTea);
 */
//! accessing an array element
//*----------------------------

/* let teaTypes = ['herbal tea', 'white tea', 'masala tea'];

teaTypes[1] = 'jasmine tea';

console.log(teaTypes); */

//!changing an array element.
//*--------------------------
/* let arr = ['apple', 'orange', 'banana'];

arr.splice(2,1, 'changed');

console.log(arr); */

// .splice(index, deleteCount, newItem) → used to add, remove, or replace elements in an array.
// It modifies (changes) the original array directly. //! splice method.
//*------------------------------------------------------------------------------------
/* let arr = ['apple', 'orange', 'banana','pinaplle'];

let arr1 = arr.slice(1,3);

console.log(arr1);
console.log(arr); */

// .slice(start, end) returns a new array containing elements from start to end (excluding end).
// Does NOT modify the original array.//! slice method
//*--------------------------------------------------------------------------------

/* let arr = ['apple', 'banana', 'orange'];

arr.push('item1', 'iem2') //? we can add multiple elements on the last index of an array.
delete arr[1]
arr[1] = 'changed';
arr.pop(); //? this will remove last index item from an array.
console.log(arr); */

// we can add multiple elemns on the last index of an array using //! .push() method.
//*----------------------------------------------------------------------------------

/* let vehicle = ['car', 'bike', 'train'];

vehicle.shift(); //? this will remove first index item from an array.

vehicle.unshift('item1', 'item2'); //? we can add multiple elements on the first index of an array.

console.log(vehicle); */
//we can add and remover array first index items using //! shift() and unshift() method.
//*---------------------------------------------------------------------------------------

/* let number = [1, 2, 3, 4, 5, 6];

let even = number.map(function (num) {
    return num * 2;
})

console.log(even); */

//?second example.

/* let users = ['user1', 'user2', 'user3',];

let greet = users.map(function (name) {
    return "hello " + name;
});

console.log(greet); */
// .map() method creates a new array by applying a function to each element of the original array .//! .map()
//*----------------------------------------------------------------------------------------------------------
/* let arr = ['item1', 'item2', 'item3', 'item4'];

let newArr = arr;
newArr.pop()
console.log(arr);
console.log(newArr); */
//creating a soft copy of an array using assinging it to a variable if i make any changes in new array it will modify the original array.
//*--------------------------------------------------------------------------------------------------------------------------------------
/* let arr1 = ['item1', 'item2'];
let arr2 = ['item3', 'item4'];

let newArr = arr1.concat(arr2);

console.log(newArr); */
// compaining multiple arrays using //!concat().
// this will return a new array and does not modifies original array.
//*------------------------------------------------------------------
/* let arr = ['item1', 'item2', 'item3'];

let items = arr.join();

console.log(items); */
//if we wants to join all elements of an array in to a single string we can use //! .join();
//*-------------------------------------------------------------------------------------------
/* let arr = [1, 2, 3, 4, 5];

arr.forEach(function (num) {
    console.log(num * 2)
}) */
//runs a function for each element without returning a new array //! forEach.
//*--------------------------------------------------------------------------
/* let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let evenNumbers = numbers.filter(function (num) {
    return num % 2 == 0;
})

console.log(evenNumbers); */
// returns a new array that pass the test condition //! filter().
//*--------------------------------------------------------------

/* let numbers = [1, 2, 3, 4, 5];

let total = numbers.reduce( (num1, num2)=> { //?accumilator.
    return num1 + num2;
})

console.log(total); */
//reduce an array to a single values using a callback function is called //! .reduce().
//*------------------------------------------------------------------------------------

/* let arr = ['apple', 'ball', 'cat', 'dog'];

console.log(arr.indexOf('cat')); */
// to find an index number of a value we can use //! .indexof()
//*-------------------------------------------------------------

/* let arr = ['apple', 'orange', 'banana'];

let find = arr.includes('orange');

console.log(find); */
// finding a value is exsist in array or not using //! indexof().
//*--------------------------------------------------------------

/* let arr = [1, 2, 3, 4, 5, 6, 7, 5, 8, 5, 5];

let target = 5;

let found = "";

for (let i = 0; i < arr.length; i++){
    if (arr[i] === target) {
      found += i+1+',';
    }
}

console.log(`number${target} found at ${found}`); */
//position finding //! questions
//*-----------------------------

/* let arr = ['tom', 'bob', 'jacob', 'vishnu'];

let greet = arr.map(function (name,index) {
    if (index === 3) {
        console.log(`welcome ${name}`)
    }
}) */

/* let arr = ['jishnu', 'bob', 'tom', 'anu', 'vishnu'];

function greet(name,index) {
    if (index === 2) {
        console.log(`hai ${name}`);
    }
}


let hai = arr.map(greet); */


/* let users = ['jishnu', 'vishnu', 'anusree', 'ranjith', 'beena'];


let name = users.map((n)=> n.toUpperCase())

console.log(name); */
//?map questions;

/* let num1 = 'jishnu';

let num2 = 'vishnu';

[num1, num2] = [num2, num1];

console.log(num2)
 */

/* let arr = ['jishnu', 25,8848195137,9048861457, 'gokulam House', 'mayyi'];

 let [name, age,contact1,contact2, ...adress] = arr; //?--> array destructuring 
[contact1, contact2] = [contact2, contact1]; //??--> swaping 2 elements using array destructuring
function greet(user) {
    console.log(`welcome ${user}`);
}

let adr =String(adress) //??--> Manuel type conversion 

