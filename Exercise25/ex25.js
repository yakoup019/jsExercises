let numbers = [1,2,3]
let newNumbers =[...numbers,4,5,6]

function multiply (...numbers){
    return numbers.reduce((numbers, num) => numbers * num ,1);
}

console.log(multiply (...newNumbers))