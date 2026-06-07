

function removeAt(arr,index){
    for(let i=index; i< arr.length-1; i++){
        arr[i] = arr[i+1];
    }
    arr.length--;
}


const array1 = [1, 2, 2, 4, 5];
removeAt(array1, 2)
console.log(array1)

1. What are Preload, Reconnect, Prefetch, and Prerender?



TypeScript
class vs interface
any vs unknown
extends vs implements (Inheritance)
Access Modifiers (public, private, protected)
🔹 JavaScript Core
console.log(A) → const a (Temporal Dead Zone)
console.log(b) → let b (Temporal Dead Zone)
console.log(c) → var c (Hoisting)
Call by Value vs Call by Reference
call, apply, and bind
Closures, Hoisting, Prototype & Prototype Chain
🔹 Promises & Async
Promise.race() vs Promise.any()
Promise.all() vs Promise.allSettled()
Purpose of Promise.finally()
Synchronous vs Asynchronous Error Handling
Can you use .catch() without try?
throw new Error()
Microtasks vs Macrotasks
process.nextTick()
What does an async function return?
Event Loop Phases (Node.js)
🔹 Node.js & NPM
npm i vs npm ci
package.json vs package-lock.json


1. Two Sum
2. Valid Parentheses
3. Merge Two Sorted Arrays
4. Move Zeroes to End
5. Find Missing Number in Array
6. Count Unique Values
7. Reverse a Linked List
8. Palindrome Checker
9. Max/Min in Array
10. Climbing Stairs (DP)
11. Intersection of Two Arrays
12. FizzBuzz
13. Merge Strings Alternately
14. Maximum Subarray (Kadane’s Algo)
15. Remove Duplicates from Sorted Array
🧠 Practice sites: LeetCode, NeetCode 150, FrontendExpert

⚙️ Medium (Pattern + Precision)
1. Longest Substring Without Repeating Characters
2. Group Anagrams
3. Sliding Window Maximum
4. Flatten Nested Arrays
5. Rotate Array
6. Top K Frequent Elements
7. Merge Intervals
8. LRU Cache
9. Deep Clone Object
10. Search in Rotated Sorted Array
11. Decode String
12. Longest Palindromic…


function intersection(arr1,arr2){
    let set = new Set(arr1);
    let result = new Set();
    
    for(let data of arr2){
        if(set.has(data)){
            result.add(data)
        }
    }
    
    return Array.from(result)
};

console.log(intersection([1,2,2,1], [2,2])); // [2];


1) What are Core and Shared modules? Explain the difference with practical example
2) Give a practical example of fromEvent operator
3) Practical use cases of pure and impure pipes in industry
4) What is access token and refresh token?
5) How can you improve Angular application performance?
6) What is Angular Universal and why is it used?
7) How can you dynamically load a component in Angular?
8) How do you create a custom pipe in Angular? Write code
9) What is the role of Injector in Angular?
10) What are Angular Guards and their different types?
11) What is trackBy in ngFor and why is it important?
12) What is ngZone in Angular?
13) Angular lifecycle hooks and their real usage
14) Difference between template-driven and reactive forms
15) Explain Angular change detection mechanism
16) Purpose of @Input and @Output decorators
17) Hot vs Cold Observables
18) Create a service in Angular and perform CRUD operations
Write generic reactive form code with validations
19) Can we write [ngIf] ? If yes, how? If no, explain
20) Difference between constructor and ngOnInit
21) How do you secure Angular applications from XSS attacks?
22) Explain RxJS operators
23) Difference between ViewChild and ContentChild
24) How would you debug an Angular application?
25) Scenario-based questions on: asked to write below syntax 
switchMap , concatMap, mergeMap, forkJoin
26) Write code where API fails first time and succeeds second time


𝗥𝗼𝘂𝗻𝗱 𝟭 - 𝗧𝗲𝗰𝗵𝗻𝗶𝗰𝗮𝗹 𝟭 (𝗥𝗲𝗮𝗰𝘁 | 𝗝𝗮𝘃𝗮𝗦𝗰𝗿𝗶𝗽𝘁 | 𝗗𝗦𝗔)

1️⃣ Explain React rendering lifecycle and how React.memo, useMemo, and useCallback improve performance.
2️⃣ Difference between state and props in React. How does state management work in large-scale applications?
3️⃣ How would you optimize a slow React application with unnecessary re-renders?
4️⃣ Write a JavaScript function to remove duplicate objects from an array based on a specific key.
5️⃣ Explain closures, event loop, promises, async/await, and hoisting in JavaScript with real examples.
6️⃣ DSA question: Find the second largest element in an array with optimal time complexity.

𝗥𝗼𝘂𝗻𝗱 𝟮 - 𝗧𝗲𝗰𝗵𝗻𝗶𝗰𝗮𝗹 𝟮 (𝗡𝗼𝗱𝗲.𝗷𝘀 | 𝗦𝘆𝘀𝘁𝗲𝗺 𝗗𝗲𝘀𝗶𝗴𝗻 | 𝗗𝗮𝘁𝗮𝗯𝗮𝘀𝗲)

1️⃣ How do you design scalable REST APIs in Node.js and Express.js?
2️⃣ Explain authentication and authorization using JWT and refresh tokens.
3️⃣ How would you handle caching and performance optimization in backend applications?
4️⃣ Difference between SQL and NoSQL databases. When would you choose MongoDB over MySQL?
5️⃣ Explain indexing and query optimization techniques you have used in production.
6️⃣ Design a scalable e-commerce or chat application architecture.

𝗥𝗼𝘂𝗻𝗱 𝟯 - 𝗠𝗮𝗻𝗮𝗴𝗲𝗿𝗶𝗮𝗹 / 𝗕𝗲𝗵𝗮𝘃𝗶𝗼𝗿𝗮𝗹

1️⃣ Tell me about a challenging production issue you resolved under tight deadlines.
2️⃣ How do you handle code reviews and mentor junior developers?
3️⃣ How do you manage conflicting priorities while ensuring timely delivery?
4️⃣ What’s your approach when requirements change during sprint execution?