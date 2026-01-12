var dateModify=new Date(2004,0,11,16);
console.log(dateModify.getHours())
if(dateModify.getHours()>=0 && dateModify.getHours()<12)
    console.log("Good Morning");
else if(dateModify.getHours()>=12 && dateModify.getHours()<16)
    console.log("Good Afternoon");
else if(dateModify.getHours()>=16 && dateModify.getHours()<19)    
    console.log("Good Evening");
else if(dateModify.getHours()>=19 && dateModify.getHours()<24)
    console.log("Good Night");   