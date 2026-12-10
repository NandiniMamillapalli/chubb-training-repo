for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// while loop
let j = 1;
while (j <= 10) {
    console.log(j);
    j++;
}

// do while
let i=1;
do {
    console.log(i);
    i++;
} while (i <= 10);

// advantages of different loops:
// 1. for loop: Best when the number of iterations is known beforehand.
// 2. while loop: Best when the number of iterations is not known and depends on a condition.
// 3. do-while loop: Ensures the loop body is executed at least once, even if the condition is false initially.
// 4. Choosing the right loop depends on the specific use case and the known or unknown nature of the iteration count.