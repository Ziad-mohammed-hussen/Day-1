// Intro to JavaScript — Revision Practice
// ----------------------------------------------------
// Instructions:
// 1) Open this file in VS Code (or any editor).
// 2) Work through the tasks in order. Replace the TODOs with code.
// 3) Run the file using:  node intro-js-revision.js
// 4) You should see outputs in your terminal for each console.log.
//
// NOTE: Try to predict the output BEFORE running, then confirm.
// ----------------------------------------------------

'use strict';

// ---------- Shared Dataset (reuse across tasks) ----------
const student = {
  name: "Amina",
  age: 19,
  contact: {
    email: "amina@example.com",
    phones: ["+201100000000", "+201122233344"]
  },
  favorites: {
    colors: ["red", "green", "blue"],
    books: [
      { title: "Eloquent JavaScript", authors: ["Marijn Haverbeke"] },
      { title: "You Don't Know JS", authors: ["Kyle Simpson"] }
    ]
  }
};
const classroom = {
  courseName: "Intro to JavaScript",
  batches: [
    {
      id: "AUG",
      students: [
        { id: "s1", name: "Amina", scores: [10, 15, 20] },
        { id: "s2", name: "Omar", scores: [12, 18, 17] }
      ]
    },
    {
      id: "SEP",
      students: [
        { id: "s3", name: "Sara", scores: [20, 19, 18] }
      ]
    }
  ],
  materials: ["console", "strings", "arrays", "objects"]
};

// Helper for visual separation of outputs
function hr(title) {
  console.log("\\n----- " + title + " -----");
}

// ========================================================
// A) Console basics
// ========================================================
hr("A) Console basics");

// 1) Log the course name from `classroom`.
console.log(classroom.courseName);

// 3) Log the entire `student` object, then log only `student.contact`.
console.log(student);
console.log(student.contact);

// 4) How many phone numbers does Amina have? (use phones array length from student object)
console.log(student.contact.phones.length);

// 5) Log the third course material from classroom materials (use materials array from classroom object)
console.log(classroom.materials);

// ========================================================
// B) Strings vs. numbers (the `+` operator)
// ========================================================
hr("B) Strings vs. numbers");

// 6) Predict the outputs, then log them:
console.log(2 + 3); // 5
console.log("2" + 3);//23
console.log(2 + "3");//23
console.log("2" + "3");//23
console.log(2 + 3 + "5");//55
console.log("5" + 2 + 3);//523

// 7) a="10", b=5. Log numeric sum (15) and string concatenation ("105").
const a = "10";
const b = 5;
const A = +a;
console.log(A+b);
console.log(a+b)
// TODO: console.log(/* numeric sum */);
// TODO: console.log(/* string concatenation */);

// ========================================================
// C) Arrays & objects (direct access)
// ========================================================
hr("C) Arrays & objects");

// 9) Log Amina’s first phone number.
console.log(student.contact.phones[0])

// 10) Log the LAST favorite color (no hardcoded index).
console.log(student.favorites.colors.length);
// 11) Log the title of the second favorite book.
let s=(student.favorites.books);
let d = (s[a.length -1].title);
console.log(d);

// 12) From classroom.batches[0], log the name of the second student.
console.log(classroom.batches[0].students[1].name);

// 13) Add "purple" to favorite colors, then log the updated array.
/* TODO: push to student.favorites.colors */
let z =(student.favorites.colors);
z.push("purple");
console.log(z);

// ========================================================
// D) Deeply nested access (no loops required)
// ========================================================
hr("D) Deeply nested access");

// 14) Log the first author of the first favorite book.
let x=student.favorites.books[0].authors;
console.log(x);
// 15) Log the second score for Omar.
let second_score =classroom.batches[0].students[1].scores[1];
console.log(second_score)

// ========================================================
// E) String methods practice
// ========================================================
hr("E) String methods");

const phrase = "  JavaScript is Fun and Powerful!  ";

// 19) Trim spaces from the phrase and log the result. (use phrase variable)
console.log(phrase.trim());
// 20) Log the phrase in UPPERCASE, then in lowercase. (use phrase variable)
console.log(phrase.toUpperCase());
console.log(phrase.toLowerCase());
// 22) Replace "Fun" with "Awesome" and log the new phrase. (use phrase variable)
console.log(phrase.replace("Fun","Awesome"));


const csv = "Amina,19,amina@example.com";
/* TODO: split and log csv variable */
console.log(csv.split(","));
// ========================================================
// F) Small challenge (no loops; indexing only)
// ========================================================
hr("F) Small challenge (Bounes 50 points)");

// 26) For each student in AUG, log: "Name — last score: X — contains 'a'? true/false"
// Use only console logs and indexing (no loops yet).
let s1 =classroom.batches[0].students[0];
console.log(s1.name)
console.log(s1.scores[2])

let s2 =classroom.batches[0].students[1];
console.log(s2.name)
console.log(s2.scores[2])

// ----------------------------------------------------
// End of practice. Great job!
// ----------------------------------------------------
