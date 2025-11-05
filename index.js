//Arrow functions - ett annat sätt att skriva funktioner på

function greeting(name){
    return "Hello " + name;
}

const greetMe = (name) => {return "Hello " + newName}



// console.log(greeting("Brandon"));
// console.log(greeting("Batman"));

//Array methods - forEach

let foods = ["Kebab","Pizza","Vårrullar","Hamburgare"]

//Loop för varje item i array
foods.forEach(food => console.log(food))
//Vi använder en arrow-function, men du kan lägga in en vanlig funktion här också

//Exempel på .filter-metoden 
let studentAges = [18,58,38,14,9,53]
let over18 = studentAges.filter( (age) => {return age>=18})

console.log(over18);