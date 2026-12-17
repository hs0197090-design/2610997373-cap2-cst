// 1. Array of objects
const students = [
    { id: 1, name: "Aman", marks: 85, attendance: 92 },
    { id: 2, name: "Priya", marks: 72, attendance: 88 },
    { id: 3, name: "Rohit", marks: 55, attendance: 76 },
    { id: 4, name: "Sneha", marks: 91, attendance: 95 },
    { id: 5, name: "Karan", marks: 48, attendance: 68 }
];

// 2. find()
const student = students.find(s => s.id === 3);
console.log("Student with ID 3:", student);

// 3. map()
const names = students.map(s => s.name);
console.log("Student Names:", names);

// 4. filter()
const passed = students.filter(s => s.marks >= 60);
console.log("Students with 60 or more marks:", passed);

// 5. forEach()
console.log("Name and Marks:");
students.forEach(s => console.log(s.name + " - " + s.marks));

// 6. reduce() for total marks
const total = students.reduce((sum, s) => sum + s.marks, 0);
console.log("Total Marks:", total);

// 7. reduce() for average marks
const average = students.reduce((avg, s) => avg + s.marks / students.length, 0);
console.log("Average Marks:", average.toFixed(2));
