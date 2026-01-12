let in1=document.getElementById("in1");
let in2=document.getElementById("in2");
let in3=document.getElementById("in3");
let btn=document.getElementById("btn");
let s=document.getElementById("s");
let i="";
in1.addEventListener("keypress",(e)=>{
        if(e.key==="Space" && in1.value.length==1){
           in1.value=""; 
        }
        else{
            if(in1.value.length>=10){
                in1.disabled=true;
            }
            else if(e.key>="0" && e.key<="9" && e.key!="Space"){
                in1.value=i;
                alert("Numbers are not allowed");
            }
            else if((e.key>="a" && e.key<="z") || (e.key>="A" && e.key<="Z")){
                i=in1.value;
                localStorage.setItem("username",in1.value);
            }
            else{
                in1.value=i;
                alert("Special Symbols ar not allowed");
            }
        }
})
in2.addEventListener("keypress",(e)=>{
    if(in2.value.length>=8){
            in2.disabled=true;
    }
    else{
          localStorage.setItem("password",in2.value);
    }
})
in3.addEventListener("keypress",(e)=>{
    if(in3.value.length>=8){
        in3.disabled=true;
        if(!(in2.value===in3.value)){
        s.textContent="password is no matched";
        }
        else{
            localStorage.setItem("confirmpassword",in3.value);
        }
    }
})
btn.addEventListener("click",()=>{
    // if(in1.value===localStorage.getItem("username") && in2.value===localStorage.getItem("password") && in3.value===localStorage.getItem("confirmpassword")){
        
    // }
    alert("login successfully");
        open("main.html");
})

