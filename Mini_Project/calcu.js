var x=Number(prompt("Enter the 1st number"));
var y=Number(prompt("Enter the 2nd number"));
var n=Number(prompt(`Select the below operation
1.Addition
2.Subtraction
3.Multiplication
4.Division
5.Modulo Division
6.Power
Enter the option `));
if(n==1)
    document.writeln("Addition of two numbers is ",(x+y));
else if(n==2)
    document.writeln("Subtraction of two numbers is ",(x-y));
else if(n==3)
    document.writeln("Multiplication of two numbers is ",(x*y));
else if(n==4)
    document.writeln("Division of two numbers is ",(x/y));
else if(n==5)
    document.writeln("Modulo Division of two numbers is ",(x%y));
else if(n==6)
    document.writeln("Power of two numbers is ",(x**y));
else
    document.writeln("Invalid Option");
var str1=prompt("Enter the day ");
switch(str1.toLowerCase()){
    case "monday":document.writeln("Day 1");
                  break;
    case "tueday":document.writeln("Day 2");
                  break;
    case "wednesday":document.writeln("Day 3");
                  break;
    case "thursday":document.writeln("Day 4");
                  break;
    case "friday":document.writeln("Day 5");
                  break;
    case "saturday":document.writeln("Day 6");
                  break;
    case "sunday":document.writeln("Day 7");
                  break;
    default:document.writeln("Invalid day");
}