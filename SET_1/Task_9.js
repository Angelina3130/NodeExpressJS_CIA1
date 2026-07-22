//Task 9
console.log("Task 9");
let studentssss = [
    { name: "Angelina", marks: 85 },
    { name: "John", marks: 78 },
    { name: "David", marks: 92 },
    { name: "Sara", marks: 88 }
];

studentssss.pop();
studentssss.sort((a, b) => a.marks - b.marks);

console.log(studentssss);