/* function greet(name) {
    function introduce() {
        console.log(`hai ${name}`);
    }
    return introduce;
}

const closure = greet('jishnu');
function greet(name) {
    function introduce() {
        console.log(`hai ${name}`);
    }
    return introduce;
}

closure(); */
// closure();
// inner function remembers outer variable even if the outer function finishes execution called //! closure.
//*------------------------------------------------------------------------------------------------------------
// function greet(callback) {
//  let name = "jishnu";
//   callback();

//   function inner() {
//     console.log(`the closure also wroked => outer variable ${name}`);
//   }

//   return inner;
// }

// let test = greet(() => console.log("the callback worked")); //? this is an arrow function its the shorter way to write a function using ()=> syntax

// test();
// a function passed as an argument to another function called //! callback function.
//*-----------------------------------------------------------------------------------
// const greet = function () {
//     let name = 'jishnu';
//     console.log(`welcome back ${name}`);
// }

// greet();
// assigning a function to a variable called //! function expression.
//*-----------------------------------------------------------------
// let username = (name, callback) => callback(name);
// let userage = (age, callback) => callback(age);
// let usercontact = (contact, callback) => callback(contact);

// username('jishnu', function (name) {
//     console.log(`i am ${name}`);
//     userage(26, function (age) {
//         console.log(`i am ${age} years old`)
//         usercontact(8848195137, function (contact) {
//             console.log(`you can contact me at ${contact}`)
//         })
//     })
// })
//nesting callback functions deeply is called //! callback hell.
//*--------------------------------------------------------------
/* function greet(user) {
    user();
    return function name() {
        console.log('its an example')
    }
}

const user1 = greet(function () {
    console.log('hello world');
});

user1(); */

// function that takes another function as an argument or returns a function is called //! higher order function.
//*--------------------------------------------------------------------------------------------------------------
// function calculate(num1, num2) {
//     return num1 + num2;
// }

// console.log(calculate(12, 2));
// a function that always return the same output for the same input called //! pure function.
//*-------------------------------------------------------------------------------------------
// let num1 = 5
// function impure(num2,num3) {
//     return num2+num3*num1
// }

// console.log(impure(10, 5));
//a function that depends on or modifies external state or produces side effects called //! impure function.
//*---------------------------------------------------------------------------------------------------------
// (function name() {
//     console.log('this is an imeediate ivoking function');
// })();
// a function that immediatly invokes after being defined is called //! immediate invoking function.
//*-------------------------------------------------------------------------------------------------
/* let count = 1;
function rec() {
    console.log(count)
    count++;

    if (count > 6) {  //* base case.
        return;
    }
    rec();    //?  recursive call.
}
rec(); */
// calling a function inside itself until a condition met is called //! recursion.
//*--------------------------------------------------------------------------------
/* function sum(a) {
    return function (b) {
        return a + b;
    }
}
console.log(sum(4)(3)); */
// making function arguments in to a sequence called //! currying.
//*---------------------------------------------------------------
//?Functions that can be treated like variables are called firstclass functions.
//?In JavaScript functions can be assigned to variables, passed as arguments, and returned from other functions,
//? so JavaScript treats functions as first-class citizens.

//! For Example
// const greet = function () {
//   console.log("welcome");
// };

//* a function without a name called anonymous function and arrow functions are always anonymous function.

// function greet() {
//     let name1 = 'jishnu';
//     let name2 = 'anusree';
//     function user1() {
//         console.log(`hai i am ${name1}`);
//         function user2() {
//             console.log(`hai i am ${name2}`);
//         }
//         user2();
//     }
//     user1();
// }
// greet();

//defining functions inside a function called //! Nested function.
//it can acces outer functions variable becouse of javascript closure.
//*-------------------------------------------------------------------
/* let users = {
    name: 'jishnu',
    age: 25,
}

function greet(greetings) {
    console.log(`${greetings} ${user.name}`);
};

greet.call(users, 'hello'); */

//Invoking the function immediately with a specific 'this' context is called //! .call()
//*--------------------------------------------------------------------------------------
/* let user = {
    name: 'jishnu',
    age: 25,
}

function greet(say) {
    console.log(`${say} ${this.name} you are ${this.age} years old`);
}

greet.apply(user, ['hello']); */
//invoking a function immediately with a specific 'this' context and arguments as an array is called //! .apply()
//*----------------------------------------------------------------------------------------------------------------
/* let user = {
    name: 'jishnu',
}

function greet(welcome) {
    console.log(`${welcome} ${this.name}`);
}

let greetJishnu = greet.bind(user, 'hey ');

greetJishnu(); */
//returns a new function with a specific this context and pre-set arguments is called //! .bind()


/* let user = {
    name:'jishnu'
}

function greet() {
    console.log(this.name);
}

greet.call(user); */ // call will immediatly invoke a function using this context

/* let user = {
    name:'jishnu'
}

function greet(welcome) {
    console.log(`${welcome} ${this.name}`);
}

greet.apply(user, ['hello']);  */// apply will immediatly invoke a function and passing arguments as an array;

/* let user = {
    name:'jishnu'
}

function greet() {
    console.log(this.name)
}

let hai = greet.bind(user); // returns a new function with a pre set values is called .bind

hai() */

/* async function greet() {
    return new Promise((resolve, reject)=>{
        let fetch = false;
        if (fetch) {
            resolve("fetching successfull....");
        }else{
            reject("fetching is failed .....")
        }
    })
}

async function getdata() {
    try {
        let mydata = await greet();
        console.log(mydata);
    } catch (error) {
        console.log('Error: ', error);
    }
}

getdata() */

/* let original = {
  name: "Jishnu",
    address: { city: "Kannur" },
    newob: {
        age:26
    }
};

let shallow = { ...original };

console.log(shallow);
console.log(original);

shallow */

/* const p1 = Promise.resolve(10);
const p2 = Promise.reject("something went wrong");
const p3 = Promise.resolve(30);

Promise.all([p1, p2, p3])
    .then((values) => {
        console.log(values) // [10, 20, 30]
    })
    .catch ((error) => {
        console.log('error',error)
    })
 */

