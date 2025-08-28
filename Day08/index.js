 const arr = [2,35,1,8,9,"rohit",true,8];
//  delete arr[0];
//  console.log(arr) 
// console.log(arr[1]);
// console.log(arr.at(-2));
// // at is latest, negative index le leta hai
// console.log(arr.length);
// // length
// // helpful
const newarr = structuredClone(arr);   //it creates deep copy of arr
// console.log(newarr==arr);

// push, add element at end

// arr.push(30);
// arr.push(50);
// console.log(arr);

// // pop , pop(remove) the last element from array
// arr.pop();
// arr.pop();
// arr.pop();
// console.log(arr);

// // unshift , add element at start

// arr.unshift(10);
// arr.unshift(30);
// console.log(arr);

// // shift, delete element from start
// // [2,35,1,8,9,"rohit"];
// arr.shift();
// console.log(arr);

// // delete operation
// // [hole,2,35,1,8,9,"rohit"];
// delete arr[0];
// console.log(arr);

//  console.log(arr);
//  console.log(arr.indexOf(8))
 //console.log(arr.lastIndexOf(8));  //it returns result
//console.log(arr.includes(10));  //it returns boolean values

// slice
// console.log(arr);
// let a = arr.slice(2,5);  //it doesnot include outer index  shallow copy original not affected
// console.log(a);          //it also includes negative index
// console.log(arr);

// splice
// console.log(arr);
//arr.splice(starting_index,length)
//  let newsplice = arr.splice(2,6);  
//  console.log(newsplice);
// console.log(arr);
// splice(starting_index,total_element_delete,add value)
// arr.splice(2,0,"money",90);
// console.log(arr);
// console.log(arr.toString());
// console.log(arr.join("*"));


// Create an Array
const fruits = ["Banana", "Orange", "Apple", "Mango"];

// At position 2, remove 1 item, add "Lemon" and "Kiwi"
//console.log(fruits.splice(2, 1, "Lemon", "Kiwi"));
//console.log(fruits)


// concat//    use spread operator
let arr1 = [2,35];
let arr2 = [5,12];
let arr4 = [23,432,[1123,31]];

let arr3=[...arr1,...arr2,...arr4.flat(2)]
//console.log(arr3)
// let arr3 = arr1.concat(arr2,arr4);
// console.log(arr3[6]);
// arr1.push(arr4);
// console.log(arr1[2][0]);

// 2d array
// let arr = [1,2,3,4,5,6,7,8,9];
// let arr2d = [[1,2,3,[23,432,123,[331,123,123]]],[4,5,6],[7,8,9]];
// // flat ka use to convert into 1d array
// let newarr = arr2d.flat(3);
// [1,2,3]
// [4,5,6]
// [7,8,9]
// console.log(newarr);


let abc = [2,1,4,1];
//console.log(Array.isArray(abc));

// let ac = new Array(10);
// console.log(ac.length);

