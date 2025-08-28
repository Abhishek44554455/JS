// let add = document.getElementById("add");
// let sub = document.getElementById("sub");
// let mul = document.getElementById("mul");
// let div = document.getElementById("div");

// add.addEventListener("click", () => {
//   let num1 = document.getElementById("number1");
//   let value1 = Number(num1.value);

//   let num2 = document.getElementById("number2");
//   let value2 = Number(num2.value);
//   let add = value1 + value2;
//   let result = document.getElementById("result");
//   result.textContent = add;
// });

// sub.addEventListener("click", () => {
//   let num1 = document.getElementById("number1");
//   let value1 = Number(num1.value);

//   let num2 = document.getElementById("number2");
//   let value2 = Number(num2.value);
//   let sub = value1 - value2;
//   let result = document.getElementById("result");
//   result.textContent = sub;
// });

// mul.addEventListener("click", () => {
//   let num1 = document.getElementById("number1");
//   let value1 = Number(num1.value);

//   let num2 = document.getElementById("number2");
//   let value2 = Number(num2.value);
//   let mul = value1 * value2;
//   let result = document.getElementById("result");
//   result.textContent = mul;
// });

// div.addEventListener("click", () => {
//   let num1 = document.getElementById("number1");
//   let value1 = Number(num1.value);

//   let num2 = document.getElementById("number2");
//   let value2 = Number(num2.value);
//   let div = value1 / value2;
//   let result = document.getElementById("result");
//   result.textContent = div;
// });


const plus=document.getElementById('add')
const input1=document.getElementById('number1')
const input2=document.getElementById('number2')
const buttonRoot=document.getElementById('buttonRoot')
const buttons = document.querySelectorAll('button');
const result=document.getElementById('result')


// console.log()
//  function add(){
   
//  }

buttonRoot.addEventListener('click',(event)=>{
const value1=Number(input1.value)
const value2=Number(input2.value)
 
  // console.log(value1)
  // console.log(value2)
  console.log(event.target.id)
  //  let val=event.target.id;
  //   console.log(val)
  if(event.target.id= '+'){
    let ans =value1+value2;
    result.innerText=ans
  }
  else if(event.target.id= '-'){
    let ans =value1-value2;
    result.innerText=ans
  }
  else if(event.target.id= '*'){
    let ans =value1*value2;
    result.innerText=ans
  }
  else if(event.target.id= '/'){
    let ans =value1/value2;
    result.innerText=ans
  }
  else{
    result.innerText=`NaN`
  }
  
  
  
  
   
      // 
      // result.innerHTML='ans'
  
})
// add.addEventListener('click',()=>{
//     console.log(add)
// })
