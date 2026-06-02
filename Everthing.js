// TODO: sum function
function sum(n) {
  // Check if parameter is an integer without using Number.isInteger or regex
  if (typeof n !== "number" || n % 1 !== 0) {
    return "The value passed is not a number";
  }
  let total = 0;
  for (let i = 0; i <= n; i++) {
    total += i;
  }
  return total;
}

// TODO: factorial function
function factorial(num) {
  if (num < 0) return "Factorial not defined for negative numbers";
  let result = 1;
  for (let i = num; i > 0; i--) {
    result *= i;
  }
  return result;
}

// TODO: funkyMath function
function funkyMath(...args) {
  if (args.length === 2) {
    return args[1] - args[0];
  } else if (args.length === 3) {
    return args[0] + args[1] + args[2];
  } else if (args.length === 4) {
    let firstPair = args[0] + args[1];
    let secondPair = args[2] + args[3];
    return firstPair / secondPair;
  } else {
    return "Invalid number of arguments";
  }
}

// TODO: Loop to remove odd numbers and sort them
let arr = [1, 2, 33, 45, 6, 44];
let oddArr = [];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 !== 0) {
    oddArr.push(arr[i]);
  }
}
oddArr.sort((a, b) => a - b);

// TODO: Object 'me'
let me = {
  firstName: "Rasool",
  lastName: "Smith",
  age: 20,
  favouriteColour: "Blue",
  dreamCar: "Lamborghini"
};

// Add new property
me.favouriteFood = "Pizza";

// Delete age property
delete me.age;

// ✅ Testing outputs
console.log("Sum(5):", sum(5)); // 15
console.log("Sum('abc'):", sum("abc")); // "The value passed is not a number"
console.log("Factorial(4):", factorial(4)); // 24
console.log("funkyMath(10,5):", funkyMath(10,5)); // -5
console.log("funkyMath(1,2,3):", funkyMath(1,2,3)); // 6
console.log("funkyMath(8,2,3,5):", funkyMath(8,2,3,5)); // 1.25
console.log("Odd Array:", oddArr); // [1, 33, 45]
console.log("Me Object:", me);
