function countVowels(str) {
    let count = 0;
    for (let char of str) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
    }

    // console.log(count);

    return count;
}

const countVow = (str) => {

    let count = 0;
    for (let char of str) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
    }

    // console.log(count);

    return count;
}

//print the square of each value using the foreach loop

let arr = [1,2,3,4,5];

arr.forEach(function(num){
    console.log(num * num);
});


//Print each element of an array along with its index using forEach()
let arr1 = [1,2,3,4,5];

arr1.forEach(function( idx, num1){
console.log(num1, idx);
})

//given array of marks of students. Filter our of the marks of students that scored 90+.

let marks = [78,90,98,87,56,45,94,93];

let newArr = marks.filter((marks)=> {
    return marks >= 90;
})

console.log(newArr);

//Take a number n as input from user. Create an array of numbers from 1 to n.

let n = prompt("Enter a number : ");
n = Number(n);

let arrs = [];

for(let i = 1; i <= n; i++){
    arrs[i-1] = i;

}

console.log(arrs);
