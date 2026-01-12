let left1=document.getElementById("left1");
let right1=document.getElementById("right1");
let im1=document.getElementById("im1");
let arr=["./black.jpg","./red.png","yellow.jpg"];
let n=0;
im1.src=`${arr[n]}`;
left1.disabled=true;
let s=()=>{
    setInterval(()=>{
        console.log(n);
        if(n<arr.length-1){
             left1.disabled=false;
             right1.disabled=false;
            n++;
            im1.src=arr[n];
            if(n==arr.length-1){
                right1.disabled=true;
                im1.src=arr[n];
            }
        }
        else{
            left1.disabled=true;
            right1.disabled=false;
            n=0;
            im1.src=arr[n];
        }
    },2000)
}
s();
right1.addEventListener("click",()=>{
     left1.disabled=false;
     console.log(n);
     n++;
    im1.src=arr[n];
    if(n==arr.length-1)
        right1.disabled=true;
})
left1.addEventListener("click",()=>{
     right1.disabled=false;
    console.log(n);
    n--;
    im1.src=arr[n];
    if(n==0)
        left1.disabled=true;
})