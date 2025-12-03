let num = [67, 52, 39]

num.map((val) => {
    console.log(val);
});

let arr=[1,2,3,4,5,6,7,8,9];

let evenArr = arr.filter((val) => {
    return val> 4;
});

console.log(evenArr);

//Reduce 

const array1 = [1,2,3,4];

const val =0;
const sum = array1.reduce(
    (accumulator, currentVal) => accumulator + currentVal,val
);

console.log(sum);