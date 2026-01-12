var btn1=document.getElementById("btn1");
var btn2=document.getElementById("btn2");
var btn3=document.getElementById("btn3");
var btn4=document.getElementById("btn4");
var btn5=document.getElementById("btn5");
btn1.textContent=1;
btn2.textContent=2;
btn3.textContent=3;
btn4.textContent=4;
btn5.textContent=5;
var r=Math.floor(Math.random()*10);
var a=()=>{
    
    if(r==1)
        alert("your choice is "+1+" and computer choice also "+r+"\n you are correct");
    else
        alert("your choice is "+1+" and computer choice "+r);
}
var b=()=>{
    
  
    if(r==2)
        alert("your choice is "+2+" and computer choice also "+r+"\n you are correct");
    else
        alert("your choice is "+2+" and computer choice "+r);
}
var c=()=>{
    if(r==3)
        alert("your choice is "+3+" and computer choice also "+r+"\n you are correct");
    else
        alert("your choice is "+3+" and computer choice "+r);
}
var d=()=>{
    if(r==4)
        alert("your choice is "+4+" and computer choice also "+r+"\n you are correct");
    else
        alert("your choice is "+4+" and computer choice "+r);
}
var e=()=>{
    if(r==5)
        alert("your choice is "+5+" and computer choice also "+r+"\n you are correct");
    else
        alert("your choice is "+5+" and computer choice "+r);
}