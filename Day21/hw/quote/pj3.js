const topQuotes = [
  "Honesty is the Best Policy - Abhishek Anand",
  "The only way to do great work is to love what you do. – Steve Jobs",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. – Winston Churchill",
  "Believe you can and you're halfway there. – Theodore Roosevelt",
  "You miss 100% of the shots you don’t take. – Wayne Gretzky",
  "Dream big and dare to fail. – Norman Vaughan",
  "Hardships often prepare ordinary people for an extraordinary destiny. – C.S. Lewis",
  "Don’t watch the clock; do what it does. Keep going. – Sam Levenson",
  "It does not matter how slowly you go as long as you do not stop. – Confucius",
  "Everything you’ve ever wanted is on the other side of fear. – George Addair",
  "Start where you are. Use what you have. Do what you can. – Arthur Ashe",
  "The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt",
  "Success usually comes to those who are too busy to be looking for it. – Henry David Thoreau",
  "Don’t be pushed around by the fears in your mind. Be led by the dreams in your heart. – Roy T. Bennett",
  "Act as if what you do makes a difference. It does. – William James",
  "Keep your face always toward the sunshine—and shadows will fall behind you. – Walt Whitman",
  "What lies behind us and what lies before us are tiny matters compared to what lies within us. – Ralph Waldo Emerson",
  "Strive not to be a success, but rather to be of value. – Albert Einstein",
  "Great things never come from comfort zones. – Anonymous",
  "Push yourself, because no one else is going to do it for you. – Anonymous",
  "Your limitation—it's only your imagination. – Anonymous",
];

// let text=document.createTextNode("Hello Coder Army")
// let parent=document.getElementById("box")
// parent.append(text)

// const element=document.createAttribute('id')
// element.value='button'

// let parent=document.getElementById('box')
// parent.children[0].setAttributeNode(element);
// let button=document.getElementById('button')
// button.innerHTML='Generate'
// let element = document.getElementById("quote");
// element.style.color = "red";

// function quote() {
//   let element = document.getElementById("quote");
//   element.style.color = "red";
//   element.style.fontSize = "20px";
//   let index = Math.floor(Math.random() * topQuotes.length);
//   element.innerHTML = topQuotes[index];
// }
// setInterval(quote, 5000);

// let button = document.getElementById("button");
// button.addEventListener("click", () => {
//   let element = document.getElementById("quote");
//   element.style.color = "red";
//   element.style.fontSize = "20px";
//   let index = Math.floor(Math.random() * topQuotes.length);
//   element.innerHTML = topQuotes[index];
// });
const button=document.getElementById('button');
const space=document.getElementById('quote');
button.addEventListener('click',()=>{
  const index=Math.floor(Math.random()*topQuotes.length);

  quote.textContent=topQuotes[index];
})