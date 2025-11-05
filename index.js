//for(startvärde, villkor, värdeförändring)

let mittTal = 0;
mittTal += 2
// mittTal = mittTal + 2

// console.log(mittTal)

//For-loop

let numbers = [10,11,12,13,14,15];
let bigNumbers = [153,5474574,45674,12347,8455,2674]
for(let i=0; i < numbers.length; i++){
    console.log(numbers[i])
}



function addNumbers(arr){
    let total=0;

    for(let x=0; x<arr.length; x++){
        total = total + arr[x];
        // console.log("Total value: " + total);
    }

    // console.log(total);
}

// addNumbers(numbers)
addNumbers(bigNumbers)
//While-loop


let x = 0;
let totalY = 0;
while(x<bigNumbers.length){
    totalY = totalY + bigNumbers[x];
    x++;  
}

console.log(totalY);