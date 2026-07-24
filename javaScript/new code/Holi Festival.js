// Scenario==============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
 function calculateMonthlySalary(basic,bonus){
    let MonthlySalary=basic+bonus;
    return MonthlySalary; 
}
let monthly=calculateMonthlySalary(20000,5000);
console.log("MonthlySalary:",monthly);

function calculateYearlySalary(MonthlySalary){
    let yearlySalary=MonthlySalary*12;
    return yearlySalary;
}
let yearly=calculateYearlySalary(monthly);
console.log("Yearly Salary:",yearly);

// Holi Festival Month===================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function holiSalary(basic,bonus){
let monthly=basic+bonus;
console.log("Holi Monthly Salary:",monthly);
return monthly;
}

function yearlySalary(MonthlySalary){
let yearly=MonthlySalary*12;
console.log("Holi Yearly Salary:",yearly);
return yearly;
}

let monthaly=holiSalary(18000,3000);
let Yearly=yearlySalary(monthly);

// Step-by-step Story===================================================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function getWalletAmount(){
    return 3000;
}

function addBonus(amount){
    let finalAmount=amount+100;
    return finalAmount;
}
let walletAmount=getWalletAmount();
let updatedAmount=addBonus(walletAmount);
console.log("Wallet Balance:",walletAmount);
console.log("Balance after adding 100 rupees:",updatedAmount);

//Scenario 2: Shopping Wallet+Add 100 Cashback====================================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function shopping(onlineShopping,shoppingWallate){
    let Neha=onlineShopping+shoppingWallate;
    console.log("company ne ek offer diya rupay:",Neha);
    return Neha;
  
}

function Balance(Neha,add){
    let neha=Neha+add;
    return neha;

}
x=Balance(5000,100);
console.log("company ne ek offer diya rupay:",x);