var q = document.getElementById("q");
var opt1 = document.getElementById("opt1");
var opt2 = document.getElementById("opt2");
var opt3 = document.getElementById("opt3");

var opt = document.getElementsByClassName("btn");

var crt;
var qopt;

var test = () => {

    var q1 = "How Many ways JS to be added to HTML ?";
    var q2 = "What is current version of HTML ?";
    var q3 = "What is your name ?";

    q.style.display="block";

    for(var i=0;i<=opt.length-1;i++){
        opt[i].style.display="inline";
    }
    while(true){
        qopt = Math.floor(Math.random()*4);
        if(qopt == 1 || qopt == 2 || qopt == 3){
            break;
        }
    }
    if(qopt==1){
        q.textContent = q1;
        opt1.textContent = 2;
        opt2.textContent = 4;
        opt3.textContent = 7;
        crt = 2;
    }
    else if(qopt==2){
        q.textContent = q2;
        opt1.textContent = 3;
        opt2.textContent = 5;
        opt3.textContent = 4;
        crt = 5;
    }
    else if(qopt==3){
        q.textContent = q3;
        opt1.textContent = "Ramu";
        opt2.textContent = "Karthik";
        opt3.textContent = "Kowshik";
        crt = "Kowshik";
    }
};

var option1 = () => {
    if(crt == opt1.textContent){
        alert("Your Answer was Correct🎉🎉🎉🎉");
    }
    else{
        alert("Your Answer was Wrong🥲🥲🥲");
    }
}

var option2 = () => {
    if(crt == opt2.textContent){
        alert("Your Answer was Correct🎉🎉🎉🎉");
    }
    else{
        alert("Your Answer was Wrong🥲🥲🥲");
    }
}

var option3 = () => {
    if(crt == opt3.textContent){
        alert("Your Answer was Correct🎉🎉🎉🎉");
    }
    else{
        alert("Your Answer was Wrong🥲🥲🥲");
    }
}