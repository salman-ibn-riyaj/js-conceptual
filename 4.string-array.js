let arrayString = ['salman', 'usthso', 'bla', 'love'];
let arrayBoolean = [true, false, true, true];
console.log(arrayString);
console.log(arrayBoolean);


// Methods or array: indexOf, includes, isArray, reverse, join.
// includes check a value exist or not
console.log(arrayString.includes('true'));
let number = [10, 20, 30];

console.log(number.includes(10));
console.log(arrayString.join(' '));
// arrayString.reverse();
// console.log(arrayString);

//  it tells elements indexno.
console.log(arrayString.indexOf('salman'));

// isArray check if it is array or not
console.log(Array.isArray(number));
let str = 'Programming Hero';
let num = 5;
console.log(Array.isArray(num));

let arr = ['salman', 'uthso', 'love', 'each', 'other'];
let string = arr.join(' ');
console.log(typeof string);
