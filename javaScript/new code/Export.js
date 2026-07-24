// Q.1 Export and import================================================>>>>>>>>>>>>>>>>>>>>>>

export const studentName="Rohit";

// Q.2 Export a function add two numbers===================================>>>>>>>>>>

export function add(a,b){
    return a+b;
}
// Q.3 Export a default function=========================================>>>>>>>>>>>>>>>>>>>>>>>>>

export default function greet(){
    console.log("hello User");
}
// Q.4 Export multiple variables================================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

export const city="Bhadohi";
export const country= "india";
export const pinCode= 221404;
// Q.5 Export a class======================================================>>>>>>>>>>>>>>>>>>>

export class car{
    start(){
        console.log("Car is starting...");
    }
}

//Q.6 Rename while importing==========================================>>>>>>>>>>>>>>>>>>>>>>>>>

export const price=500;

// Q.7 Export an object===========================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>

export const student = {
    name: "Rishabh yadav",
    age:20,
    add: "Suriyawan"
}

// Q.8 Export more than one function=====================================>>>>>>>>>>>>>>>>>>>>>>>>>>

export function login(){
    console.log("User logged in");
}
export function logout(){
    console.log("User logged out");
}

//Q.9 Import everything using==========================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

export const name= "Rohit";
export const age=22;

export function sayHello(){
    console.log("Hello from Rohit");
}

//Q.10 Export a constant value and use it in calculation=========================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>

export const GST=18;
export const Price=1000;

