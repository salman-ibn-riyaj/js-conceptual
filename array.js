let array = [10, 20, 30, 40, 50];
console.log(array[3]);
console.log(array[4]);


// How many elements in an array
console.log(array.length);

// push insert elements from last
array.push(60);
array.push(70);
array.push(80);
array.push(90);
array.push(100);
// Unshift insert elements from first
array.unshift(5);
array.unshift(2);
array.unshift(1);

// delete elements from last 
array.pop();
array.pop();
array.pop();
array.pop();

// shift delete elements from first
array.shift();
array.shift();
array.shift();
console.log(array);