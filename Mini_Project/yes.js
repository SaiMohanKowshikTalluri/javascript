let yes=document.getElementById("yes");
let no=document.getElementById("no");
let p1=document.getElementById("p");
yes.addEventListener("click",()=>{
    p1.innerHTML="Test is there.";
});
no.addEventListener("mouseover",()=>{
    let l=Math.floor((Math.random())*60);
    let t=Math.floor((Math.random())*60);
    no.style.cssText=`position: absolute;left:${l}%;top:${t}%;`;
});