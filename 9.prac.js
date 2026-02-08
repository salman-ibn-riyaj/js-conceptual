let salman = {
    height: 5,
    weight: 55,
    color: 'fair',
    skintone: "toned",
    isMarried: true
}

// Using for in loop:
for(let keys in salman){
    console.log(keys, ':', salman[keys]);
}

// Using traditional for loop:
let salmanProperties = Object.keys(salman);
console.log(salmanProperties);
for(let i = 0; i<salmanProperties.length; i++){
    let keys = salmanProperties[i];
    let values = salman[keys];
    console.log(keys, ":", values);
}