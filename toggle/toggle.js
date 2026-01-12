var a=1;
var btn=document.getElementById("btn");
 var toggle=()=>{
    if(a==1){
        document.body.style.backgroundColor="#000";
        btn.textContent="white";
        a=0;
    }
    else{
        a=1;
        document.body.style.backgroundColor="#fff";
        btn.textContent="dark";
        
    }
 }