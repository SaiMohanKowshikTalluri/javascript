let key=(e)=>{
    if(e.key==="r" || e.key==="R")
        document.body.style.backgroundColor="red";
    else if(e.key==="g" || e.key==='G')
        document.body.style.backgroundColor="green";
    else if(e.key==="b" || e.key==="B")
        document.body.style.backgroundColor="blue";
}
let s=document.getElementById("s");
let sp=document.getElementById("sp");
let input=document.getElementById("in");
let inp=document.getElementById("inp");
let k=(e)=>{
    if(e.key==="Enter")
        s.textContent=" Welcome "+input.value;
}
let ke=(e)=>{
     if(e.key==="Enter")
        sp.textContent=" "+inp.value.length;
}
