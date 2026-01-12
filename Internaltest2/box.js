let btn=document.getElementById("btn");
let im1=document.getElementById("im");
let b=0;
btn.addEventListener("click",()=>{
    b++;
    if(b<=5)
    {
        im1.style.position="absolute";
        im1.style.overflow="hidden";
        let r=Math.floor(Math.random()*5+1);
        console.log(r);
    if(r==1){
        im1.src="./black.jpg";
        im1.alt="car";
        let w=Math.floor(Math.random()*500);
        im1.style.width=`${w}px`;
        im1.style.height=`${w}px`;
        
    }
    else if(r==2){
        im1.src="./duck-9709937_1280.webp";
        im1.alt="duck";
        let w=Math.floor(Math.random()*700);
        im1.style.width=`${w}px`;
        im1.style.height=`${w}px`;
    }
    else if(r==3){
        im1.src="./red.png";
        im1.alt="car1";
        let w=Math.floor(Math.random()*600);
        im1.style.width=`${w}px`;
        im1.style.height=`${w}px`;
    }
    else if(r==4){
        im1.src="./white.jpg";
        im1.alt="car2";
        let w=Math.floor(Math.random()*400);
        im1.style.width=`${w}%`;
        im1.style.height=`${w}%`;
    }
    else if(r==5){
        im1.src="./yellow.jpg";
        im1.alt="car3";
        let w=Math.floor(Math.random()*700);
        im1.style.width=`${w}px`;
        im1.style.height=`${w}px`;
    }
    }
});