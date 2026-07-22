//Task 8
console.log("Task 8");
let studentsss = [
    { name: "Angelina", marks: 85 },
    { name: "John", marks: 78 },
    { name: "David", marks: 92 },
    { name: "Sara", marks: 88 }
];

studentsss.push({ name: "Alex", marks: 95 });

let highest = studentsss[0];

for (let student of studentsss) {
    if (student.marks > highest.marks) {
        highest = student;
    }
}

console.log("Highest Marks Student:");
console.log(highest);
