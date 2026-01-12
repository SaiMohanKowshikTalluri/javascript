let clicks=()=>document.body.style.backgroundColor="red";
let mOver=()=>document.body.style.backgroundColor="orange";
let mLeave=()=>document.body.style.backgroundColor="black";

let keyEvent=(e)=> console.log(e.key);
let enterKey=(e)=>{
    console.log(e);
    console.log(e.key);
    if(e.key==="Enter"){
        alert();
    }
}
//key or target