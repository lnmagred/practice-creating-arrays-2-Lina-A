// Task 1: Initialize array with .fill()
let arr = Array(7);
arr.fill("Hello");
console.log("Task 1 - Full array:", arr);

// Task 2: Update part of the array with .fill()
arr.fill("Hi", 2, 5);
console.log("Task 2 - Partially filled:", arr);

// Task 3: Populate with a for loop
let numArray = Array(5);
for (let i = 0; i < numArray.length; i++) {
    numArray[i] = i * 10;
}
console.log("Task 3 - Loop-filled array:", numArray);