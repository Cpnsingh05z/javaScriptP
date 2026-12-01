// const element = document.querySelector("#container")

// element.style.backgroundColor = "red";
// element.style.fontSize = "50px";
// element.style.margin = "20px";
// element.style.width = "100%";


let arr = [10, 20,30,40,50,60];

//  arr.forEach(function(item){
arr.forEach(item11=>{                   
console.log(item11);
 }

)
console.log(arr);

// //find  first index of value
let fruits = ["apple", "banana", "mango", "banana", "orange"];
console.log(fruits.indexOf("banana"));
console.log(fruits.lastIndexOf("banana"))

//includes-check element is present or not
let fruit= ["apple", "banana", "mango", "orange"];
console.log(fruit.includes("mango"));


// //find()

let usersss = [
    { id: 1, name: "John" },
    { id: 2, name: "Pete" },
    { id: 3, name: "Mary" }
];

let uses = usersss.find(item=>item.id==2)
console.log(uses);
console.log(uses.name)


// let arr1 = ["apple", "mango", "banana"];
// arr1.forEach(item=>{
//     console.log(item)
// })

// let number = [1,2,3,4,5];
// let resul = number.map(item=>item*2)
// console.log(resul);

    
let number = [10, 2, 5, 1, 20];

let resss = number.sort((a,b)=>a-b)
console.log(resss);

    
    
    
 
let names = "Rahul, Amit, Neha, Priya";
console.log(names.split(","));


let name= ["Rahul", "Amit", "Neha", "Priya"];

console.log(name.join(","))


//reduce() use karke sabhi numbers ka total nikalo
let numbers = [10, 20, 30, 40, 50];
let results = numbers.reduce((sum, current) => sum + current , 0)
console.log(results)


let value = [10, 20, 30];
console.log(Array.isArray({})); //  false

console.log(Array.isArray([]));//true


let values = "Hello";
console.log(Array.isArray(values))//false


// // filter
let numberss = [10, 15, 20, 25, 30, 35];
let re = numberss.filter(numberss => numberss >20)
console.log(re);


// let numb = [2, 4, 6, 8, 10];
// let re = numb.map(item => item*3)
// console.log(re)



let users = [
  { id: 1, name: "John", age: 20 },
  { id: 2, name: "Pete", age: 25 },
  { id: 3, name: "Mary", age: 22 }
];

let result = users.map(item => item.name);

console.log(result);




let u = [
  { id: 1, name: "John", age: 20 },
  { id: 2, name: "Pete", age: 25 },
  { id: 3, name: "Mary", age: 22 }
];

let r = u.map(item=> ({
    name:item.name, 
    age:item.age,
    
    

}));
console.log(r)


let userss= [
  { name: "John", age: 30 },
  { name: "Pete", age: 20 },
  { name: "Mary", age: 25 }
];
let res = userss.sort((a,b) => a.age - b.age)
console.log(res)

// find average

let user = [
  {name: "cpn", age:25},
  {name: "rocky", age:25},
  {name: "aman", age:25},
  {name: "raman", age:22},
  {name:"anuj", age:28},
  
  
] 
let total = user.reduce((sum, current) => sum + current.age,0)
let avg = total/user.length;
console.log(avg);

// Aisa object banao jisme id key ho
let use = [
  { id: 1, name: "John" },
  { id: 2, name: "Pete" },
  { id: 3, name: "Mary" },
  {id:4, name:"Amit"}
];

let ress = use.reduce((obj, user)=>{
  obj[user.id] = user;
  return obj;
}, {})
console.log(ress);
