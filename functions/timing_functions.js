// setInterval(()=>console.log("hey"),2000);
// setTimeout(() => console.log("hello world"),3000);

// setInterval(()=>{
//     var p=document.getElementById("demo");
//     var current=new Date();
//     p.innerHTML=`${current.toLocaleTimeString()}`;
// },0);

var emoji=setInterval(()=>console.log("😂"),1000);
setTimeout(()=>clearInterval(emoji),9000);