rectangleArea(5,8);
add(5,10);
sub(20,5);
multiply(6,8);
divide(20,4);
remainder(10,3);
simpleInterest(1000,5,2);
average(10,20,30);
checkEvenOdd(10);
checkEvenOdd(7);



/// Addition============================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function add(num1, num2){
result=num1+num2;
console.log(result);
}
console.log("==================================================")

/// Substract================================================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
 function sub(num1, num2){
result=num1-num2;
console.log(result);
}
console.log("==========================================================")

/// multiply=========================================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
 function multiply(num1, num2){
result=num1*num2;
console.log(result);
}
console.log("===============================================================")

/// divide==================================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function divide(num1, num2){
result=num1/num2;
console.log(result);
}
console.log("==========================================================")


/// remainder=========================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
 function remainder(num1, num2){
rem=num1 % num2;
console.log("Remainder is:",rem);
}
console.log("=================================================================");

/// rectangle Area=======================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function rectangleArea(length, breadth){
result=length*breadth;
console.log(result);
}
console.log("===================================================")

/// simple interest============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function simpleInterest(p , r , t){
    interest=(p*r*t)/100;
    console.log("Simple Interest is :",interest);
    console.log("==================================================");

}


/// average of three number========================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function average(x,y,z){
    sum=(x+y+z)/3;
    console.log("Average is:",sum);
    console.log("=============================================================");
}

///Check Even or Odd===================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

//Check Even or Odd======================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function checkEvenOdd(num){
    if (num % 2==0){
        console.log(num+"is Even");
    }else{
        console.log(num+"is Odd");
    }
    console.log("===========================================");
}

