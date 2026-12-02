// =============================================================================
// JS QUIZ ARENA - 25 JAVASCRIPT QUESTIONS DATA
// =============================================================================
// Har question ke andar 4 cheezein hain:
// 1. question: Sawaal (agar backticks `code` use kiye hain toh code tag me dikhega)
// 2. options: 4 options ka array
// 3. correctAnswerIndex: Sahi option ka index (0 = A, 1 = B, 2 = C, 3 = D)
// 4. explanation: Simple Hindi/English me explanation ki ye answer sahi kyu hai

const questions = [
  {
    question: "What is the output of `typeof null` in JavaScript?",
    options: ["'null'", "'undefined'", "'object'", "'number'"],
    correctAnswerIndex: 2,
    explanation: "In JavaScript, `typeof null` returns 'object'. This is a well-known historical bug from the first version of JS that was preserved for backward compatibility."
  },
  {
    question: "Which keyword is used to declare a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    correctAnswerIndex: 2,
    explanation: "`const` declares a block-scoped variable whose reference cannot be reassigned after initialization."
  },
  {
    question: "What is the main difference between `==` and `===`?",
    options: [
      "`==` compares only values with type conversion, while `===` checks both value and type without conversion",
      "`===` compares only values, while `==` checks both value and type",
      "`==` is used for numbers, and `===` is used for strings",
      "There is no difference between them"
    ],
    correctAnswerIndex: 0,
    explanation: "`==` does type coercion (converts types if they are different), whereas `===` (strict equality) requires both the value and data type to be identical."
  },
  {
    question: "What will `console.log('5' + 3)` output in JavaScript?",
    options: ["8", "'53'", "NaN", "Error"],
    correctAnswerIndex: 1,
    explanation: "Because the first operand is a string, JavaScript converts `3` into a string and concatenates them to produce `'53'`."
  },
  {
    question: "Which array method adds an element to the end of an array?",
    options: ["array.push()", "array.pop()", "array.shift()", "array.unshift()"],
    correctAnswerIndex: 0,
    explanation: "`push()` adds one or more items to the end of an array and returns the new length."
  },
  {
    question: "What does `Boolean('')` (empty string) return in JavaScript?",
    options: ["true", "false", "undefined", "NaN"],
    correctAnswerIndex: 1,
    explanation: "An empty string `\"\"` is one of JavaScript's 6 falsy values, so `Boolean(\"\")` returns `false`."
  },
  {
    question: "Which method is used to select an HTML element by its ID?",
    options: ["document.queryId()", "document.getElementById()", "document.getElement()", "document.selectId()"],
    correctAnswerIndex: 1,
    explanation: "`document.getElementById('elementId')` retrieves a DOM element matching the specified ID attribute."
  },
  {
    question: "What does `NaN` stand for in JavaScript?",
    options: ["Null and Negative", "Number and Null", "Not a Number", "New array Number"],
    correctAnswerIndex: 2,
    explanation: "`NaN` stands for 'Not a Number'. It represents a computational error when a mathematical operation cannot produce a valid number."
  },
  {
    question: "What is the output of `typeof NaN` in JavaScript?",
    options: ["'number'", "'NaN'", "'undefined'", "'object'"],
    correctAnswerIndex: 0,
    explanation: "Even though `NaN` stands for 'Not a Number', its technical type in JavaScript is actually `'number'`."
  },
  {
    question: "What is the result of `3 === '3'`?",
    options: ["true", "false", "undefined", "Error"],
    correctAnswerIndex: 1,
    explanation: "`3` is a number while `'3'` is a string. Since `===` checks both data type and value, it evaluates to `false`."
  },
  {
    question: "Which method converts a JSON string into a JavaScript object?",
    options: ["JSON.stringify()", "JSON.toObject()", "JSON.parse()", "JSON.convert()"],
    correctAnswerIndex: 2,
    explanation: "`JSON.parse()` deserializes a JSON string into a native JavaScript object or array."
  },
  {
    question: "Which HTML tag is used to write or link JavaScript code?",
    options: ["<js>", "<javascript>", "<script>", "<code>"],
    correctAnswerIndex: 2,
    explanation: "The `<script>` tag is used in HTML for embedding inline JavaScript code or linking external script files via `<script src='...'>`."
  },
  {
    question: "What is the output of `typeof []` (an empty array)?",
    options: ["'array'", "'object'", "'list'", "'undefined'"],
    correctAnswerIndex: 1,
    explanation: "In JavaScript, arrays are technically a special type of object, so `typeof []` returns `'object'`. To check specifically for an array, use `Array.isArray([])`."
  },
  {
    question: "Which variable declaration has function scope rather than block scope?",
    options: ["let", "const", "var", "def"],
    correctAnswerIndex: 2,
    explanation: "`var` is function-scoped (or globally scoped if declared outside a function). `let` and `const` are block-scoped within `{}`."
  },
  {
    question: "Which function is used to execute code after a specified delay in milliseconds?",
    options: ["delay()", "wait()", "setTimeout()", "setInterval()"],
    correctAnswerIndex: 2,
    explanation: "`setTimeout(callback, delayInMs)` executes a function once after the given number of milliseconds."
  },
  {
    question: "Which array method removes the LAST element from an array?",
    options: ["array.pop()", "array.shift()", "array.splice()", "array.delete()"],
    correctAnswerIndex: 0,
    explanation: "`pop()` removes the last element from an array and returns that element."
  },
  {
    question: "What will `typeof undefined` return in JavaScript?",
    options: ["'null'", "'undefined'", "'object'", "'boolean'"],
    correctAnswerIndex: 1,
    explanation: "A variable that has been declared but not assigned a value has the type `'undefined'`."
  },
  {
    question: "Which method is the reliable way to check if a variable `arr` is an Array?",
    options: ["typeof arr === 'array'", "Array.isArray(arr)", "arr.type()", "arr === Array"],
    correctAnswerIndex: 1,
    explanation: "`Array.isArray(arr)` returns `true` if `arr` is an array, whereas `typeof arr` incorrectly returns `'object'`."
  },
  {
    question: "What does `console.log('hello'.toUpperCase())` output?",
    options: ["'hello'", "'HELLO'", "'Hello'", "Error"],
    correctAnswerIndex: 1,
    explanation: "`toUpperCase()` converts all characters in a string to uppercase, returning `'HELLO'`."
  },
  {
    question: "What is the result of `Math.floor(4.9)` in JavaScript?",
    options: ["4", "5", "4.9", "NaN"],
    correctAnswerIndex: 0,
    explanation: "`Math.floor()` rounds a number DOWNWARDS to the nearest whole integer, returning `4`."
  },
  {
    question: "Which method is used to attach a click event to a DOM button?",
    options: ["button.addEvent('click', fn)", "button.addEventListener('click', fn)", "button.onClick(fn)", "button.listen('click', fn)"],
    correctAnswerIndex: 1,
    explanation: "`addEventListener('click', callback)` is the standard modern DOM method to register event listeners."
  },
  {
    question: "How do you find the total number of elements in an array named `fruits`?",
    options: ["fruits.count", "fruits.size", "fruits.length", "fruits.total()"],
    correctAnswerIndex: 2,
    explanation: "The `.length` property returns the number of elements present in a JavaScript array."
  },
  {
    question: "What is the output of `console.log(10 - '4')`?",
    options: ["6", "'104'", "NaN", "Error"],
    correctAnswerIndex: 0,
    explanation: "Unlike the `+` operator, the `-` operator always attempts mathematical subtraction, converting `'4'` into number 4. Result is `6`."
  },
  {
    question: "Which of the following is NOT a falsy value in JavaScript?",
    options: ["0", "'' (empty string)", "null", "'false' (string)"],
    correctAnswerIndex: 3,
    explanation: "Any non-empty string in JavaScript is truthy! Therefore, `'false'` (as a string) evaluates to `true`."
  },
  {
    question: "Which method creates a new array by applying a function to each element of an existing array?",
    options: ["array.forEach()", "array.filter()", "array.map()", "array.push()"],
    correctAnswerIndex: 2,
    explanation: "`array.map()` transforms every element in an array and returns a brand new array with the transformed values."
  }
];
