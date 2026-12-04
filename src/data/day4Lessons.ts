import { Lesson } from "../types/lesson";

export const day4Title = "Strings, Objects and Problem Decomposition";

export const day4Lessons: Lesson[] = [
  {
    id: "d4-l1", day: 4, title: "Working with Strings", durationMinutes: 45,
    description: "Read, measure and join text.",
    objectives: ["Read characters by index", "Use length", "Join strings with + and template literals"],
    concept: "A string is text. Like an array, its characters have indexes starting at 0, and it has a length. Strings cannot be changed in place.",
    analogy: "A string is a row of letter tiles, each with a position number.",
    rules: ["\"hello\"[0] is \"h\".", "\"hello\".length is 5.", "Join with + or a template literal: `Hi ${name}`.", "Strings are immutable. Methods return a new string."],
    example: "const word = \"hello\";\nconsole.log(word[0]);\nconsole.log(word.length);\nconsole.log(word[word.length - 1]);\n\nconst name = \"Deepak\";\nconsole.log(`Hi ${name}, you have ${2 + 3} tasks`);",
    trace: ["word[0] is \"h\".", "length counts 5 characters.", "The last index is 4, so \"o\".", "The template literal puts name and 2 + 3 inside the text: \"Hi Deepak, you have 5 tasks\"."],
    mistakes: ["Counting characters from 1.", "Using quotes instead of backticks, so ${} does not work.", "Expecting word[0] = \"j\" to change the string. It does nothing."],
    recap: "Strings behave like read-only arrays of characters. Use template literals to build text.",
    exercises: [{
      id: "d4-l1-e1", difficulty: "beginner", question: "What does this print?", code: "const s = \"coding\";\nconsole.log(s[1]);",
      options: ["c", "o", "d"], correctAnswer: "o",
      hints: ["Which number does the index start at?", "Index 0 is \"c\".", "Index 1 is the second character, \"o\"."],
      explanation: "Indexes start at 0, so s[1] is the second letter, \"o\"."
    }, {
      id: "d4-l1-e2", difficulty: "beginner", question: "What does this print?", code: "const n = 4;\nconsole.log(`Total: ${n * 2}`);",
      options: ["Total: 8", "Total: ${n * 2}", "Total: n * 2"], correctAnswer: "Total: 8",
      hints: ["Look at the kind of quotes used.", "Backticks evaluate whatever is inside ${ }.", "n * 2 is 8, inserted into the text."],
      explanation: "Template literals calculate the expression inside ${ } and place the result in the text."
    }]
  },
  {
    id: "d4-l2", day: 4, title: "String Methods", durationMinutes: 50,
    description: "Change case, trim, search, split and slice text.",
    objectives: ["Use toUpperCase, trim, includes and slice", "Turn a string into an array and back"],
    concept: "Strings come with methods for common jobs. Every method returns a new value and leaves the original string untouched.",
    analogy: "A text editor's tools: each one gives you a modified copy.",
    rules: ["toUpperCase() and toLowerCase() change case.", "trim() removes spaces at both ends.", "includes(x) and indexOf(x) search.", "slice(start, end) copies a part. The end is excluded.", "split(\" \") makes an array, join(\" \") makes a string again.", "Reverse a string: split(\"\").reverse().join(\"\")."],
    example: "const text = \"  Hello World  \";\nconst clean = text.trim();\nconsole.log(clean.toUpperCase());\nconsole.log(clean.includes(\"World\"));\nconsole.log(clean.slice(0, 5));\nconsole.log(clean.split(\" \"));\nconsole.log(\"abc\".split(\"\").reverse().join(\"\"));",
    trace: ["trim() gives \"Hello World\".", "toUpperCase() gives \"HELLO WORLD\".", "includes(\"World\") is true.", "slice(0, 5) takes indexes 0 to 4: \"Hello\".", "split(\" \") gives [\"Hello\", \"World\"].", "\"abc\" becomes [\"a\",\"b\",\"c\"], reversed, then joined as \"cba\"."],
    mistakes: ["Calling text.toUpperCase() and ignoring the result.", "Forgetting that includes is case sensitive.", "Expecting slice to include the end index."],
    recap: "Methods return new strings. Chain them, and use split and join to move between strings and arrays.",
    exercises: [{
      id: "d4-l2-e1", difficulty: "beginner", question: "What does this print?", code: "let name = \"deepak\";\nname.toUpperCase();\nconsole.log(name);",
      options: ["DEEPAK", "deepak", "undefined"], correctAnswer: "deepak",
      hints: ["Is the result of toUpperCase stored anywhere?", "Strings cannot change in place.", "name was never reassigned, so it is unchanged."],
      explanation: "toUpperCase returns a new string, but the result was thrown away. name is still \"deepak\"."
    }, {
      id: "d4-l2-e2", difficulty: "intermediate", question: "What does this print?", code: "console.log(\"a-b-c\".split(\"-\").length);",
      options: ["1", "3", "5"], correctAnswer: "3",
      hints: ["split returns an array.", "It cuts the text at every \"-\".", "The pieces are \"a\", \"b\" and \"c\"."],
      explanation: "split(\"-\") gives [\"a\", \"b\", \"c\"], an array with 3 items."
    }]
  },
  {
    id: "d4-l3", day: 4, title: "Objects", durationMinutes: 50,
    description: "Group related values under named keys.",
    objectives: ["Create an object", "Read and change properties", "Handle missing keys"],
    concept: "An object stores related data as key-value pairs. You read a value by its key name instead of a number.",
    analogy: "A contact card: name, phone and city, each with a label.",
    rules: ["Create: { name: \"Asha\", age: 24 }.", "Read with dot notation: user.name.", "Use brackets for a variable key: user[key].", "Add or change: user.city = \"Madurai\".", "A missing key gives undefined.", "delete user.age removes a key."],
    example: "const user = { name: \"Asha\", age: 24 };\nconsole.log(user.name);\nuser.age = 25;\nuser.city = \"Madurai\";\nconsole.log(user);\n\nconst key = \"city\";\nconsole.log(user[key]);\nconsole.log(user.phone);",
    trace: ["user.name is \"Asha\".", "age is updated to 25.", "city is added as a new key.", "user[key] reads the key named \"city\": \"Madurai\".", "phone does not exist, so undefined."],
    mistakes: ["Using user[name] when you mean user.name or user[\"name\"].", "Expecting an error for a missing key.", "Thinking const stops you changing properties."],
    recap: "Objects pair names with values. Use dot notation for fixed keys and brackets for variable ones.",
    exercises: [{
      id: "d4-l3-e1", difficulty: "beginner", question: "What does this print?", code: "const car = { brand: \"Kia\", year: 2020 };\ncar.year = 2024;\nconsole.log(car.year);",
      options: ["2020", "2024", "undefined"], correctAnswer: "2024",
      hints: ["Can an object's property be changed after creation?", "The assignment overwrites the old value.", "year was 2020, then set to 2024."],
      explanation: "Assigning to an existing key replaces its value, so year is 2024."
    }, {
      id: "d4-l3-e2", difficulty: "intermediate", question: "What does this print?", code: "const p = { name: \"Ravi\" };\nconst key = \"name\";\nconsole.log(p[key]);",
      options: ["\"Ravi\"", "undefined", "\"name\""], correctAnswer: "\"Ravi\"",
      hints: ["key is a variable holding text.", "Brackets use the value inside the variable.", "p[key] becomes p[\"name\"]."],
      explanation: "Brackets evaluate key first, giving \"name\", so p[key] reads p.name, which is \"Ravi\"."
    }]
  },
  {
    id: "d4-l4", day: 4, title: "Arrays of Objects and Looping Objects", durationMinutes: 50,
    description: "Work with lists of records, the shape of most real data.",
    objectives: ["Loop over an array of objects", "Read keys and values with Object.keys and Object.entries", "Filter and map records"],
    concept: "Real data is usually a list of objects, such as users or products. You loop over the list and read keys from each item.",
    analogy: "A spreadsheet: each row is an object, each column is a key.",
    rules: ["users[0].name reads a key from the first object.", "for (const u of users) visits each record.", "Object.keys(obj) gives the keys, Object.values(obj) the values.", "Object.entries(obj) gives [key, value] pairs.", "filter and map work on arrays of objects too."],
    example: "const users = [\n  { name: \"Asha\", age: 24 },\n  { name: \"Ravi\", age: 17 },\n  { name: \"Meena\", age: 30 }\n];\nfor (const u of users) {\n  console.log(u.name);\n}\nconsole.log(users.filter((u) => u.age >= 18).map((u) => u.name));\nconsole.log(Object.keys(users[0]));",
    trace: ["The loop prints Asha, Ravi, Meena.", "filter keeps Asha and Meena (age 18 or more).", "map turns those records into names: [\"Asha\", \"Meena\"].", "Object.keys(users[0]) gives [\"name\", \"age\"]."],
    mistakes: ["Writing users.name instead of users[0].name.", "Forgetting that map returns the value you give it, not the whole object.", "Using for...of on a plain object. Use Object.keys or Object.entries."],
    recap: "Loop over the array, then read keys from each object. Chain filter and map for quick answers.",
    exercises: [{
      id: "d4-l4-e1", difficulty: "intermediate", question: "What does this print?", code: "const items = [\n  { name: \"pen\", price: 10 },\n  { name: \"book\", price: 50 }\n];\nlet total = 0;\nfor (const item of items) {\n  total = total + item.price;\n}\nconsole.log(total);",
      options: ["10", "50", "60"], correctAnswer: "60",
      hints: ["total is a running sum.", "Each round adds one item's price.", "0 + 10 = 10, then 10 + 50 = 60."],
      explanation: "The loop adds the price of each object: 10 + 50 = 60."
    }, {
      id: "d4-l4-e2", difficulty: "intermediate", question: "What does this print?", code: "const o = { a: 1, b: 2, c: 3 };\nconsole.log(Object.keys(o).length);",
      options: ["3", "6", "abc"], correctAnswer: "3",
      hints: ["Object.keys returns an array.", "What are the keys of o?", "The keys are \"a\", \"b\", \"c\", so the array has 3 items."],
      explanation: "Object.keys(o) is [\"a\", \"b\", \"c\"], and its length is 3."
    }]
  },
  {
    id: "d4-l5", day: 4, title: "Problem Decomposition", durationMinutes: 55,
    description: "Break a problem into small steps before writing code.",
    objectives: ["Split a problem into input, steps and output", "Write pseudocode", "Test with sample inputs"],
    concept: "A big problem becomes easy when you cut it into small steps you already know how to code. Plan first, then translate each step.",
    analogy: "Cooking a meal: you do not cook everything at once. You chop, boil, fry and plate.",
    rules: ["1. Understand: restate the problem in your own words.", "2. Name the input and the expected output.", "3. Write the steps in plain language (pseudocode).", "4. Convert each step to code.", "5. Test with a normal case and an edge case, such as an empty string."],
    example: "// Problem: count the vowels in a word.\n// Input: a string. Output: a number.\n// Steps: 1) count = 0  2) loop over characters\n//        3) if the character is a vowel, count++  4) return count\nfunction countVowels(word) {\n  let count = 0;\n  for (const ch of word.toLowerCase()) {\n    if (\"aeiou\".includes(ch)) {\n      count++;\n    }\n  }\n  return count;\n}\nconsole.log(countVowels(\"Education\")); // 5",
    trace: ["Plan: count starts at 0.", "Lowercase the word so \"E\" matches \"e\".", "Check every character against \"aeiou\".", "e, u, a, i, o are vowels, so count is 5.", "Edge case: an empty string skips the loop and returns 0."],
    mistakes: ["Writing code before you know the output.", "Ignoring edge cases such as empty input or capital letters.", "Trying to solve everything in one step."],
    recap: "Understand, plan in pseudocode, code each step, then test normal and edge cases.",
    exercises: [{
      id: "d4-l5-e1", difficulty: "intermediate", question: "You must count how many words are in a sentence. Which plan is the best first step?",
      options: ["Start writing a loop immediately", "Split the sentence into an array of words, then take its length", "Count the letters"], correctAnswer: "Split the sentence into an array of words, then take its length",
      hints: ["Pick the step that turns the problem into one you already know.", "You know how to split strings and measure arrays.", "split(\" \") gives the words, and length counts them."],
      explanation: "Decomposing the problem into split then length uses tools you already know, with no loop needed."
    }, {
      id: "d4-l5-e2", difficulty: "intermediate", question: "Which edge case should you test for countVowels?",
      options: ["An empty string", "A very long poem only", "A number type only"], correctAnswer: "An empty string",
      hints: ["Edge cases are the inputs most likely to break a solution.", "What is the smallest possible input?", "An empty string has no characters to loop over."],
      explanation: "An empty string is the smallest input. A correct solution should return 0 without errors."
    }]
  }
];
