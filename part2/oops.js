/* class Animal {  // parent class
    constructor(breed) {
        this.breed = breed;
    }
    bark() {
        return `${this.breed} will make sound`
    }
}

class Dog extends Animal{ //child class  //! extends key word wil connect the parent class to the child class
    sound() {
        return `${this.breed} will bark`;
    }
}

let mydog = new Dog('dash dog');

let mycat = new Animal('cat');

console.log(mycat.bark()); 



console.log(mydog.sound());

console.log(mydog.bark()); */

// a child class can always acces to the perants class properties and methods called //!inheritence.
// only child class can inherit from parent class . parent class cannot acces childe class
/* class users{
    #name;
    constructor(name, age) {
        this.#name = name
        this.age = age;
    }

    getname() {
        return`name is ${this.#name}`
    }
}


let newuser = new users('abac', 25);


console.log(newuser.getname()); */
// hiding an internal data using # and only allowing to be accessed through a method is called //! Encapsulation.

/* class coffiemechine{
    makingcoffie() {
        this.#brewcoffe();
        this.#pouringwater();
        console.log('your coffe is ready');
    }

    #brewcoffe() {
        console.log('coffie brewing....')
    }
    #pouringwater() {
        console.log(`pouring the water`);
    }
}

let test1 = new coffiemechine()

test1.makingcoffie() */
//hiding complex details and showing esenstial info to the user is called //!abstraction

/* class Animal{
    constructor(name) {
        this.name = name;
    }
    makesound() {
        console.log(`${this.name} makes a sound`);
    }
}

class dog extends Animal{
    makesound() {
        console.log(`${this.name} will bark`);
    }
}

let mydog = new dog('dog');

mydog.makesound()

class cat extends Animal{
    makesound() {
        console.log(`${this.name} will meww..`)
    }
}

let mycat = new cat('cat');

mycat.makesound(); */
// same method will act diffrently depending on their object and class is called //!polimorphisum

/* class person{
  name="jishnu";
  getname(){
    console.log(this.name + "hai");
  }
}

class user extends person{
  
}

 */