let mobile = {
    brand : "vivo",
    price : 25000,
    color : "black",
    model : "vivo s24",

    call: function() {
        console.log("calling......")
    }

    // details: function(){
    //     console.log( this.brand + " " + this.model + " " + this.color + " " + this.price);
    // }

}

// mobile.details();
console.log(mobile.brand);
console.log(mobile.price);
mobile.call();




// let mobile = {
//     brand: "Vivo",
//     model: "Vivo S24",
//     price: 25000,
//     discount: 500,

//     showDetails: function() {
//         console.log(this.brand + " " + this.model);
//         console.log("Price:", this.price);
//     },

//     Discount: function() {
//         console.log(this.model);
//         console.log(this.price);
//         console.log(this.discount);
//         console.log("Final Price:", this.price - this.discount);
//     }
// };

// mobile.showDetails();
// mobile.Discount();



function Student(name, age,){
    this.name = name;
    this.age = age;
     


    // this.sayName = function(){
    //     console.log(this.name)

    // }
}

Student.prototype.sayName = function() {
    console.log(this.name);

};


const student1 = new Student("cpn", 21,)  
const student2 = new  Student("Rocky", 25)  
console.log(student1);


student1.sayName();
student2.sayName();    

function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course
}

Student.prototype.sayName = function() {
    console.log(this.name);
};

Student.prototype.sayAge = function() {
    console.log(this.age);
};
Student.prototype.sayCourse = function(){
    console.log(this.course)
}
const studen = new Student("CPN", 21, "html");
const stude = new Student("rocky", 22, "Css");
const stund = new Student("aman", 34, "Javascript")


studen.sayName();
studen.sayAge();
studen.sayCourse();

stude.sayName();
stude.sayAge();
stude.sayCourse();

stund.sayName();
stund.sayAge();
stund.sayCourse()

console.log(Object.getPrototypeOf(student1) === Student.prototype);

// factory function

function createUser(name, age) {
    const discordName = "@" + name;
    const discordNames = "@" + age;

    return {
        name,
        discordName,
        age,
        discordNames,
        
    };
}


const user1 = createUser("CPN", 21);
const user2 = createUser("abhay", 22);
console.log(user1);
console.log(user2);



const calculator = (() => {

    let lastResult = 0;

    const add = (a, b) => {
        lastResult = a + b;
       return lastResult;
    };

    const substract =(a,b) => {
        lastResult = a - b;
        return lastResult;
    };

    const multiply = (a,b) => {
        lastResult = a * b;
        return lastResult;
    }

    const divide = (a ,b)=>{
        lastResult = a%b;
        return lastResult;
    }
      
    

    return {
        add,
        substract,
        multiply,
        divide,
        
        
    };


})();

console.log(calculator.add(10, 5));
console.log(calculator.substract(20, 10))
console.log(calculator.multiply(5, 3))
console.log(calculator.divide(10, 2))




