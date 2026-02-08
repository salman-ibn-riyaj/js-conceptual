let salman = '  programming hero';
let uthso = 'Programming Hero  ';
console.log(salman.length);
console.log(salman[0]);
console.log(salman[5]);
console.log(salman.toUpperCase());
console.log(uthso.toUpperCase());
console.log(salman===uthso);
console.log(salman.toLowerCase()===uthso.toLowerCase());
let eich = 'h';
let eich2 = 'H';
console.log(eich===eich2);
let toSmall = salman.toLowerCase();
let toSmall2 = uthso.toLowerCase();

// Trim to remove space from start or end.
console.log(toSmall.trim()===toSmall2.trim());


// Slice is used to cut portion of a string:
let bd = 'I love Bangladesh';
console.log(bd.slice(2));
console.log(bd.slice(2, 6));

// Includes
console.log(bd.includes('love'));
console.log(bd.includes('B'));

// concat method:
let plus = salman + uthso;
console.log(plus);
let plus2 = salman.concat(' ').concat(uthso);
console.log(plus2);

// Replace method to replace a specific portion:
console.log(bd.replace('I', 'We'));
console.log(bd.replace('love', 'love much'));


// Reverse 
let bd2 = 'Bangladesh is my birthland';
// let bdSpl = bd2.split(' ');
// let bdRev = bdSpl.reverse();
// console.log(bdRev);
// let bdjoi = bdRev.join(' ');
// console.log(bdjoi);
// shorthand 
console.log(bd2.split(' ').reverse().join(' '));

let str = 'I love Afghansitan';
let acount = 0;
for(let i =0; i<str.length; i++){
    let letter = str[i];
    if(letter.toLowerCase()=='a'){
       acount++;
    }
}
console.log(acount);

let another = `My name is Salman`;
let mcount = 0;
for(let i = 0; i<another.length; i++){
    let letter = another[i];
    if(letter.toLowerCase()=='m'){
        mcount++;
    }
}
console.log(mcount);
