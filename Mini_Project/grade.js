var n=Number(prompt("Enter the marks"));
if(n>=0 && n<=100){
    if(n>90 && n<=100)
        document.writeln("A grade");
    else if(n>80 && n<=90)
        document.writeln("B grade");
    else if(n>=70 && n<=80)
        document.writeln("C grade");
    else
        document.writeln("Fail");
}
else
    document.writeln("Invalid number");