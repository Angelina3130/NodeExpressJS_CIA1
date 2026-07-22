//Task 7
console.log("Task 7");
let studentss = [
    { name: "Angelina", marks: 85 },
    { name: "John", marks: 35 },
    { name: "David", marks: 92 },
    { name: "Sara", marks: 45 }
];

for (let student of studentss) {

    if (student.marks < 50) {
        continue;
    }

    console.log(student.name, "-", student.marks);
}