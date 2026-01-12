let p1=document.getElementById("p1");
let hour=5;
let min=59;
let sec=59;
let h=()=>{
    setInterval(()=>{
        if(sec>0){
            sec--;
            if(sec<10 && min>=10)
                p1.innerHTML=`${"0"+hour}:${min}:${"0"+sec}`;
            else if(min<10 && sec<10)
                p1.innerHTML=`${"0"+hour}:${"0"+min}:${"0"+sec}`;
            else if(min<10 && sec>10)
                p1.innerHTML=`${"0"+hour}:${"0"+min}:${sec}`;
            else 
                p1.innerHTML=`${"0"+hour}:${min}:${sec}`;
        }
        else if(sec==0 && min>0){
            min--;
            sec=59;
           if(min<10)
             p1.innerHTML=`${"0"+hour}:${"0"+min}:${sec}`;
           else if(min>=10)
            p1.innerHTML=`${"0"+hour}:${min}:${sec}`;
        }
         else if(min==0 && hour>0){
            min=59;
            hour--;
            sec=59;
            p1.innerHTML=`${"0"+hour}:${min}:${sec}`;
           }
        else if( hour==0 && min==0 && sec==0){
            hour=5;
            min=59;
            sec=59;
            p1.innerHTML=`${"0"+hour}:${min}:${sec}`;
        }
    },1000)
}
h();