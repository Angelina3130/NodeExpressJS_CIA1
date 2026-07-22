//Task 6
console.log("Task 6");
let students = [
    { id: 101, name: "Angelina", marks: 85 },
    { id: 102, name: "John", marks: 78 },
    { id: 103, name: "David", marks: 92 },
    { id: 104, name: "Sara", marks: 88 }
];

for (let student of students) {
    console.log(
        "ID:", student.id,
        "| Name:", student.name,
        "| Marks:", student.marks
    );
}