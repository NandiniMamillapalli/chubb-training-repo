// if-else-if: Used when you need to check different types of conditions, including ranges, multiple variables, and complex expressions.

//switch: Used when you want to compare one expression against multiple specific values.


let department = "HR";
switch(department){
	case "Finance":
		console.log("Finance department");
		break;
	case "IT":
		console.log("IT department");
		break;
	case "HR":
		console.log("Human resource department");
		break;
	default:
		console.log("Invalid department");
}

// advantages of switch over if-else-if:
// 1. Cleaner and more readable when comparing a single expression against multiple values.
// 2. Easier to maintain and extend with additional cases.
// 3. Can be more efficient in some cases, as it may use jump tables internally.
// 4. better readability when dealing with multiple discrete values.