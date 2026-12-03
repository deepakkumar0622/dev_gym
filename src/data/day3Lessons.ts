import { Lesson } from "../types/lesson";

export const day3Title = "Arrays";

export const day3Lessons: Lesson[] = [
  {
    id: "d3-l1", day: 3, title: "Creating and Reading Arrays", durationMinutes: 45,
    description: "Store many values in one variable and reach them by position.",
    objectives: ["Create an array", "Read items by index", "Use length to find the last item"],
    concept: "An array is an ordered list of values stored in one variable. Each value has an index, and indexes start at 0.",
    analogy: "A row of numbered lockers where the first locker is number 0.",
    rules: ["Create with square brackets: [10, 20, 30].", "fruits[0] is the first item.", "fruits.length is the number of items.", "The last item is at index length - 1.", "A missing index gives undefined."],
    example: "const fruits = [\"apple\", \"banana\", \"mango\"];\nconsole.log(fruits[0]);\nconsole.log(fruits[2]);\nconsole.log(fruits.length);\nconsole.log(fruits[fruits.length - 1]);\nconsole.log(fruits[5]);",
    trace: ["fruits[0] is \"apple\".", "fruits[2] is \"mango\".", "length counts the items, so 3.", "length - 1 is 2, so the last item is \"mango\".", "There is no index 5, so undefined."],
    mistakes: ["Counting from 1 instead of 0.", "Using fruits[fruits.length] for the last item. That index does not exist.", "Expecting an error for a missing index. You get undefined."],
    recap: "Indexes start at 0, length is the count, and the last index is length - 1.",
    exercises: [{
      id: "d3-l1-e1", difficulty: "beginner", question: "What does this print?", code: "const nums = [5, 8, 12, 20];\nconsole.log(nums[2]);",
      options: ["8", "12", "20"], correctAnswer: "12",
      hints: ["Which number does the index start from?", "Count positions: 0, 1, 2.", "Index 0 is 5, index 1 is 8, index 2 is 12."],
      explanation: "Indexes start at 0, so nums[2] is the third item, 12."
    }, {
      id: "d3-l1-e2", difficulty: "beginner", question: "Which expression gives the LAST item of an array named list?",
      options: ["list[list.length]", "list[list.length - 1]", "list[-1]"], correctAnswer: "list[list.length - 1]",
      hints: ["If length is 4, what are the valid indexes?", "They run from 0 to 3.", "The last index is always length - 1."],
      explanation: "With length 4 the indexes are 0 to 3, so the last one is length - 1."
    }]
  },
  {
    id: "d3-l2", day: 3, title: "Adding and Removing Items", durationMinutes: 45,
    description: "Change an array with push, pop, shift and unshift.",
    objectives: ["Add items to either end", "Remove items from either end", "Update an item by index"],
    concept: "Arrays can change after they are created. Four methods work on the two ends: push and pop on the end, unshift and shift on the start.",
    analogy: "A stack of plates: push puts one on top, pop takes the top one off.",
    rules: ["push(x) adds to the end.", "pop() removes the last item and returns it.", "unshift(x) adds to the start.", "shift() removes the first item and returns it.", "arr[1] = 99 replaces the item at index 1.", "A const array can still be changed. Only reassigning the variable is blocked."],
    example: "const a = [1, 2, 3];\na.push(4);      // [1, 2, 3, 4]\na.pop();        // [1, 2, 3]\na.unshift(0);   // [0, 1, 2, 3]\na.shift();      // [1, 2, 3]\na[1] = 99;      // [1, 99, 3]\nconsole.log(a);",
    trace: ["Start with [1, 2, 3].", "push(4) puts 4 at the end.", "pop() removes that 4 again.", "unshift(0) puts 0 at the front.", "shift() removes that 0.", "a[1] = 99 overwrites the 2, giving [1, 99, 3]."],
    mistakes: ["Mixing up push (end) and unshift (start).", "Thinking const makes the contents fixed.", "Forgetting that pop and shift change the array."],
    recap: "push and pop work at the end, unshift and shift at the start, and the array changes in place.",
    exercises: [{
      id: "d3-l2-e1", difficulty: "beginner", question: "What does this print?", code: "const a = [1, 2, 3];\na.push(4);\na.shift();\nconsole.log(a);",
      options: ["[1, 2, 3]", "[2, 3, 4]", "[1, 2, 3, 4]"], correctAnswer: "[2, 3, 4]",
      hints: ["Track the array after each line.", "push adds at the end, shift removes from the start.", "[1, 2, 3] becomes [1, 2, 3, 4], then the 1 is removed."],
      explanation: "push(4) gives [1, 2, 3, 4], then shift() removes the first item, leaving [2, 3, 4]."
    }, {
      id: "d3-l2-e2", difficulty: "intermediate", question: "What is the value of x?", code: "const a = [10, 20, 30];\nconst x = a.pop();",
      options: ["10", "30", "[10, 20]"], correctAnswer: "30",
      hints: ["pop both changes the array and gives something back.", "Which end does pop work on?", "It removes and returns the last item."],
      explanation: "pop() returns the item it removed, which is the last one, 30. The array is now [10, 20]."
    }]
  },
  {
    id: "d3-l3", day: 3, title: "Looping Through Arrays", durationMinutes: 50,
    description: "Visit every item with for and for...of.",
    objectives: ["Loop with an index", "Loop with for...of", "Choose between the two"],
    concept: "Most array work means visiting every item. A for loop uses the index, and for...of gives you each value directly.",
    analogy: "Walking down the row of lockers and opening each one in turn.",
    rules: ["for (let i = 0; i < arr.length; i++) uses arr[i].", "Use < length, not <=.", "for (const item of arr) gives each value.", "Use the index loop when you need the position."],
    example: "const nums = [3, 7, 2];\nlet sum = 0;\n\nfor (let i = 0; i < nums.length; i++) {\n  sum = sum + nums[i];\n}\nconsole.log(sum);\n\nfor (const n of nums) {\n  console.log(n);\n}",
    trace: ["sum starts at 0.", "i = 0: sum = 0 + 3 = 3.", "i = 1: sum = 3 + 7 = 10.", "i = 2: sum = 10 + 2 = 12.", "i = 3 fails the condition, so the loop ends and 12 prints.", "for...of then prints 3, 7, 2."],
    mistakes: ["Using i <= nums.length, which reads past the end and gives undefined.", "Forgetting to start sum at 0.", "Changing the array while looping over it."],
    recap: "Loop from 0 while i < length. Keep a running value outside the loop and update it inside.",
    exercises: [{
      id: "d3-l3-e1", difficulty: "beginner", question: "What does this print?", code: "const nums = [2, 4, 6];\nlet total = 0;\nfor (let i = 0; i < nums.length; i++) {\n  total = total + nums[i];\n}\nconsole.log(total);",
      options: ["6", "12", "24"], correctAnswer: "12",
      hints: ["total is a running sum.", "Track total after each round.", "0 + 2 = 2, then 2 + 4 = 6, then 6 + 6 = 12."],
      explanation: "The loop adds every item to total: 2 + 4 + 6 = 12."
    }, {
      id: "d3-l3-e2", difficulty: "intermediate", question: "What goes wrong with this loop?", code: "const nums = [1, 2, 3];\nfor (let i = 0; i <= nums.length; i++) {\n  console.log(nums[i]);\n}",
      options: ["It prints 1, 2, 3 correctly", "It prints 1, 2, 3, then undefined", "It never stops"], correctAnswer: "It prints 1, 2, 3, then undefined",
      hints: ["What is the last valid index?", "length is 3, so valid indexes are 0 to 2.", "<= lets i reach 3, and nums[3] does not exist."],
      explanation: "With <=, i reaches 3 and nums[3] is undefined. Use i < nums.length."
    }]
  },
  {
    id: "d3-l4", day: 3, title: "Searching and Transforming", durationMinutes: 50,
    description: "Use includes, indexOf, join, slice, map and filter.",
    objectives: ["Check whether an item exists", "Find a position", "Build a new array with map and filter"],
    concept: "Built-in methods do common jobs for you. Some answer a question about the array, and map and filter return a brand new array without changing the original.",
    analogy: "map is a photocopier that edits each page, filter is a sieve that keeps only matching items.",
    rules: ["includes(x) returns true or false.", "indexOf(x) returns the index, or -1 if missing.", "join(\", \") makes one string.", "slice(start, end) copies a part. The end index is excluded.", "map(fn) transforms every item.", "filter(fn) keeps items where fn returns true."],
    example: "const nums = [1, 2, 3, 4, 5];\nconsole.log(nums.includes(3));\nconsole.log(nums.indexOf(9));\nconsole.log(nums.slice(1, 3));\nconsole.log(nums.map((n) => n * 2));\nconsole.log(nums.filter((n) => n % 2 === 0));\nconsole.log(nums.join(\"-\"));",
    trace: ["includes(3): 3 is in the array, so true.", "indexOf(9): not found, so -1.", "slice(1, 3): indexes 1 and 2, so [2, 3].", "map doubles each item: [2, 4, 6, 8, 10].", "filter keeps the even numbers: [2, 4].", "join gives \"1-2-3-4-5\"."],
    mistakes: ["Expecting slice to include the end index.", "Forgetting that indexOf returns -1, not false.", "Expecting map or filter to change the original array."],
    recap: "Use includes to check, indexOf to locate, and map and filter to build new arrays.",
    exercises: [{
      id: "d3-l4-e1", difficulty: "beginner", question: "What does this print?", code: "const a = [10, 20, 30];\nconsole.log(a.indexOf(40));",
      options: ["undefined", "false", "-1"], correctAnswer: "-1",
      hints: ["indexOf returns a number, always.", "What number signals not found?", "It returns -1 when the item is missing."],
      explanation: "indexOf returns the position, or -1 when the item is not in the array."
    }, {
      id: "d3-l4-e2", difficulty: "intermediate", question: "What does this print?", code: "const nums = [1, 2, 3, 4];\nconsole.log(nums.filter((n) => n > 2));",
      options: ["[3, 4]", "[1, 2]", "[false, false, true, true]"], correctAnswer: "[3, 4]",
      hints: ["filter keeps items, it does not convert them.", "Which items satisfy n > 2?", "Only 3 and 4 pass the test."],
      explanation: "filter keeps the items for which the test is true, so the result is [3, 4]."
    }]
  },
  {
    id: "d3-l5", day: 3, title: "Array Problems", durationMinutes: 50,
    description: "Combine loops and conditions to solve typical array tasks.",
    objectives: ["Find the largest item", "Count items that match a rule", "Plan a solution before coding"],
    concept: "Most array problems follow one pattern: loop through the items, keep one value outside the loop, and update it with a condition.",
    analogy: "Walking through a room keeping track of the tallest person so far.",
    rules: ["Start the tracking variable with a sensible value, such as the first item.", "Compare each item to the tracker.", "Update the tracker only when the condition is true.", "Return the tracker after the loop."],
    example: "function findMax(nums) {\n  let max = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    if (nums[i] > max) {\n      max = nums[i];\n    }\n  }\n  return max;\n}\n\nconsole.log(findMax([4, 9, 2, 7]));",
    trace: ["max starts as 4.", "i = 1: 9 > 4, so max = 9.", "i = 2: 2 > 9 is false, max stays 9.", "i = 3: 7 > 9 is false, max stays 9.", "The loop ends and 9 is returned."],
    mistakes: ["Starting max at 0, which fails for all-negative arrays.", "Returning inside the loop and stopping early.", "Not testing an array with a single item."],
    recap: "Loop, compare, update, return. Start the tracker from the first item.",
    exercises: [{
      id: "d3-l5-e1", difficulty: "intermediate", question: "What does this print?", code: "const nums = [3, 8, 1, 9, 4];\nlet count = 0;\nfor (const n of nums) {\n  if (n > 3) {\n    count++;\n  }\n}\nconsole.log(count);",
      options: ["2", "3", "4"], correctAnswer: "3",
      hints: ["count goes up only when the condition is true.", "Test each number against n > 3.", "8, 9 and 4 pass. 3 and 1 do not."],
      explanation: "8, 9 and 4 are greater than 3, so count ends at 3."
    }, {
      id: "d3-l5-e2", difficulty: "intermediate", question: "Why is starting with let max = 0 risky in findMax?",
      options: ["It is slower", "It fails when every number is negative", "It causes a syntax error"], correctAnswer: "It fails when every number is negative",
      hints: ["Think of the array [-5, -2, -8].", "Is any item greater than 0?", "max would stay 0, which is not even in the array."],
      explanation: "With all negative numbers nothing beats 0, so you return 0, a value that was never in the array. Start with nums[0] instead."
    }]
  }
];
