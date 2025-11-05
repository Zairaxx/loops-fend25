function getEven(arr){
    
    let evenNumbers = [];

    for(let x=0; x< arr.length; x++){
        //modulus operator
        if(arr[x] % 2 === 0){
            evenNumbers.push(arr[x])
        }
    } //slut på loop

    console.log(evenNumbers);
    return evenNumbers

}

// getEven([1,2,3,4,5,6])
// getEven([44,673,84,95,99,13,64,78])

function multiply(arr){

    let total = 1;

    for(let x=0;x<arr.length;x++){
        total *= arr[x]; //total = total * arr[x]
    }

    console.log(total);
    return total;
}
// multiply([1,2,3,4])

function getStrawberries(arr){

    let foundStrawberries = false;

    for(let x=0;x<arr.length;x++){
        //Loopa igenom array
        console.log("Letar efter jordgubbar, hittade " + arr[x]);
        if(arr[x] === "Jordgubbar"){
            foundStrawberries = true;
            break;
        }
    }

    console.log(foundStrawberries);
    return foundStrawberries;
}

// getStrawberries(["Blåbär","Hallon","Jordgubbar","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon","Havtorn","Blåbär","Hallon",])


function oddOrEven(arr){

    let odd = 0;
    let even = 0;

    for(let x=0;x<arr.length;x++){

        if(arr[x] % 2 ===0){
            even++;
            if(even > arr.length / 2){
                break;
            }
        } else {
            odd++;
            if(odd > arr.length / 2){
                break;
            }
        }
    }
    
    console.log(`Odd: ${odd} - Even: ${even}`)
    
    if(odd > even){
        return "Odd array"
    } else if(even > odd){
        return "Even array"
    } else {
        return "Balanced array"
    }

}

console.log(oddOrEven([5,3,1,7,7,7,7,7,7,4,6,9,10]));

function getLongNames(arr){

    let longNames = [];
    
    for(let x=0;x<arr.length;x++){
        if(arr[x].length > 6){
            longNames.push(arr[x])
        }
    }
    
    console.log(longNames);
    return longNames
}


getLongNames(["Hanna","Brandon","Batman","Russell","Alicia","Hermione"])