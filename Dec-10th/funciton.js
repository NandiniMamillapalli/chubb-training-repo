function greet(){
    console.log("Hello, World!");
}
greet();

let companyName = "Tech solutions";
function printCompanyName(){
    console.log(companyName);
}
printCompanyName();
console.log(companyName);



// reference to the variable inside and outside the function
function referenceExample() {
    let localVariable = "I am local";
    console.log(localVariable); // accessible inside the function
}
referenceExample();
//  console.log(localVariable); // Uncaught ReferenceError: localVariable is not defined 

// block scope example
{
    let blockVariable = "I am inside a block";
    console.log(blockVariable); // accessible inside the block
}
// console.log(blockVariable); // Uncaught ReferenceError: blockVariable is not defined