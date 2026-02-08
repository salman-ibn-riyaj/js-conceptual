let salman = {
    height: 5,
    weight: 55,
    isMarried: true,
    isTall: true,
    haveKid: true,
    color: 'fair'
}
// Update and delete
salman.height = 6;
salman.isMarried = false;
delete salman.color;
console.log(salman);
// Using for in loop 
// for(let keys in salman){
//     console.log(keys, ':', salman[keys]);
// }

// Using for loop
// let salmanProperties = Object.keys(salman);
// console.log(salmanProperties);
// for(let i = 0; i<salmanProperties.length; i++){
//     let key = salmanProperties[i];
//     let value = salman[key];
//     console.log(key, ":", salman[key]);
// }

// Update and delete
