// document.querySelector(".card").addEventListener("click", (e)=>{
//     // console.log(e.target);
//     const parentCard = e.target.parentElement
//     console.log(parentCard);
    
// })


// document.querySelectorAll("button").forEach((btn)=>{
//     btn.addEventListener("click", (e)=>{
//         console.log(e.target.style.color = "red");
//     })
// })



// parentElement
// const btn = document.querySelector("#btn")
// btn.addEventListener("click", (e)=>{
//     console.log(e.target.parentElement.style.color ="red");
// })


// children
const box = document.getElementById("box");
// console.log(box.children);

for(let i = 0; i < box.children.length; i++ ){
    box.children[i].classList.add("active")
}
