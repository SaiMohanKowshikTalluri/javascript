var date=new Date();
var spantag=document.getElementsByTagName("span");
function getCurrentDate(){
    spantag[0].textContent=date.toLocaleDateString();
    console.log(date.toLocaleDateString());
}
function getCurrentTime(){
    spantag[1].textContent=date.toLocaleTimeString();
    console.log(date.toLocaleTimeString());
}
function generateOtp(){
    var otp="";
    for(var i=0;i<4;i++){
        otp+=Math.floor(Math.random()*10);
    }
    //console.log(otp);
    alert(`otp is ${otp}`);
}
var container=document.getElementById("container");
function crimsion(){
    container.style.backgroundColor="crimson";
}
function teal(){
   container.style.backgroundColor="teal";
}
function yellow(){
    container.style.backgroundColor="yellow";
}
function generateRandomColors(){
    var r=Math.floor(Math.random()*256);
    var g=Math.floor(Math.random()*256);
    var b=Math.floor(Math.random()*256);
    container.style.backgroundColor=`rgb(${r},${g},${b})`;
}
