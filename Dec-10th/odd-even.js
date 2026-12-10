// let arr = prompt("Enter array elements:")
//            .split(" ")
//            .map(Number);

// console.log(arr);

let arr = [1, 2, 3, 4, 5]; // example array

for (let i=0; i<arr.length; i++){
    if(arr[i]%2 == 0) {
        console.log(arr[i] + " is even");
    } else {
        console.log(arr[i] + " is odd");
    }
}

let experience = 14;
if (experience >=18) {
	console.log("Senior software architect");
} else if (experience >= 8) {
	console.log(" Techinical lead");
} else if(experience >=3)  {
	console.log("software engineer");
} else {
	console.log("Junior developer");
}