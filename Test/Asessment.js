// console.log(0==false);
// console.log(0 === false);
// console.log("" == false);
// console.log(null == undefined);
// console.log(null === undefined);
// console.log(typeof "0")
// console.log(false && "Hello");
// console.log("2" > 3);

// console.log(!!"Hello");
// console.log(NaN == NaN);
// console.log(typeof NaN === typeof NaN)

// console.log(5 == "5");
// console.log(5 === "5");
// console.log([] == false);
// console.log("0" == false);
// console.log("0" == false);
// console.log(null || "JS");
// console.log(undefined && "JS");
// console.log(false && null && 0 && "Final");
// console.log(true && false || true);

// let a = 0;
// console.log(a || 100);
// let b = 0
// console.log(b ?? 100);


// check odd and even

let num = 11;
if(num % 2 == 0){
    console.log("even")
}else{
    console.log("odd")
}

// Find largest of 3 numbers

let a = 10;
     b = 5;
     c = 1;

     if(a > b && a > c){
        console.log('a')
     }else if(b > a && b > c){
       console.log('b')
     }else{
        console.log('c')
     }


     // Build grade system
let result = 78;
if(result < 90 && result > 80){
    console.log("A")
}else if (result < 80 && result > 70){
    console.log("B")
}else if (result < 70 && result > 60){
    console.log("C")
}else if (result < 60 && result > 60){
    console.log("D")
};