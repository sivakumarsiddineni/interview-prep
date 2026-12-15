// Kanade's Algorithm for finding sub-arrays (Max Sum) dynamic programming

function findSubArr(arr) {
    let maxSum = 0;
    let currentSum = 0;
    for (let i = 0; i < arr.length; i++) {
        currentSum = Math.max(arr[i], currentSum + arr[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
}

console.log(findSubArr([1, -2, 3, 4, -5, 8]));


// Maximum Product Subarray - Approach 1
function maxProduct(arr) {
  let maxProdSum = arr[0];
  let minProdSum = arr[0];
  let totalSum = arr[0];

  for (let i = 1; i < arr.length; i++) {
    const maxProdSumCopy = maxProdSum;
    const minProdSumCopy = minProdSum;

    maxProdSum = Math.max(
      arr[i],
      maxProdSumCopy * arr[i],
      minProdSumCopy * arr[i]
    );

    minProdSum = Math.min(
      arr[i],
      maxProdSumCopy * arr[i],
      minProdSumCopy * arr[i]
    );

    totalSum = Math.max(totalSum, maxProdSum);
  }

  return totalSum;
}

console.log(maxProduct([2, 3, -2, 4])); // 6


// word break problem (dynamic programming)
function wordBreak(s,wordDict){
    let fn = (rem)=>{
     if(rem === '') return true;
     let res = false;
    for(let i=0; i < rem.length; i++){
         let strSub = rem.substring(0,i+1);
         if(wordDict.includes(strSub) && fn(rem.substring(i + 1))){
             return true;
         }
    }
     return res;
    };
   return fn(s);
}

let s = "leetcode";
let wordDict = ["leet","code"];
console.log(wordBreak(s,wordDict));
console.log(wordBreak("leetcode", ["leet", "code"]));
console.log(wordBreak("applepenapple", ["apple", "pen"]));
console.log(wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"])); 


// longest increasing subsequence (dynamic programming);

function lengthOfLIS(arr){
    let n = arr.length;
    let dp = new Array(n).fill(1);
    
    for(let i=0; i < n; i++){
         for(let j=0; j < i; j++){
              if(arr[j] < arr[i]){
                  dp[i] = Math.max(dp[i],dp[j]+1);
              }
             
         }
    };
    
    return Math.max(...dp)
}

console.log(lengthOfLIS([3, 1, 5, 2, 6, 4, 9]));
console.log(lengthOfLIS("bdacfe")); // 3



//  interviewed for an SDE-2 Frontend position at Clinikally (YC S22).
// There were two technical rounds. I don’t remember every question word for word, but here’s a close reconstruction of what I was asked.

// Round 1: JavaScript and React fundamentals
// The round began with several output-based questions:

// What will this print?

// console.log(0.1 + 0.2 === 0.3);
// console.log(typeof null);
// console.log(typeof (0 / 0));

// What will be the order of execution?

// console.log("start");

// async function foo1() {
//   console.log("A");
//   await foo2();
//   console.log("B");
// }

// async function foo2() {
//   console.log("C");
// }

// setTimeout(() => {
//   console.log("D");
// }, 0);

// foo1();

// new Promise((resolve) => {
//   console.log("E");
//   resolve();
// }).then(() => {
//   console.log("F");
// });

// console.log("end");

// The follow-up questions included:
// → How does the JavaScript event loop work?
// → What is the difference between the microtask queue and the macrotask queue?
// → What is hoisting, and how does it work for var, let, const, and function declarations?
// → What is the difference between Promise.all() and Promise.any()?
// → What are higher-order functions in JavaScript?
// → What is a higher-order component in React?
// → What is the difference between useMemo and useCallback?

// Round 2: CSS and machine coding

// The CSS questions included:
// → What is a CSS stacking context?
// → Why might an element with a higher z-index still appear behind another element?
// → What is the difference between display: none and visibility: hidden?
// → How would you animate the expansion and collapse of an accordion?
// → What is the difference between pseudo-classes and pseudo-elements?

// Then I was given two machine-coding problems:

// 1. Reusable data table
// I was given a column definition and asked to build a reusable React data table that could render different datasets using the provided configuration.

// 2. Modal using React Portals
// I was asked:
// → What are React Portals?
// → Why are portals useful when building a modal?
// → Build a reusable modal component using createPortal.

// Overall, the interview tested JavaScript fundamentals, React concepts, browser behavior, CSS knowledge, and reusable component design.

// I’ll share more frontend interview experiences if this is helpful

// 1. Two Pointers: opposite/same direction, fast & slow, pairs/triplets
// 2. Sliding Window: fixed/variable window, frequency map, At Most K
// 3. Binary Search: classic, boundaries, rotated array, search on answer
// 4. Frequency Counting: HashMap/Set, grouping, lookup
// 5. Matrix Traversal: spiral, boundaries, rotation, in-place updates
// 6. Monotonic Stack: next/previous greater/smaller, histogram, contribution
// 7. Prefix Sum: range sum, subarray sum, prefix XOR, difference array
// 8. Overlapping Intervals: merge, insert, overlap, scheduling
// 9. Greedy: sorting + choice, reachability, scheduling, allocation
// 10. Top K / Heap: kth element, Top K, closest elements
// 11. Backtracking: subsets, permutations, combinations, constraints
// 12. Binary Tree Traversal: preorder, inorder, postorder, level order
// 13. DFS: graph/grid traversal, components, cycles
// 14. BFS: levels, multi-source, shortest path, state search
// 15. Dynamic Programming: 1D, knapsack, grid, string, state DP

// 𝗗𝗦𝗔 𝗣𝗮𝘁𝘁𝗲𝗿𝗻 𝗥𝗲𝘀𝗼𝘂𝗿𝗰𝗲𝘀
// Want to go deeper? I’ve covered these patterns individually:

// 1. Prefix Sum: https://lnkd.in/g2EXKs32
// 2. Two Pointers: https://lnkd.in/gAs6WZ6X
// 3. Sliding Window: https://lnkd.in/gVqnKNdg
// 4. Fast & Slow Pointers: https://lnkd.in/gcYz5kKj
// 5. Linked List Reversal: https://lnkd.in/gpBNzfpF
// 6. Frequency Counting: https://lnkd.in/gXzrFVg3
// 7. Monotonic Stack: https://lnkd.in/g2ckwXTW
// 8. Bit Manipulation: https://lnkd.in/gXHFx-iA
// 9. Top K Elements: https://lnkd.in/gFPPYc6w
// 10. Overlapping Intervals: https://lnkd.in/gzzfpkkq
// 11. Modified Binary Search: https://lnkd.in/gc3HzSgh
// 12. Binary Tree Traversal: https://lnkd.in/gWpgwvGc
// 13. DFS: https://lnkd.in/gqvJNYE6
// 14. BFS: https://lnkd.in/gJueWjk2
// 15. Shortest Path: https://lnkd.in/gJpZczEW
// 16. Matrix Traversal: https://lnkd.in/gTzGdT93
// 17. Backtracking: https://lnkd.in/gUc28SU6
// 18. Trie: https://lnkd.in/gk_BPhWu
// 19. Greedy: https://lnkd.in/guCMb8k4
// 20. Dynamic Programming: https://lnkd.in/gmi-Ji8K


// 𝟭𝘀𝘁 𝗥𝗼𝘂𝗻𝗱 (𝗧𝗲𝗰𝗵𝗻𝗶𝗰𝗮𝗹 𝗖𝗼𝗱𝗶𝗻𝗴 – High-Value IBM Questions)
// -Write a function to debounce an API call and integrate it inside a React search component
// -Build a custom hook (useFetch) with cancellation logic using AbortController
// -DOM + JS: Implement a dynamic table with sorting & pagination without using libraries
// -Topics discussed:
//  • React Fiber & rendering phases
//  • Virtual DOM diffing and reconciliation
//  • Optimising re-renders using memo, useCallback, and useMemo
//  • Deep dive into Event Loop, microtasks vs macrotasks

// 𝟮𝗻𝗱 𝗥𝗼𝘂𝗻𝗱 (𝗧𝗲𝗰𝗵 𝗟𝗲𝗮𝗱 𝗗𝗶𝘀𝗰𝘂𝘀𝘀𝗶𝗼𝗻 – Real IBM Scenarios)
// -Full architecture discussion of a complex UI project (component structure, state strategy, performance constraints)
// -How large-scale apps handle state: Redux vs Context vs Recoil
// -Rendering 10k+ records efficiently using windowing (React Virtualized)
// Live coding:
// -Build a dashboard widget showing “Top 5 performing items” with sorting and API polling
//  -Use useEffect cleanup to manage intervals
//  - Handle API failures + retries gracefully
// -Discussed bundling: Webpack optimisations, tree-shaking, code splitting, lazy loading

// 𝗠𝗮𝗻𝗮𝗴𝗲𝗿𝗶𝗮𝗹 𝗥𝗼𝘂𝗻𝗱
// -Cross-functional collaboration with backend, designers, and QA
// -Handling performance issues and accessibility requirements in production apps
// -Discussion on ownership, communication, and delivering UI features under tight deadlines

// console.log('Start')

// async function test(){
//   console.log('Test');
//   await doSometing();
//   console.log('After await');
// };

// test();

// function doSometing(){
//     console.log('doSometing')
// }

// new Promise((resolve)=>{
//   console.log('Promise')
//   resolve()
// }).then((data)=>{
//   console.log('Data coming from the api')
// })


// console.log('End');

// console.log("start");

// async function foo1() {
//   console.log("A");
//   await foo2();
//   console.log("B");
// }

// async function foo2() {
//   console.log("C");
// }

// setTimeout(() => {
//   console.log("D");
// }, 0);

// foo1();

// new Promise((resolve) => {
//   console.log("E");
//   resolve();
// }).then(() => {
//   console.log("F");
// });

// console.log("end");

// // Start, A, C, E, End, B, F D

// 5 rounds. 80LPA. The Google Interview Breakdown
// Role: SDE-3 (L4), around 4 years of experience

// 𝗥𝗼𝘂𝗻𝗱 𝟭: 𝗣𝗵𝗼𝗻𝗲 𝗦𝗰𝗿𝗲𝗲𝗻 (𝗗𝗦𝗔)
//  - Problem: A stream of float values. At any point, return the mean of the last n values.
//  - Follow-up: Now drop the k highest of those n values before taking the mean.
//  - Focus: Running sum for the base case. Something smarter than a plain heap for the follow-up.

// 𝗥𝗼𝘂𝗻𝗱 𝟮: 𝗢𝗻𝘀𝗶𝘁𝗲 𝟭 (𝗚𝗿𝗮𝗽𝗵𝘀)
//  - Problem: A graph of movies, each with a rating. Two movies are similar if they are connected. Given a movie, return the top N similar movies by rating.
//  - Follow-up: Movies keep getting added while the system runs. Same query. What changes in your code?
//  - Concepts: BFS plus a min heap of size N. DSU for the dynamic follow-up.

// 𝗥𝗼𝘂𝗻𝗱 𝟯: 𝗢𝗻𝘀𝗶𝘁𝗲 𝟮 (𝗦𝘁𝗿𝗶𝗻𝗴𝘀)
//  - Problem: Minimum Window Substring. LeetCode 76, copy pasted with the same test cases.
//  - Concepts: Sliding window with character frequency counts.

// 𝗥𝗼𝘂𝗻𝗱 𝟰: 𝗢𝗻𝘀𝗶𝘁𝗲 𝟯 (𝗧𝗿𝗲𝗲𝘀 + 𝗥𝗲𝗰𝘂𝗿𝘀𝗶𝗼𝗻)
//  - Problem: Two n-ary trees, every node has a key and a value. Merge them into one tree.
//  - Same key in both trees: B's value wins.
//  - Matching nodes merge their children the same way. A's children first, then B's leftovers.
//  - Concepts: Recursion with a hash map of B's children at every level.

// 𝗥𝗼𝘂𝗻𝗱 𝟱: 𝗚𝗼𝗼𝗴𝗹𝘆𝗻𝗲𝘀𝘀 (𝗕𝗲𝗵𝗮𝘃𝗶𝗼𝘂𝗿𝗮𝗹)
//  - Resume projects grilled in depth, not skimmed.
//  - Standard behavioural questions. STAR answers were enough.

// 𝗞𝗲𝗲𝗽𝗶𝗻𝗴 𝘁𝗵𝗶𝘀 𝗶𝗻 𝗺𝗶𝗻𝗱, 𝗜 𝘄𝗲𝗻𝘁 𝗱𝗲𝗲𝗽 𝗮𝗻𝗱 𝗱𝗼𝗰𝘂𝗺𝗲𝗻𝘁𝗲𝗱 𝗲𝘃𝗲𝗿𝘆𝘁𝗵𝗶𝗻𝗴 𝗶𝗻𝘁𝗼 𝗮 𝗝𝗮𝘃𝗮 𝗕𝗮𝗰𝗸𝗲𝗻𝗱 𝗗𝗲𝘃𝗲𝗹𝗼𝗽𝗲𝗿 𝗚𝘂𝗶𝗱𝗲.