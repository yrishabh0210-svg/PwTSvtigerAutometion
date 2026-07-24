import {
    studentName,
    course,
    fees,
    rollNo,
    collegeName
} from "../src/Student.js";

console.log(`Welcome ${studentName()} to College Portal`);
console.log(`Your ${course()} classes will start from Monday`);
console.log(`Please pay ₹${fees()} before due date`);
console.log(`Use Roll Number ${rollNo()} during exams`);
console.log(`${collegeName()} wishes you all the best`);