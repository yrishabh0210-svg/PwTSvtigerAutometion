/// Shopping====================================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function shopping(item1,item2,item3){
    let total=item1+item2+item3;
    console.log("Total shopping bill :",total)
}
shopping(250,500,300);

// Colculate Percentage====================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function percentage(marks){
    let totalMarks=500;
    let percentage=(marks / totalMarks)*100;
    console.log("percentage=",percentage+"%");
}
percentage(400);


//Temperature Converter=======================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function ConvertTemp(celsius){
    let fahrenheit=(celsius* 9/5) + 32;
    console.log('Temperature in Fahrenheit: $ {fahrenheit}°F');
}
ConvertTemp(25);

//Find Maximum of Two Numbers=================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function findMax(a,b){
    if(a>b){
        console.log(a+"is greater");
    }else{
        console.log(b+"is greater");
    }

}
findMax(15,9);

//Colculate GST Bill=========================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function calcGST(amount,gstPercent){
    let gstPercentAmount=(amount*gstPercent)/100;
    let total=amount + gstPercent;
    console.log("Total Bill Amount (with GST"+total);
}
calcGST(1000,18);

