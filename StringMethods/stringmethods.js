var s="Hello World ";
console.log(s.length);//11
console.log(s.toUpperCase());//HELLO WORLD
console.log(s.charAt(0));//H
console.log(s.charAt(s.length-1));//D
console.log(s.charCodeAt(0));//72
console.log(s.toLowerCase());//hello world
console.log(s.split());//['Hello World']
console.log(s.split(""));//['H', 'e', 'l', 'l', 'o', ' ', 'W', 'o', 'r', 'l', 'd']
var sa="Hello";
console.log(sa.split(" "));//['Hello']
console.log(s.split(" ").length);//3
var msg="he is an actor in television he proves gravity is not all existed in his films"
console.log(msg.replace('he','balayya'));
console.log(msg.replaceAll('he','balayya'));
console.log(s.slice(-1,-5));//empty string
console.log(s.slice(1,-5));//ello
console.log(s.substring(1,8));//ello Wo
console.log(s.substr(1,-2));//empty string
console.log(s.substr(-2,2));//1d
console.log(msg.includes("he"));//true
console.log(msg.includes("He"));//false
console.log(msg.includes("hiss"));//false
console.log(s.padStart(15,"hi"));//hihiHello World
console.log(s.padStart(11,"hi"));//Hello World
console.log(s.padEnd(15,"hi"));//Hello Worldhihi
console.log(s.padEnd(11,"hi"));//Hello World
console.log(s.repeat(2));//Hello WorldHello World
var st="   Hello    ";
console.log(st.trim());//Hello
console.log(st.trimStart());//Hello    
console.log(st.trimEnd());//   Hello
console.log(s.indexOf(" "));//5
console.log(s.indexOf("p"));//-1
console.log(s.lastIndexOf(" "));//11
console.log("Apple".toUpperCase());
console.log("applemangokiwi".split());
console.log("applemangokiwi".split(""));
console.log("applemangokiwi".split(" "));
console.log("apple mango kiwi".split(" "));
console.log("apple,mango,kiwi".split(","));
console.log("apple/mango/kiwi".split("/"));
console.log("applemangokiwi".at(0));//a
console.log("applemangokiwi".at(-1));//i