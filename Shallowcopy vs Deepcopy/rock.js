let rock=document.getElementById("rock");
let paper=document.getElementById("paper");
let sicssor=document.getElementById("sicssor");
let arr=["rock","paper","sicssor"];
rock.addEventListener("click",()=>{
    let r=Math.floor(Math.random()*2);
    if(rock.textContent==arr[r])
        alert("you select: "+rock.textContent+"\ncomputer select: "+arr[r]+"\nBoth tie");
    else{
        (arr[r]=="sicssor")?alert("you select: "+rock.textContent+"\ncomputer select: "+arr[r]+"\nYou win"):alert("you select "+rock.textContent+"\ncomputer select "+arr[r]+"\nComputer win");
    }
        
})

paper.addEventListener("click",()=>{
    let r=Math.floor(Math.random()*2);
    if(paper.textContent==arr[r])
        alert("you select: "+paper.textContent+"\ncomputer select: "+arr[r]+"\nBoth tie");
    else{
        (arr[r]=="rock")?alert("you select: "+paper.textContent+"\ncomputer select: "+arr[r]+"\nYou win"):alert("you select "+paper.textContent+"\ncomputer select "+arr[r]+"\nComputer win");
    }
        
})

sicssor.addEventListener("click",()=>{
    let r=Math.floor(Math.random()*2);
    if(sicssor.textContent==arr[r])
        alert("you select: "+sicssor.textContent+"\ncomputer select: "+arr[r]+"\nBoth tie");
    else{
        (arr[r]=="paper")?alert("you select: "+sicssor.textContent+"\ncomputer select: "+arr[r]+"\nYou win"):alert("you select "+sicssor.textContent+"\ncomputer select "+arr[r]+"\nComputer win");
    }
        
})