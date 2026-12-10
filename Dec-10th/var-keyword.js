// var is function scoped
// If declared inside a function, its scope is limited to that function.

// If declared outside any function, it becomes a global-scoped variable (in a classic browser script).
var salary=50000;

if(true) {
    var salary=80000;
    console.log("Inside if block: " + salary);
}
console.log("Outside if block: " + salary);
