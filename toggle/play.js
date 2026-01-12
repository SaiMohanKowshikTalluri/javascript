var x=60;
var h=document.getElementById("h");
var play=document.getElementById("play");
var resume=document.getElementById("resume");
var timer=null;
var a=true;
 h.innerHTML=`${x}`;
function start(){
       if(a){
        a=false;
        timer=setInterval(()=>{
        if(x>0){
                h.innerHTML=`${x--}`;
                play.innerHTML=`<i class="bi bi-pause-fill"></i>`;
        }
        else if(x==0){
            setTimeout(()=> clearInterval(timer),0);
            h.innerHTML=`${x}`;
            play.style.contentVisibility="hidden";

        }
         },1000);
    }
    else{
        setTimeout(()=> clearInterval(timer),0);
        play.innerHTML=`<i class="bi bi-play-fill"></i>`;
        h.innerHTML=`${x}`;
        a=true;
    }
}
function stops(){
    x=60;
    h.innerHTML=`${x}`;
    play.style.cssText=`
            content-visibility: visible;`;
    resume.style.display="inline";
}

