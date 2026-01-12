let input=document.querySelector("input");
let emptyFeild=()=>input.value="";
let addValue=(e)=>input.value+=e.target.innerHTML;
let calculator=()=>input.value=eval(input.value);
let back=()=>input.value=input.value.slice(0,-1);