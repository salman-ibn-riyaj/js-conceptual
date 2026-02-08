let bike = {
    color: 'black',
    brand: 'Honda',
    cc: 150,
    isNew: true,
    advantage: ['no', 'short-milage', 'bla']

}
let bikeProperties = Object.keys(bike);

for (let i = 0; i < bikeProperties.length; i++) {
    let keys = bikeProperties[i];
    let value = bike[keys];
    console.log(keys, ":", bike[keys]);

}

// for(let i =0; i)

// key/property access dot notation
// console.log(bike.color);
// console.log(bike.brand);
// console.log(bike['isNew']);
// console.log(bike['advantage']);

// for(let keys in bike){
//     console.log(keys, ':', bike[keys]);
// }

// for ( let keys in bike){
//     console.log(keys, "-", bike[keys]);
// }