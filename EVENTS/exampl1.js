// Q1️⃣ Button Text Change
// Create a button.
// When the user clicks the button, the button text should change to "Clicked".

// let btn1=document.getElementById("btn1");
// btn1.addEventListener("click",()=>btn1.textContent="Clicked");

// Q2️⃣ Div Size Change
// Create a <div> with fixed width and height.
// When the user clicks the div, it should increase its size.

// let btn2=document.getElementById("btn2");
// btn2.addEventListener("click",()=>btn2.style.cssText=`width:500px;height:500px;`);

// Q3️⃣ Like Button Toggle ❤️
// Create a heart (❤️) button.
// On each click:
// First click → heart turns red
// Second click → heart turns gray

// let btn5=document.getElementById("btn5");
// btn5.addEventListener("click",()=>{
//     btn5.textContent="❤️";
// })
// btn5.addEventListener("dblclick",()=>{
//     btn5.textContent="🧡";
// })

// Q4️⃣ Click Counter
// Create a button and a paragraph.
// Each time the button is clicked, increase the count and display it.

// let btn3=document.getElementById("btn3");
// let p=document.getElementById("p");
// let x=1;
// btn3.onclick=()=>p.textContent=`${x++}`;

// Q5️⃣ Image Blur on Hover
// Create an image.
// When the mouse enters the image, apply a blur effect
// When the mouse leaves, remove the blur

// let im1=document.getElementById("im");
// im1.addEventListener("mouseover",()=>im1.style.filter="blur(10px)");
// im1.addEventListener("mouseleave",()=>im1.style.filter="blur(0)");

// Q6️⃣ Mouse Inside / Outside Message
// Create a box (div).
// When the mouse is inside the box, show text: "Mouse Inside"
// When the mouse is outside, show text: "Mouse Outside"

// let btn2=document.getElementById("btn2");
// btn2.onmouseover=()=>btn2.textContent="Mouse Inside";
// btn2.onmouseleave=()=>btn2.textContent="Mouse Outside";

// Q7️⃣ Background Color on Hover
// Create a button.
// On mouse hover → background color becomes yellow
// On mouse leave → background color becomes white

// let btn3=document.getElementById("btn3");
// btn3.onmouseover=()=>btn3.style.backgroundColor="yellow";
// btn3.onmouseleave=()=>btn3.style.backgroundColor="#fff";

// Q8️⃣ Ctrl + S Save Alert
// Detect keyboard input.
// When the user presses Ctrl + S, show an alert:
// 👉 "Saved"

// document.addEventListener("keydown", (e) => {
//     if (e.ctrlKey && e.key === "s") {
//         e.preventDefault();
//         alert("Saved");
//     }
// });


// Q9️⃣ Escape Key Clear
// Create an input field.
// When the user presses the Escape key, the input field should be cleared.

// let in1=document.getElementById("in1");
// in1.addEventListener("keydown",(e)=>{
//     console.log(e.key);
//     if(e.key=="Escape"){
//         in1.value="";
//     }
// })


// Q🔟 Uppercase Converter
// Create an input field.
// As the user types, the text should be automatically converted to uppercase.

// let in1=document.getElementById("in1");
// in1.addEventListener("keypress",(e)=>{
// });

// Q1️⃣1️⃣ Character Limit
// Create an input field.
// Allow the user to type only 10 characters.
// After 10 characters, typing should be disabled.

// let in1=document.getElementById("in1");
// in1.addEventListener("keypress",(e)=>{
//     if(in1.value.length>=10){
//             in1.disabled = true;
//     }
// })

// Q1️⃣2️⃣ Login Enter Key
// Create an input field for username.
// When the user presses Enter, display:
// 👉 "Welcome, <username>"

// let in1=document.getElementById("in1");
// let s=document.getElementById("s");
// in1.addEventListener("keydown",(e)=>{
//     if(e.key=="Enter"){
//         s.textContent="Welcome, "+in1.value;
//     }
// });

// Q1️⃣3️⃣ Block Numbers
// Create an input field.
// If the user tries to type numbers, show an alert:
// 👉 "Numbers not allowed"

// let in1=document.getElementById("in1");
// in1.addEventListener("keydown",(e)=>{
//     if(e.key>="0" && e.key<=9){
//         alert("Numbers not allowed");
//     }
// });

// Q1️⃣4️⃣ Right Click Disable
// Create a box.
// Disable right-click on that box and show an alert.

// let box = document.getElementById("box");
// box.addEventListener("contextmenu", (e) => {
//     e.preventDefault();   
//     alert("Right click is disabled!");
// });


// Q1️⃣5️⃣ Long Press Detection
// Create a button.
// On mouse press → show "Holding..."
// On mouse release → show "Released"

// let btn1 = document.getElementById("btn1");
// let msg = document.getElementById("msg");
// btn1.addEventListener("mousedown", () => {
//     msg.innerText = "Holding...";
// });
// btn1.addEventListener("mouseup", () => {
//     msg.innerText = "Released";
// });

// Q1️⃣6️⃣ Double Click Action
// Create a div.
// On double click, change its background color.

// let btn2=document.getElementById("btn2");
// btn2.addEventListener("dblclick",()=>btn2.style.backgroundColor="red");

// Q1️⃣7️⃣ Keyboard Shortcut Theme
// Press:
// T → change page theme to dark
// L → change page theme to light

// let btn4=document.getElementById("btn4");
// btn4.addEventListener("keypress",(e)=>{
//     if(e.key=="T"){
//         document.body.style.backgroundColor="#000";
//     }
//     else if(e.key=="L"){
//         document.body.style.backgroundColor="#fff";
//     }
// });

// Q1️⃣8️⃣ Live Mouse Coordinates
// Create a container.
// Show the X and Y mouse position while moving inside it.

let container = document.getElementById("container");
let coords = document.getElementById("coords");

container.addEventListener("mousemove", (e) => {
    let x = e.offsetX;
    let y = e.offsetY;
    coords.innerText = `X: ${x} , Y: ${y}`;
});


// Q1️⃣9️⃣ Disable Paste
// Create an input field.
// Prevent the user from pasting content.

// let in1=document.getElementById("in1");
// in1.addEventListener("keydown",(e)=>{
//     console.log(e.key);
//     if(e.ctrlKey && e.key=="v"){
//         e.preventDefault();
//     }
// });

// Q2️⃣0️⃣ Show Typed Length
// Create an input field.
// Show live character count below it. 

// let in1=document.getElementById("in1");
// let s=document.getElementById("s");
// in1.addEventListener("keypress",(e)=>{
//     s.innerHTML=in1.value.length;
// });