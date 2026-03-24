// function Person(name, age){
//     this.name = name;
//     this.age = age;
//     console.log(this);
// }

// Person.prototype.talk = function(){
//     console.log(`Hi, my name is ${this.name}`);
// };



// class Person{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     talk(){
//         console.log(`Hi , my name is ${this.name}`);
//     }
// }

// let p1 = new Person("adam", 25);
// let p2 = new Person("haariom",21);



class Person{
    constructor(name, age){
        console.log("person class constructor");
        this.name = name;
        this.age = age;
    }
    talk(){
        console.log(`Hi, I am ${this.name}`);
    }
}

class Student extends Person {
    constructor(name, age, marks){
        console.log("student class constructor");
        super(name, age);// perent class constructor is being called
        this.marks = marks;
    }
}


class Teacher extends Person {
    constructor(name, age, subject){
        
        super(name, age);
        this.subject = subject;
    }
}


let p1 = new Student("adam", 25,65);
let p2 = new Teacher("haariom",43,"physics");


