import { Lesson } from "../types/lesson";

export const day2Title = "Operators and Functions";

export const day2Lessons: Lesson[] = [
  {
    id: "d2-l1", day: 2, title: "Operators", durationMinutes: 45,
    description: "Calculate, compare and combine values.",
    objectives: ["Use arithmetic operators, including %", "Predict what + does with strings", "Combine conditions with && and ||"],
    concept: "Operators are symbols that act on values. Arithmetic operators calculate, comparison operators ask yes/no questions, and logical operators combine those answers.",
    analogy: "Operators are the buttons on a calculator, plus a few that answer questions.",
    rules: ["Arithmetic: + - * / % (remainder)", "x++ adds 1 to x, x-- subtracts 1.", "Comparison: === !== > < >= <=", "Logical: && (both true), || (at least one true), ! (flip).", "+ joins strings, so \"5\" + 3 gives \"53\"."],
    example: "console.log(17 % 5);        // 2 (17 = 3 * 5 + 2)\nconsole.log(10 / 4);        // 2.5\nconsole.log(\"5\" + 3);       // \"53\"\nconsole.log(\"5\" * 3);       // 15\nconsole.log(7 > 3 && 2 > 5); // false",
    trace: ["17 % 5: 5 fits 3 times (15), remainder 2.", "10 / 4 is a normal division, so 2.5.", "\"5\" + 3: one side is a string, so + joins them into \"53\".", "7 > 3 is true, 2 > 5 is false, true && false is false."],
    mistakes: ["Using = (assign) when you mean === (compare).", "Forgetting that % gives the remainder, not the percentage.", "Adding a string and a number and expecting a sum."],
    recap: "% gives the remainder, + joins when a string is involved, and && needs both sides true.",
    exercises: [{
      id: "d2-l1-e1", difficulty: "beginner", question: "What does this print?", code: "console.log(17 % 5);",
      options: ["3", "2", "3.4"], correctAnswer: "2",
      hints: ["% does not divide. It gives what is left over.", "How many whole times does 5 fit into 17? What remains?", "5 fits 3 times (15). 17 - 15 = 2."],
      explanation: "% returns the remainder of the division. 17 divided by 5 leaves 2."
    }, {
      id: "d2-l1-e2", difficulty: "beginner", question: "What does this print?", code: "console.log(\"5\" + 3);",
      options: ["8", "\"53\"", "Error"], correctAnswer: "\"53\"",
      hints: ["Look at the type of each side.", "One side is a string. What does + do with a string?", "It joins them as text: \"5\" and \"3\" become \"53\"."],
      explanation: "When one operand is a string, + joins instead of adding, so the result is the string \"53\"."
    }]
  },
  {
    id: "d2-l2", day: 2, title: "Functions", durationMinutes: 45,
    description: "Name a block of steps once and reuse it.",
    objectives: ["Declare a function", "Call a function", "Explain why functions avoid repetition"],
    concept: "A function is a named block of code. Defining it does nothing by itself. It runs only when you call it.",
    analogy: "A recipe card: writing the card does not cook anything, following it does.",
    rules: ["Declare: function name() { ... }", "Call: name();", "You can call a function as many times as you like.", "Choose names that describe what the function does."],
    example: "function sayHello() {\n  console.log(\"Hello\");\n}\n\nsayHello();\nsayHello();",
    trace: ["JavaScript reads the declaration and remembers sayHello. Nothing prints.", "First call: jump into the function, print Hello, return to the next line.", "Second call: the same steps run again and Hello prints a second time."],
    mistakes: ["Declaring a function and never calling it.", "Writing sayHello without the parentheses, which does not run it."],
    recap: "Declare once, call many times. The parentheses are what run the function.",
    exercises: [{
      id: "d2-l2-e1", difficulty: "beginner", question: "How many times does Hi print?",
      code: "function greet() {\n  console.log(\"Hi\");\n}\ngreet();\ngreet();\ngreet();",
      options: ["1", "3", "4"], correctAnswer: "3",
      hints: ["Does the declaration itself print anything?", "Count the calls, not the declarations.", "greet() appears three times, so the body runs three times."],
      explanation: "The declaration only defines the function. Each of the three calls runs the body once."
    }]
  },
  {
    id: "d2-l3", day: 2, title: "Parameters and Arguments", durationMinutes: 50,
    description: "Pass different data into the same function.",
    objectives: ["Tell parameters from arguments", "Trace a call with arguments", "Predict a missing argument"],
    concept: "Parameters are the named inputs in a function's definition. Arguments are the actual values you pass in when calling it.",
    analogy: "A parameter is an empty slot on a form, an argument is what you write in it.",
    rules: ["function add(a, b) has parameters a and b.", "add(2, 3) passes arguments 2 and 3, in order.", "A parameter with no matching argument is undefined.", "Parameters exist only inside the function."],
    example: "function add(a, b) {\n  console.log(a + b);\n}\n\nadd(2, 3);\nadd(10, 5);",
    trace: ["add(2, 3): a = 2, b = 3.", "Print 2 + 3 = 5.", "add(10, 5): a = 10, b = 5.", "Print 10 + 5 = 15."],
    mistakes: ["Passing arguments in the wrong order.", "Calling add(2) and expecting b to be 0. It is undefined."],
    recap: "Parameters are the slots, arguments are the values, and they match by position.",
    exercises: [{
      id: "d2-l3-e1", difficulty: "beginner", question: "What does this print?",
      code: "function subtract(a, b) {\n  console.log(a - b);\n}\nsubtract(10, 4);",
      options: ["6", "-6", "14"], correctAnswer: "6",
      hints: ["Match arguments to parameters by position.", "a is the first argument, b is the second.", "a = 10, b = 4, so 10 - 4."],
      explanation: "Arguments match parameters in order: a = 10 and b = 4, so the result is 6."
    }, {
      id: "d2-l3-e2", difficulty: "intermediate", question: "What does this print?",
      code: "function show(a, b) {\n  console.log(b);\n}\nshow(7);",
      options: ["7", "0", "undefined"], correctAnswer: "undefined",
      hints: ["How many arguments were passed?", "Only a received a value.", "b got nothing, and an unset parameter is undefined."],
      explanation: "Only one argument was passed, so b has no value and is undefined."
    }]
  },
  {
    id: "d2-l4", day: 2, title: "Return Values", durationMinutes: 50,
    description: "Send a result back to the code that called the function.",
    objectives: ["Use return to give back a value", "Tell return from console.log", "Know that return ends the function"],
    concept: "return sends a value back to the caller and stops the function immediately. console.log only displays something and returns nothing.",
    analogy: "Ordering food: console.log is the waiter announcing the dish, return is the plate handed to you.",
    rules: ["return value; ends the function.", "Code after return in the same path never runs.", "A function with no return gives back undefined.", "You can store a returned value in a variable."],
    example: "function multiply(a, b) {\n  return a * b;\n}\n\nlet result = multiply(4, 5);\nconsole.log(result);",
    trace: ["multiply(4, 5) runs with a = 4, b = 5.", "return 20 sends 20 back and the function ends.", "result stores 20.", "console.log prints 20."],
    mistakes: ["Using console.log inside and expecting a value back.", "Writing code after return and expecting it to run.", "Forgetting to use the returned value."],
    recap: "Use return to give a value back. Use console.log only to look at it.",
    exercises: [{
      id: "d2-l4-e1", difficulty: "beginner", question: "What does this print?",
      code: "function double(n) {\n  return n * 2;\n}\nconsole.log(double(6));",
      options: ["6", "12", "undefined"], correctAnswer: "12",
      hints: ["What does double(6) give back?", "Replace the call with its returned value.", "6 * 2 = 12 is returned, then printed."],
      explanation: "double(6) returns 12, and console.log prints that value."
    }, {
      id: "d2-l4-e2", difficulty: "intermediate", question: "What does this print?",
      code: "function test() {\n  console.log(\"A\");\n  return 1;\n  console.log(\"B\");\n}\nconsole.log(test());",
      options: ["A then 1", "A, B, then 1", "1 only"], correctAnswer: "A then 1",
      hints: ["What does return do to the rest of the function?", "Trace test() first, then the outer console.log.", "A prints, return ends the function so B never runs, then 1 is printed."],
      explanation: "A prints inside the function. return 1 ends it, so B is skipped, and the outer console.log prints 1."
    }]
  },
  {
    id: "d2-l5", day: 2, title: "Designing Small Functions", durationMinutes: 50,
    description: "Turn input, process, output into a working function.",
    objectives: ["Plan a function from input, process and output", "Combine conditions with return", "Read arrow function syntax"],
    concept: "A good small function does one job: parameters are the input, the body is the process, and the return value is the output.",
    analogy: "A vending machine slot: coins in, one item out, always the same rule.",
    rules: ["Name the input, process and output before writing.", "Return a value instead of printing, so the result can be reused.", "Arrow form: const add = (a, b) => a + b;"],
    example: "function isEven(n) {\n  return n % 2 === 0;\n}\n\nconsole.log(isEven(8)); // true\nconsole.log(isEven(7)); // false\n\nconst square = (x) => x * x;\nconsole.log(square(5)); // 25",
    trace: ["isEven(8): 8 % 2 is 0, 0 === 0 is true, return true.", "isEven(7): 7 % 2 is 1, 1 === 0 is false, return false.", "square(5): 5 * 5 is 25, returned and printed."],
    mistakes: ["Writing n % 2 = 0 with a single =.", "Printing inside the function when the caller needs the value."],
    recap: "Plan input, process, output, then write a function that returns the answer.",
    exercises: [{
      id: "d2-l5-e1", difficulty: "intermediate", question: "Which function correctly returns true when n is odd?",
      options: ["function isOdd(n) { return n % 2 === 1; }", "function isOdd(n) { n % 2 === 1; }", "function isOdd(n) { return n / 2 === 1; }"],
      correctAnswer: "function isOdd(n) { return n % 2 === 1; }",
      hints: ["The function must give a value back.", "Odd numbers leave a remainder of 1 when divided by 2.", "Pick the option that uses return and %, not /."],
      explanation: "It uses % to get the remainder and return to send back the result. The second has no return, the third uses division."
    }, {
      id: "d2-l5-e2", difficulty: "intermediate", question: "What does this print?",
      code: "const add = (a, b) => a + b;\nconsole.log(add(add(1, 2), 3));",
      options: ["3", "6", "123"], correctAnswer: "6",
      hints: ["Work from the inside out.", "Solve the inner add(1, 2) first.", "add(1, 2) is 3, then add(3, 3) is 6."],
      explanation: "The inner call returns 3, which becomes the first argument of the outer call: 3 + 3 = 6."
    }]
  }
];
