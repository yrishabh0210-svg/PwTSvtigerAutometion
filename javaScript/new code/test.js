import {studentName} from "./Export.js";
console.log(studentName);

import{add}from"./Export.js";
console.log(add(5,10));

import greet from"./Export.js";
greet();

import{city,country,pinCode} from "./Export.js"
console.log(city,country,pinCode);

import{car} from"./Export.js";
const myCar=new car();
myCar.start();

import { price as productPrice } from "./Export.js";
console.log(productPrice);

import { student } from "./Export.js";
console.log(student.name);
console.log(student.age);
console.log(student.add);

import { login,logout } from "./Export.js";
login();
logout();

import*as info from"./Export.js";
console.log(info.name);
console.log(info.age);
info.sayHello();

import{GST,price}from"./Export.js";
const finalPrice=price+(price*GST/100);
console.log(finalPrice);