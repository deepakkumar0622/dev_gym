import { Lesson } from "../types/lesson";

export const day1Title = "Think Like a Programmer";

export const day1Lessons: Lesson[] = [
  {
    id: "d1-l1", day: 1, title: "Input, Process, Output", durationMinutes: 45,
    description: "Every program takes something in, works on it, and gives something back.",
    objectives: ["Name the input, process and output of a task", "Describe a problem before coding it"],
    concept: "A program receives input, applies a process, and produces output. Spotting these three parts is the first step of solving any problem.",
    analogy: "A coffee machine: water and beans go in, brewing is the process, coffee comes out.",
    rules: ["Input is the data you start with.", "Process is the rule or calculation applied to it.", "Output is the result shown or returned."],
    example: "// Input\nlet price = 100;\nlet quantity = 3;\n// Process\nlet total = price * quantity;\n// Output\nconsole.log(total); // 300",
    trace: ["Input: price is 100 and quantity is 3.", "Process: multiply 100 by 3.", "Output: print 300."],
    mistakes: ["Starting to write code before naming the output.", "Mixing the process with the input (the formula is not data)."],
    recap: "Before coding, always ask: what goes in, what happens to it, what comes out?",
    exercises: [{
      id: "d1-l1-e1", difficulty: "beginner",
      question: "A student has marks 80, 70 and 90. The program shows the average. Which part is the PROCESS?",
      options: ["80, 70 and 90", "Add the marks and divide by 3", "The average shown on screen"], correctAnswer: "Add the marks and divide by 3",
      hints: ["Process is what the program does to the data.", "Input is the three marks, output is what is shown. What is left?", "The calculation (add, then divide) is the step between the marks and the result."],
      explanation: "The marks are the input, the average is the output, and the calculation connecting them is the process."
    }]
  },
  {
    id: "d1-l2", day: 1, title: "Variables and Data Types", durationMinutes: 50,
    description: "Store values with let and const, and know what kind of value you hold.",
    objectives: ["Declare variables with let and const", "Recognise number, string, boolean, undefined and null"],
    concept: "A variable is a named container for a value. Every value has a type that decides what you can do with it.",
    analogy: "A labelled jar: the label is the name, the contents are the value.",
    rules: ["const: cannot be reassigned. Use it by default.", "let: can be reassigned.", "var: older style with surprising scope. Avoid it for now.", "Types: number, string, boolean, undefined (no value yet), null (intentionally empty)."],
    example: "let age = 24;            // number\nconst name = \"Deepak\";   // string\nlet isLearning = true;   // boolean\nlet city;                // undefined\nlet job = null;          // null\nconsole.log(typeof name);",
    trace: ["age holds 24 (number).", "name holds \"Deepak\" (string) and cannot change.", "isLearning holds true (boolean).", "city has no value yet, so it is undefined.", "typeof name prints string."],
    mistakes: ["Reassigning a const.", "Confusing undefined (never set) with null (set to empty).", "Forgetting quotes, so \"5\" is a string but 5 is a number."],
    recap: "Use const by default, let when the value changes, and always know the type of what you store.",
    exercises: [{
      id: "d1-l2-e1", difficulty: "beginner",
      question: "What is the type of the value in this variable?", code: "let result = \"42\";",
      options: ["number", "string", "boolean"], correctAnswer: "string",
      hints: ["Look at what surrounds the 42.", "Quotes mean text.", "Anything inside quotes is a string, even digits."],
      explanation: "\"42\" has quotes, so it is a string. 42 without quotes would be a number."
    }, {
      id: "d1-l2-e2", difficulty: "beginner",
      question: "What does this print?", code: "let city;\nconsole.log(city);",
      options: ["null", "undefined", "0"], correctAnswer: "undefined",
      hints: ["Was a value ever stored in city?", "Declaring without assigning leaves the variable empty by default.", "JavaScript gives such variables the value undefined."],
      explanation: "A declared variable with no assigned value is undefined. null must be assigned on purpose."
    }]
  },
  {
    id: "d1-l3", day: 1, title: "Trace Code", durationMinutes: 50,
    description: "Run code in your head, one line at a time, and track each value.",
    objectives: ["Execute code line by line", "Track intermediate variable values"],
    concept: "Tracing means following code like the computer does: top to bottom, updating values after every line.",
    analogy: "Following a recipe with a pencil, writing down what is in the bowl after each step.",
    rules: ["Read one line at a time.", "Write the current value of each variable.", "An assignment uses the old value on the right, then stores the result on the left."],
    example: "let score = 10;\nscore = score + 5;\nscore = score * 2;\nconsole.log(score);",
    trace: ["score = 10", "score = 10 + 5, so score = 15", "score = 15 * 2, so score = 30", "Print 30."],
    mistakes: ["Skipping lines and guessing the final answer.", "Reading score = score + 5 as an equation instead of an update."],
    recap: "Make a small table of values and update it after each line. Never guess.",
    exercises: [{
      id: "d1-l3-e1", difficulty: "beginner",
      question: "What does this print?", code: "let score = 10;\nscore = score + 5;\nscore = score * 2;\nconsole.log(score);",
      options: ["15", "30", "20"], correctAnswer: "30",
      hints: ["Track score after every line.", "After line 1 it is 10. Update it for line 2, then line 3.", "10 + 5 = 15, then 15 * 2 = 30."],
      explanation: "score goes 10, then 15, then 30. The final value is printed."
    }, {
      id: "d1-l3-e2", difficulty: "beginner",
      question: "What is the value of b at the end?", code: "let a = 4;\nlet b = a;\na = 9;",
      options: ["4", "9", "13"], correctAnswer: "4",
      hints: ["Does b stay linked to a?", "b copies the value of a at that moment.", "At copy time a was 4. Changing a later does not change b."],
      explanation: "b received a copy of 4. Changing a afterwards leaves b unchanged."
    }]
  },
  {
    id: "d1-l4", day: 1, title: "Conditions", durationMinutes: 50,
    description: "Make the program choose between paths with if, else if and else.",
    objectives: ["Write if / else if / else", "Use comparison and logical operators"],
    concept: "A condition is a yes/no question. Code inside an if block runs only when the answer is true.",
    analogy: "A traffic light: red stops, green goes, otherwise slow down.",
    rules: ["Comparison: >  <  >=  <=  ===  !==", "Logical: && (and), || (or), ! (not)", "Use === to compare, never = (that assigns).", "Only the first matching branch runs."],
    example: "let n = -3;\nif (n > 0) {\n  console.log(\"positive\");\n} else if (n < 0) {\n  console.log(\"negative\");\n} else {\n  console.log(\"zero\");\n}",
    trace: ["Is -3 > 0? No, skip.", "Is -3 < 0? Yes, run this block.", "Print negative. The else is skipped."],
    mistakes: ["Writing = instead of ===.", "Ordering else if branches so an earlier one catches everything."],
    recap: "Conditions let code decide. Test the most specific case first and finish with else.",
    exercises: [{
      id: "d1-l4-e1", difficulty: "beginner",
      question: "A program checks a number n. Which condition correctly detects ZERO?",
      options: ["n = 0", "n === 0", "n > 0"], correctAnswer: "n === 0",
      hints: ["You need a comparison, not an assignment.", "A single = stores a value. Three = compares.", "Equality in JavaScript is ===."],
      explanation: "=== compares two values. A single = would assign 0 to n."
    }, {
      id: "d1-l4-e2", difficulty: "beginner",
      question: "What does this print?", code: "let age = 20;\nif (age >= 18 && age < 21) {\n  console.log(\"A\");\n} else {\n  console.log(\"B\");\n}",
      options: ["A", "B", "Nothing"], correctAnswer: "A",
      hints: ["&& needs both sides true.", "Check 20 >= 18, then 20 < 21.", "Both are true, so the if block runs."],
      explanation: "20 >= 18 is true and 20 < 21 is true, so && is true and A is printed."
    }]
  },
  {
    id: "d1-l5", day: 1, title: "Loops", durationMinutes: 50,
    description: "Repeat work without repeating code.",
    objectives: ["Read for and while loops", "Count how many times a loop runs"],
    concept: "A loop repeats a block while its condition stays true.",
    analogy: "Doing push-ups: repeat until you reach 10.",
    rules: ["for (start; condition; step) { ... }", "Initialization runs once, the condition is checked before each round, the step runs after each round.", "while (condition) { ... } checks first, then runs.", "Always change something so the condition can become false."],
    example: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}\n// prints 1, 2, 3",
    trace: ["i = 1, 1 <= 3 true, print 1, i becomes 2.", "i = 2, true, print 2, i becomes 3.", "i = 3, true, print 3, i becomes 4.", "i = 4, 4 <= 3 false, loop ends."],
    mistakes: ["Forgetting the increment, which creates an infinite loop.", "Off-by-one errors: < versus <=."],
    recap: "Know the start, the stop condition and the step, and trace the first and last rounds.",
    exercises: [{
      id: "d1-l5-e1", difficulty: "beginner",
      question: "How many times does this loop run?", code: "for (let i = 0; i < 5; i++) {\n  console.log(i);\n}",
      options: ["4", "5", "6"], correctAnswer: "5",
      hints: ["List the values of i that pass the condition.", "i starts at 0 and the loop continues while i < 5.", "i is 0, 1, 2, 3, 4. That is five values."],
      explanation: "The loop runs for i = 0, 1, 2, 3, 4. When i becomes 5 the condition fails."
    }]
  }
];
