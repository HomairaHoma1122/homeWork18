let total = 0;
for(let o = 1; o <=10; o++){
    total += o**2;
}
console.log(total);

//

let totaal = 0;
for(let s = 5; s <=90; s++){
    if(s % 9 ===0){
        totaal = 1+totaal;
    }
}
console.log(totaal);

//

const numList = [-1,-12, 15,-19,-3,8, 0, 12, -6, 7];
let poNum = 0;
let negNum = 0;
for(let h = 0; h<numList.length; h++){
    if(numList[h]>0){
        poNum = poNum+1
    }
    else if(numList[h]<0){
         negNum = negNum+1
    }
}
console.log("positive "+ poNum);
console.log("negative "+ negNum);

//

