class person{
    constructor(name){
        this.name = name;
    }
    sayHello(){
        // console.log("Hello" + " " + "my name is" + " " + this.name);
        console.log(`Hello my name is ${this.name}`);
    }
}

const person1 = new person("Cpn")
person1.sayHello();



// class Student {
//     constructor(name, age, course){
//         this.name = name;
//         this.age = age;
//         this.course = course;
//     }
//     introduced(){
//         console.log(`My name is ${this.name} and i am ${this.age} year old and i am reading about this ${this.course} course`  )
//     }
// }

// const student1 =  new Student("cpn", 21 , "java");
// student1.introduced();


class Rectangle {
    constructor(length, width) {
        this.length = length;
        this.width = width;
    }

    getArea() {
        return this.length * this.width;
    }
}

const rectangle1 = new Rectangle(5, 2);
console.log(rectangle1.getArea());



// class person{
//     constructor(name, age){
//         this.name = name;
//         this.age = age;
//     }
//     get info(){
//          return (` ${this.name} is ${this.age} year old`);
//     }
// }

// const person1 = new person("Cpn" , 21)
// console.log(person1.info);

class User{
    constructor(name){
        this.name = name;
    }
    set changeName(newName){
        this.name = newName
    }


}

const user1 = new User("cpn");
console.log(user1.name)
user1.changeName = "Rahul"
console.log(user1.name)



class Person{
     constructor(name){
        this.name = name;

     }
     sayName(){
        console.log(`Hello ${this.name}`)
     }
}

class Student extends Person {
    constructor(name, course){
        super(name)
        this.course = course;
    }
      
    study(){
        console.log(`${this.name} is studing ${this.course}`)
    }
}


const student2 = new Student("cpn", "MERN")
student2.sayName()
student2.study();


// class Person {
//     constructor(name) {
//         this.name = name;
//     }

//     introduce() {
//         console.log(`I am ${this.name}`);
//     }
// }

// class Student extends Person{
     
//         introduce(){
//         console.log(`I am ${this.name} and I am studnet`)
    
        
//     }
    
// }

// const student3 = new  Student("cpn")
// student3.introduce();



class Car {
    introduce() {
        console.log("this is car");
    }
}


class Bike extends Car{
    introduce(){
    super.introduce();
    console.log("this is bike")
    }
}

const bike1 = new Bike();
bike1.introduce()




class BankAccount {
    #Balance;
    

    constructor(balance ,) {
        this.#Balance = balance;

    }
    

     showBalance() {
        console.log(this.#Balance);

    }

    
    
}
     

const account = new BankAccount(5000);


account.showBalance();


