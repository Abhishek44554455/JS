const color=['red','blue','green','yellow','orange']
const body=document.body;
const button=document.getElementById('button')

Array.forEach(()=>{
    button.addEventListener('click',()=>{
        console.log(button)
        let index=Math.floor(Math.random()*color.length)
        body.style.backgroundColor=color[index];
    })
})

    
