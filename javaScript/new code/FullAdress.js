function checkAdress(village,district,state){
    console.log("village:"+village);
    console.log("district:"+district);
    console.log("state:"+state);
    let fullAdress=village+district+state;
    return fullAdress;
}
let fullAdress=checkAdress("kasturipur","bhadohi","india");
console.log(fullAdress);



function FullName(fistName,lastName){
    console.log("fistName:"+fistName);
    console.log("lastName:"+lastName);
    let FullName=fistName+lastName;
    return fistName;
}
let fullName=FullName("Rishabh","Yadav");
console.log(fullName);

