let a=0, b =1, c=0;//variable declaration and initialization

let fibo = [a]; //array to store fibonacci series
function fibonacci(n) {  //function to generate fibonacci series
for (let i = 0; i < n; i++) { //loop to generate fibonacci series    
    fibo.push(b); //push the value of b in the array
    c = a + b; //calculate the next number in the series
    a = b; //update the value of a to b
    b = c; //update the value of b to c
}
}

fibonacci(10); //call the function to generate fibonacci series of 10 numbers
console.log(fibo.join(" ")); //print the fibonacci series in the console