var start=document.getElementById("start");
var body=document.body;
var quiz=()=>{
    var r=Math.floor(Math.random()*3);
    if(r==0)
        r=Math.floor(Math.random()*3);
    var h=document.createElement("h1");
    var a=document.createElement("button");
    var b=document.createElement("button");
    var c=document.createElement("button");
    a.textContent="A";
    b.textContent="B";
    c.textContent="C";
    if(r==1 || r==2 || r==3){
        body.appendChild(h);
        body.appendChild(a);
        body.appendChild(b);
        body.appendChild(c);
    }
   while(true){
     if(r==1){
        h.textContent="What is the current version of html ?";
       
        var op1=()=>{
            alert("correct option");
        }
        var op2=()=>{
            alert("wrong option");
        }
        var op3=()=>{
            alert("wrong option");
        }
         a.onclick="op1()";
        b.onclick="op2()";
        c.onclick="op3()";
        break;
    }
    else if(r==2){
        h.textContent="What is the current version of css ?";
        var o=()=>{
            alert("wrong option");
        }
        var op=()=>{
            alert("wrong option");
        }
        var opt=()=>{
            alert("correct option");
        }
        a.onclick="o()";
        b.onclick="op()";
        c.onclick="opt()";
        break;
    }
    else if(r==3){
        h.textContent="What is the current version of java ?";
       
        var o1=()=>{
            alert("wrong option");
        }
        var op1=()=>{
            alert("correct option");
        }
        var opt1=()=>{
            alert("wrong option");
        }
        a.onclick="o1()";
        b.onclick="op1()";
        c.onclick="opt1()";
        break;
    }
    }
}