// Q.1 Age CheckAge=======================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

function CheckAge(age){
    if (age>=18){
        console.log("you can vote.");
    }else{
        console.log("you can not vote.");
}
}
CheckAge(25);

// Q.2 Temperature Check=====================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function temperature(tem){
    if ("tem>30"){
        console.log("hot day");
    }else{
        console.log("normal day");
    }
}
temperature(35);

// Q.3 Speed Check==============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function speedcheck(speed){
    if (speed > 80){
        console.log("over speed");
    }else{
        console.log("safespeed");
    }
}
speedcheck(45);

// Q.4 Even Or Odd===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function checkEvenOdd(num){
    if (num % 2 === 0){
        console.log("even number");
    }else{
        console.log("odd number");
    }
    }
    checkEvenOdd(9);


// Q.5 Discount Offer=========================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function discount(amount){
    if ("amount>1000"){
        console.log("discount 10%");
}else{
     console.log("no discount");
}
}
discount(1200);

// Q.6 Age Category=====================================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function age(category){
    if (age < 18){
        console.log("child");
    }else if (age >=18 && age <60){
        console.log("adult");
    }else{
        console.log("senior citizen");
    }
    }
    age(8,45,70);                



