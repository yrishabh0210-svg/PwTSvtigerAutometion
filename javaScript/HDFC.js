let bankName="HDFC"
function bankDeposit(balance,newBalance){
    let result=balance+newBalance;
    console.log(bankName+"final balance="+result);
}
function bankWithdrow(balance,debit){
    if(balance>debit){
        let finalBalance=balance-debit;
        console.log(bankName+"final balance="+finalBalance);
    }else{
        console.log(bankName+"insufficient Balance ");
    }
}
bankDeposit(500,2000);
bankWithdrow(50000,4000);

// Shopping Cart=============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

let cartCount=0;
function addToCart(){
    cartCount=cartCount+1;
    console.log("Cart Count:",cartCount);
}
addToCart();
addToCart();
addToCart();
addToCart();

// Piggy Bank==============================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
let PiggyBank=0;
function BankCradite(){
    balance=balance+ 10;
    console.log("10 dala Current balance: ru"+balance);

    function AddTwenty(){
        balance=balance+20;
        console.log("20 dala Current balance:ru"+balance);
    }
}
function bankWithdrowFifty(){
    if(balance>=50){
        balance=balance-50;
        console.log("ru 50 nikala Current balance:ru"+balance);
    }else{
        console.log("Balance kam hai-ru 50 nahi nikal sakta Current balance:ru"+balance);
    }
}

function ShowCurrentBalance(){
    console.log("Current piggy bank balance: ru"+balance);
}
BankCradite();
bankWithdrowFifty();
ShowCurrentBalance();
AddTwenty();