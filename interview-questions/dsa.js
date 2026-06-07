
// longest palindromic substring

function longestPalindrome(s){
    if(s.length < 2){
       return s;
    }
    
    let maxLength = 1;
    let start = 0;
    
    function expand(left,right){
        while(left >= 0 && 
        right < s.length && 
        s[left] === s[right]){
            left--;
            right++
        }
        
        let length = right - left - 1;
        if(length > maxLength){
            maxLength = length;
            start = left + 1;
        }
    }
    
    
    for(let i=0; i < s.length; i++){
        expand(i,i);
        expand(i,i+1);
    }
    
    return s.substring(start,start + maxLength)
}

console.log(longestPalindrome("babad"));


// service now interview 
function removeAt(arr,index){
    for(let i=index; i< arr.length-1; i++){
        arr[i] = arr[i+1];
    }
    arr.length--;
}


const array1 = [1, 2, 2, 4, 5];
removeAt(array1, 2)
console.log(array1)

// promise race vs promise any
//promise any :  i have three promises in this three promises first is rejected ignores and then next promise is success then it will return
//promise race : i have three promises if first promise is failed then it will return (success or fail return)


// setTimeout(() => console.log(1));

// (async () => {
//     console.log(2);
//     await Promise.resolve();
//     console.log(3);
// })()

// Promise.resolve().then(() => 

// Promise.resolve().then(() => console.log(4)))

// // // 2 
// // // 3
// // // 4
// // // 1


let obj = {
    a:10,
    b:20
}

//console.log({ ...obj, a:30 } == {a:30, ...obj });
//console.log({ ...obj, a:30 } === {a:30, ...obj });


// function area({ length = 10, width = 20 }) {
//         console.log(length * width);
// }

// area({});
//abc();
// bhd();

// var bhd = function () {
// console.log(3)
// }


// function myFun(x, y, ...manyMoreArgs) 
//     {console.log(manyMoreArgs);
// }

// myFun(1, 2, 3, 4, 5);
// myFun(1, 2);
 
 
 function* myGenFunc() {
     yield 1;
     yield 2;
     yield 3;
 }
 
 var myGenObj = new myGenFunc();
 
 console.log(myGenObj.next().value);


 // maximum-depth-of-binary-tree


 var maxDepth = function(root) {
    if(!root){
       return 0;
    }

    let maxDepth = 0;
    let transversal = (cur,depth)=>{
        maxDepth = Math.max(maxDepth,depth);
        cur.left && transversal(cur.left,depth+1);
        cur.right && transversal(cur.right,depth+1);
    }
    transversal(root,1);
    return maxDepth
};


// 1. Longest substring with condition → Sliding Window: 3, 76, 424, 567, 904
// 2. Fixed-size subarray/window → Sliding Window: 209, 643, 1456, 1343, 1423
// 3. Sorted array + pair target → Two Pointers: 11, 15, 16, 167, 633
// 4. Remove duplicates / in-place array movement → Two Pointers: 26, 27, 80, 283, 844
// 5. Cycle in linked list → Fast/Slow Pointers: 141, 142, 202, 287
// 6. Middle / nth node from end → Fast/Slow Pointers: 19, 876, 234, 143
// 7. Search in sorted data → Binary Search: 704, 35, 34, 33, 153
// 8. “Minimum possible maximum” → Binary Search on Answer: 410, 875, 1011, 1482
// 9. “Can we do this in X?” → Binary Search on Answer: 774, 1283, 1552, 1891
// 10. Count frequency / duplicates → Hashing: 1, 217, 242, 49, 347
// 11. Longest consecutive / grouping values → HashSet: 128, 36, 380, 381
// 12. Subarray sum equals K → Prefix Sum + HashMap: 560, 930, 974, 523
// 13. Range sum query → Prefix Sum: 303, 304, 724, 238
// 14. Multiple range updates → Difference Array: 370, 1094, 1109, 1893, 2381
// 15. Next greater / next smaller → Monotonic Stack: 496, 503, 739, 901
// 16. Largest rectangle / boundary expansion → Monotonic Stack: 84, 85, 907, 2104
// 17. Sliding window maximum/minimum → Monotonic Deque: 239, 862, 1438, 1696
// 18. Top K / kth largest → Heap: 215, 347, 692, 703, 973
// 19. Merge K sorted things → Min Heap: 23, 373, 378, 632
// 20. Overlapping ranges → Intervals: 56, 57, 252, 253, 435, 452
// 21. Minimum rooms / platforms → Sorting + Heap: 253, 1094, 2402, 1942
// 22. Jump / choose best local move → Greedy: 45, 55, 134, 763, 621
// 23. Tree height / diameter / path sum → Tree DFS: 104, 112, 113, 543, 124
// 24. Level order / nearest node level → Tree BFS: 102, 103, 199, 515, 637
// 25. Validate / search / kth in BST → Inorder / BST: 98, 230, 235, 450, 700
// 26. Islands / connected areas → Graph DFS/BFS: 200, 695, 733, 994, 1254
// 27. Dependency order → Topological Sort: 207, 210, 802, 1462, 2115
// 28. Merging groups / components → Union Find: 547, 684, 1319, 1579, 990
// 29. Generate all valid options → Backtracking: 46, 47, 77, 78, 90, 39
// 30. Max/min ways over choices → DP: 70, 198, 213, 322, 300, 1143

// • What is hoisting?
// • What are closures?
// • Explain React Fiber.
// • What is code splitting?
// • Explain lazy loading.
// • What is tree shaking?
// • Explain CORS in simple terms.
// • What causes UI jank?
// • What are stale closures in React?
// • Explain optimistic UI updates.
// • Difference between CSR and SSR?
// • Explain prototypal inheritance.
// • Difference between shallow copy and deep copy?
// • What causes memory leaks in React apps?
// • Explain repaint vs reflow vs compositing.
// • How does React batching improve rendering?
// • Explain debounce and throttle with examples.
// • How does browser rendering work internally?
// • How do you optimize bundle size in React?
// • How do you avoid unnecessary re-renders?
// • Explain controlled vs uncontrolled components.
// • Difference between localStorage and sessionStorage?
// • Explain authentication vs authorization.
// • How do refresh tokens work internally?
// • How do you securely store tokens in frontend apps?
// • Explain race conditions in frontend applications.
// • How do you cancel ongoing API requests in React?
// • Explain hydration mismatch and why it happens.
// • How does React reconciliation work internally?
// • Explain browser caching strategies with examples.
// • How do you debug frontend performance bottlenecks?
// • How would you optimize a slow-loading React app?
// • Explain the JavaScript event loop step by step.
// • Difference between synchronous and asynchronous JavaScript?
// • How do you handle API retries and failures gracefully?
// • Explain JWT authentication end-to-end with refresh flow.
// • How do service workers improve frontend applications?
// • How would you design state management for large applications?
// • Explain accessibility best practices in frontend development.
// • Difference between SSR, CSR, SSG, ISR, and hydration?
// • How do you implement infinite scrolling efficiently?
// • What happens internally when a user types a URL in the browser?
// • Explain frontend security vulnerabilities developers should know.
// • How do you monitor frontend applications in production?
// • How would you optimize an eCommerce product listing page?
// • Tell me about a difficult production bug you solved recently.
// • How would you architect a scalable frontend application?

//  Minimize the Difference Between Target and Chosen Elements
// • Shortest Subarray to be Removed to Make Array Sorted
// • Longest Substring Without Repeating Characters
// • Substring with Concatenation of All Words
// • Frequency of the Most Frequent Element
// • Shortest Unsorted Continuous Subarray
// • Shortest Subarray with Sum at Least K
// • Maximum Number of Visible Points
// • Search in Rotated Sorted Array II
// • Longest Palindromic Substring
// • Median of Two Sorted Arrays
// • Kth Ancestor of a Tree Node
// • Maximum Product Subarray
// • Compare Version Numbers
// • Longest Common Subpath
// • Continuous Subarray Sum
// • Reverse Words in a String
// • Largest Multiple of Three
// • All O'one Data Structure
// • Sum of Square Numbers
// • Integer to English Words
// • Next Greater Element III
// • Water and Jug Problem
// • Repeated String Match
// • Count The Repetitions
// • Contains Duplicate III
// • Integer Replacement
// • Shortest Palindrome
// • Validate IP Address
// • Nth Highest Salary
// • Interleaving String
// • One Edit Distance
// • Next Permutation
// • Linked List Cycle
// • Remove K Digits
// • Super Egg Drop
// • Decode Ways II
// • Line Reflection
// • Design Twitter
// • Closest Room
// • Reverse Pairs
// • Wiggle Sort II
// • Word Ladder
// • Rotate List
// • Nth Digit
// • 3Sum
// • Pow(x, n)
// • 132 Pattern
// • Self Crossing
// • Valid Number
// • Jump Game II
// • Decode Ways
// • Word Ladder II
// • Dungeon Game
// • Alien Dictionary
// • Largest Number
// • Word Frequency
// • Text Justification
// • Prime Palindrome
// • Design Linked List
// • Count Good Meals
// • Wildcard Matching
// • Divide Two Integers
// • Number of Digit One
// • Max Points on a Line
// • String to Integer (atoi)
// • Non-decreasing Array
// • Valid Tic-Tac-Toe State
// • Valid Parenthesis String
// • Decoded String at Index


// function longestConsecutive(nums){
//     let set = new Set(nums);
//     let longest = 0;
    
//     for(const num of set){
         
          
//         if(!set.has(num - 1)){
//              let current = num;
//              let length = 1;
             
//             while(!set.has(num-1)){
//                 length++;
//                 current++
//             }
//             longest = Math.max(longest,length)
            
//         }
//     }
//     return longest
// }


// let nums = [100,4,200,1,3,2];

// console.log(longestConsecutive(nums));
