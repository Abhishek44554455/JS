// let obj1 = {
//     a:1,
//     b:2
// }

//   let obj2 = obj1;
// // shallow copy=A shallow copy creates a new object or array and copies the top level properties from the original.both the original and copied object will point to the same nested objects in memory
// obj2.a=10;
//console.log(obj2, obj1);

// // //  deep copy =it creates completely independent copy of an object or array.This ensures that changes madde to one object do not affect other ..
//  let obj3 = structuredClone(obj1);
//  obj3.a = 20;
//  console.log(obj3, obj1);


//Nested object
const user = {
    name:"Rohit",
    balance: 420,
    address: {
        pincode: 246149,
        city: "kotdwar"
    }
}
//console.log(user.address.pincode)
 //console.log(user.address.pincode);
// //  structureclone

//  const user2 = Object.assign({},user);
//  console.log(user2);                             //assign creates shallow copy
//  user2.address.pincode = 321314;
// console.log(user.address.pincode);
// console.log(user);

 //Destructruing of an object
let obj = {
    name: "Rohit",
    money: 430,
    balance: 30,
    age: 20,
    aadhar: "hfdsiohsai"
};

// const {name, balance, age} = obj;
//  console.log(name,balance,age)
//const {name:full_name , balance: amount, age:Umar} = obj;
// console.log(full_name,Umar,amount)
const {name, age,...obj1} = obj;
//console.log(name,age,...obj1)      why its not working properly
//console.log(obj1);

const arr = [3,2,1,5,10];
//const [first,second] = arr;
const [first,second, ,third] = arr;
//console.log(first,second,third)
//const [first,second,...third] = arr;
//console.log(third);



// let obj = {
//         name: "Rohit",
//         age: 20,
//         arr: [90,40,60,80],
//         address: {
//             pincode:246149,
//             city:"Kotdwar",
//             state: "uk"
//         }


// };

// const {address:{pincode, city}} = obj;
// const {arr: [first]} = obj;
// console.log(first);

// let user = {
//     name: "Rohit",
//     amount: 420,
//     greet: function(){
//         console.log("Hello COder Army");
//     },
//     meet: function(){
//         return 20;
//     }
// }

// console.log(user.greet());
// console.log(user.meet());

// let obj = {
//     name:"Rohit",
//     amount:420,
//     greet: function(){
//         return 10;
//     }
// }


// console.log(obj.toString())
// // arr is an object
// let arr = [2,3,1,8];
// arr.push(10);






