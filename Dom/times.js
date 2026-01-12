var time=new Date().getHours();
var target=document.getElementById("target");
var container=document.getElementById("container");
if(time>=0 && time<12){
    target.innerHTML=`Good Morning`;
    container.style.background=`url(https://tse4.mm.bing.net/th/id/OIP.WUXwDvLb1wShMwg0cZRIjgHaE7?pid=Api&P=0&h=180) no-repeat center/cover`;
}
else if(time>=12 && time<16){
    target.innerHTML=`Good Afternoon`;
    container.style.background=`url(https://tse3.mm.bing.net/th/id/OIP.VtPS6Mks9SNL4vui79v5OgHaE7?pid=Api&P=0&h=180) no-repeat center/cover`;
}
else if(time>=16 && time<19){
    target.innerHTML=`Good Evening`;
    container.style.background=`url(https://tse4.mm.bing.net/th/id/OIP.pT2OIp6OAdxkiYMRygf5lwHaEo?pid=Api&P=0&h=180) no-repeat center/cover`;
}
else if(time>=19 && time<24){
    target.innerHTML=`Good Night`;
    container.style.background=`url(https://tse3.mm.bing.net/th/id/OIP.f8d_PLoMCdhN9Ca-fG5rzgHaFd?pid=Api&P=0&h=180) no-repeat center/cover`;
}