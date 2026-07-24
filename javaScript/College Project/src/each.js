function countCharacters(str){
    let count={};
    for (let char of str){
        count[char]=(count[char],0)+1;

        }
        return count;
}
let result=countCharacters("hello");
console.log(result);