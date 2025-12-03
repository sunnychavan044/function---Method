function myFunction(msg) { //parameter
    console.log(msg);
}

myFunction("Hello World"); //function call / invoke

function sum(a, b) {
    sm = a + b;
    console.log("before return");
    return sm;
    }

    let val = sum(3,4);
    console.log(val);


    //Arrow Function
    function sum (a,b) {
        return a+b;
    }

   const ArrowSum = (a, b) =>{
        console.log(a + b)
    };


    function mul(a,b) {
        return a * b;
    }

    const ArrowMul = (a , b) => {
        console.log(a * b);
    }