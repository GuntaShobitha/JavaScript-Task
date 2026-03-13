//Task 1  
var  s= "Naveen"
console.log(s); 

//Task 2 
var T="JavaScript"
console.log(typeof(T));

//Task 3
var age = 22 
console.log(typeof(age)); 

//Task 4
var isStudent=true 
console.log(typeof(isStudent));

//Task 5 
var salary 
console.log(salary) 

//Task 6 
let fruits = ["Apple", "Banana", "Orange", "Grapes", "Mango"]
console.log(fruits) 
console.log(fruits[0]) //Task 7 
console.log(fruits[2]) //Task 8 
console.log(fruits[fruits.length-1]) //Task 9 

//Task 10 
let number = [10, 20, 30, 40, 50]
console.log(number[1]) 
console.log(number[3]) 

//Task 11 
let person = {
    name: "Shobitha",
    age: 22,
    city: "Shanthinagar",
    skills: ["HTML", "CSS", "JS"]
};

console.log(person); 

console.log(person.name); //Task 12  

console.log(person.skills[1]); // Task 13 

//Task 14 
let car ={
    brand: "BMW",
    model: "X5",
    price: 600000
};

console.log(car.brand);  

//Task 15 
let fruitCategory ={
    red:["apple","cherry"],
    yellow:["banana","mango"],
    green:["kiwi","grapes"]
}; 
console.log(fruitCategory.yellow) 

//Task 16  Arithmetic operators 
let a = 8
let b=4 
console.log(a+b)
console.log(a-b) //Task 17 
console.log(a*b) //Task 18
console.log(a/b) //Task 19
console.log(a%b) //Task 20 

//Task 21 Exponential operator 
console.log(3**2) 
console.log(2**4) //Task 22

// Task 23 Increment / Decrement 
let num = 5 
num++ 
console.log(num) 

//Task 24 
let sub = 10 
sub-- 
console.log(sub) 

//Task 25 
let x = 6 
let y = x++ 
console.log(x)
console.log(y) 

//Task 26 
let c=4 
let d = ++c 
console.log(c)
console.log(d) 

//Task 27 Assignment Operators 
let value = 10 
value += 5 
console.log(value)  

//Task 28 
let values = 20 
values -= 3 
console.log(values)  

//Task 29 
let value1 = 6 
value1 *= 2 
console.log(value1) 

//Task 30 
let value2 = 20 
value2 %=3 
console.log(value2) 
 
//Task 31 Comparison Operators
console.log(10=="10")
console.log(10==="10") //Task 32 
console.log(15 > 20) //Task 33 
console.log(5<=5) //Task 34 

// Task 35 Logical Operators
console.log(10>5 && 5>2) 
console.log(10 < 5 || 8>2) //Task 36 
console.log(!(5==="5"))//Task 37 

//Task 38 Ternary Operator
let age1 = 20 
age1 >= 18 ? console.log("Adult") : console.log("Minor") 

//Task 39 
let password = 1 
password === 1 ? console.log("Login success") : console.log("Wrong password") 

//Task 40 String Operators 
let firstName = "Spider"
let lastname = "Man" 
console.log(firstName+lastname)
console.log(`${firstName} ${lastname}`)