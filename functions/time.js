var h=document.getElementById("h");
var x=0;
var timer;
var start=()=>timer=setInterval(()=>{h.innerHTML=`${x++}`},1000);
var stop=()=>{clearTimeout(timer)}
var reset=()=>{
    clearTimeout(timer);
    h.innerHTML=0;
}