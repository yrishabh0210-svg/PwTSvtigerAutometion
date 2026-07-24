function showMessage1(){
    console.log("welcom to javaScript!");
}
showMessage1();

//Q.2=====================>>>>>>>>>>>>>>>>
function greetUser2(){
    console.log("Neha");
}
greetUser2();

//Q.3=========================>>>>>>>>>>>>>>
function multiply3(){
  let  x=8;
  let  y=12;
   let result=x*y;
    console.log("multiplication Result:"+result);
}
multiply3();


//Q.4=============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function calculateVolume4(){
let length=3;
 let width=4;
 let height=5;
 let volume=length*width*height;
   console.log("volume:"+ volume);
}
calculateVolume4();


//level 2==================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

//Q.1================>>>>>>>>>>>>>>>>>>>>>
function showMessage(message){
    console.log(message);

}
showMessage("welcome to javaScript");

// Q.2=======================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function greetUser(username){
    console.log(username);
}
greetUser("neha");

//Q.3==============================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function multiply(x,y){
console.log(x*y);
}
multiply(8,12);

//Q.4========================================================>>>>>>>>>>>>>>>>>>>>>>>>>>>
function calculateVolume(length,width,height){
console.log(length*width*height);
}
calculateVolume(3,4,5);

// Level 4===================================================>>>>>>>>>>>>>>>>>>>>>>>>>>>
function showMessage(message){
    console.log("message:",message);
    return message;
}
let msg=showMessage("welcome to javaScript");
console.log("Returned Value:",msg);
console.log("----------------------------------------------");

//Q.2=======================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function greetUser(username){
    console.log("username:",username);
    return username;
}
let user=greetUser("neha");
console.log("Returned value:",user);
console.log("------------------------------------------------------------------");

//Q.3===================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function multiply(x,y){
    console.log(x*y)
    return x
}
 multiply(8,12);

 //Q.4======================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
 function calculateVolume(length,width,height){
    let totale=length*width*height;
console.log("lenght width height=",totale);
return totale;
 }
totale=calculateVolume(3,4,5);
console.log(totale);

//level=5=================================>>>>>>>>>>>>>>>>>>>>>>
function showMessage(message){
    return message;
} 
a=showMessage("welcom to javaScript");
console.log(a);

//Q.2====================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function greetUser(username){
    return username;
}
b=greetUser("neha");
console.log(b);

// Q.3==================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function multiply(x,y){
    let c=x*y;
    return c;
}
c=multiply(8,12);
console.log(c);

//Q.4=======================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function calculateVolume(lenght,width,height){
    let d=lenght*width*height;
    return d;
}
d=calculateVolume(3,4,5);
console.log(d);
