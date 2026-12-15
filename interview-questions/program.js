// 1. Reverse a String 
// 2. Check if a String is a Palindrome 
// 3. Remove Duplicates from a String 
// 4. Find the First Non-Repeating Character 
// 5. Count the Occurrences of Each Character 
// 6. Reverse Words in a Sentence 
// 7. Check if Two Strings are Anagrams 
// 8. Find the Longest Substring Without Repeating Characters 
// 9. Convert a String to an Integer (atoi Implementation) 
// 10. Compress a String (Run-Length Encoding) 
// 11. Find the Most Frequent Character 
// 12. Find All Substrings of a Given String 
// 13. Check if a String is a Rotation of Another String 
// 14. Remove All White Spaces from a String 
// 15. Check if a String is a Valid Shuffle of Two Strings 
// 16. Convert a String to Title Case 
// 17. Find the Longest Common Prefix 
// 18. Convert a String to a Character Array 
// 19. Replace Spaces with %20 (URL Encoding) 
// 20. Convert a Sentence into an Acronym 
// 21. Check if a String Contains Only Digits 
// 22. Find the Number of Words in a String 
// 23. Remove a Given Character from a String 
// 24. Find the Shortest Word in a String 
// 25. Find the Longest Palindromic Substring

// 1. Two Pointers: 167, 26, 15, 42
// 2. Binary Search: 704, 33, 240, 410
// 3. Heap / Top K: 215, 347, 23, 295
// 4. Tree DFS: 104, 112, 124, 297
// 5. Tree BFS / Level Order: 102, 103, 199, 127
// 6. Backtracking: 78, 46, 39, 51
// 7. 1D DP: 70, 198, 139, 300
// 8. Knapsack DP: 416, 322, 494, 474
// 9. Grid DP: 62, 64, 221, 174
// 10. Monotonic Stack: 496, 739, 84, 85
// 11. Hashing: 1, 49, 128, 340
// 12. Linked List: 206, 92, 25, 138
// 13. Fast/Slow Pointers: 876, 141, 142, 287
// 14. Intervals: 252, 56, 253, 57
// 15. Graph BFS / DFS: 200, 695, 127, 815
// 16. Topological Sort: 207, 210, 269, 1136
// 17. Union Find: 547, 684, 721, 1319
// 18. Trie: 208, 211, 212, 1032
// 19. Greedy: 55, 45, 134, 621
// 20. String DP: 5, 1143, 72, 10
// 21. Prefix Sum: 1480, 560, 525, 974
// array of strings first repeating character group by first character

// What is hoisting?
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


function isDigitsOnly(str){
  
    for(let char of str){
       if(char < '0' && char > '9'){
          return false
       }
    }
   
   return true;
}
console.log(isDigitsOnly("007")); 


function replaceSpaces(str) {
  return str.replaceAll(' ', '%20');
}

console.log(replaceSpaces("Hello World"));
// Hello%20World



function createAcronym(sentence) {
  return sentence
    .split(' ')
    .map(word => word[0].toUpperCase())
    .join('');
}

console.log(createAcronym("As Soon As Possible"));
// ASAP


function factorial(n){
    if(n < 0){
      return "Factorial is not defined for negative numbers";
    }
    
    if(n === 0 || n === 1){
        return 1
    }
    
    return n * factorial(n-1);
}


console.log(factorial(3)); // 120


function isValidShuffle(str1,str2,result){
    let i = 0;
    let j = 0;
    let k = 0;
    
    while(k < result.length){
       if(i < str1.length && result[k] === str1[i]){
          i++;
       }else if(j< str2.length && result[k] === str2[j] ){
          j++;
       }
        else{
            return false;
       }    
        k++;
    }
    
    return i === str1.length && j === str2.length;
}

console.log(isValidShuffle("abc", "def", "adbcef")); // ✅ true


// macquire group programing task
function secondLargest(arr){
    let firstHigh = -Infinity;
    let secondHigh = -Infinity;
    
    for(let data of arr){
        if(data > firstHigh ){
            secondHigh = firstHigh;
            firstHigh = data;
            
        }else if(data > secondHigh && data !== firstHigh){
            secondHigh = data;
        }
    }
    console.log(secondHigh)
}

secondLargest([1,2,4,5,6,7,8,9]);

// robery house problem 

function roberyHouse(arr){
    let n = arr.length;
    if (n===0) return 0;
    if (n === 1) return arr[0];

    let rob = arr[n-1] + roberyHouse(arr.slice(0,n-2));

    let skip = roberyHouse(arr.slice(0,n-1));

    return Math.max(rob,skip)
}

roberyHouse([2, 7, 9, 3, 1]);


// binary search problem 
function binarySeacrh(arr,target){
   let left = 0;
   let right = arr.length - 1;
 
  while(left <= right){
      let mid = Math.floor((left + right) /2);
      if(arr[mid] === target ){
          return mid;
      }else if(arr[mid] < target){
          left = mid + 1;
      }else {
           right = mid - 1;
      }
      
  }
  return -1
   
}

console.log(binarySeacrh([2,3,4,5,6,7,8,9],9));


function bubbleSort(arr){
    let n = arr.length;
    let isSwapped;
    
    for(let i=0;i<n-1; i++){
          isSwapped  = false;
          
         for(let j=0; j< n-i-1 ;j++){
             if(arr[j] > arr[j+1]){
                 [arr[j],arr[j+1]] = [ arr[j+1],arr[j] ]
                 isSwapped = true
             }
         }
         
    }
    
    return arr;
}

console.log(bubbleSort([64, 34, 25, 12, 22, 11, 90]));




Function.prototype.myCall = function(context,...args){
    context = context || globalThis;
    let fn = Symbol();
    context[fn] = this;
    let result = context[fn](...args);
    return result;
}

Function.prototype.myApply = function (context,...args){
    context = context || globalThis;
    let fn = Symbol();
    context[fn] = this;
    let result = context[fn](...args)
    return result;
}

Function.prototype.myBind = function(context, ...args) { 
    const fn = this; 
    return function(...newArgs)
      { 
        return fn.myApply(context, [...args, ...newArgs]); 
    }; 
};

function sayHello(age) {
  console.log(`Hello ${this.name}, age ${age}`);
}

const person = { name: "Siva" };
sayHello.myApply(person, [28,29]); // Hello Siva, age 28

// remove element in array 

function removeElement(arr,target){
    let x = 0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] !== target){
            arr[x] = arr[i];
            x = x+1;
        }
    }
     
  arr.length = x;
  return arr;
}

console.log(removeElement([1,2,2,3,4,5,6],2));


// max consective ones in array 
function macConsigutiveOnes(arr){
    let currentCount = 0;
    let maxCount = 0
    
    for(let count of arr){
        if(count === 1){
            currentCount++;
        }else{
            maxCount = Math.max(currentCount,maxCount);
            currentCount = 0;
        }
    }   
   
   return maxCount
}

console.log(macConsigutiveOnes([1,1,0,1,1,1,0,0,1,1,0,1,1]));

// output 3

function findMissingNumberInArray(arr){
    let n = arr.length;
    let val = (n * (n+1)/2);
    let total = arr.reduce((a,b)=> a+b,0);
    return val - total;
}


console.log(findMissingNumberInArray([3,0,1,4]));

function findMissingNumber(arr){
    let set = new Set(arr);
    
    for(let i=0; i <= arr.length; i++){
        if(!set.has(i)){
            return i
        }
    }
    
}
console.log(findMissingNumber([3, 0, 1, 4])); // 2

// ouput 2


function mergeTwoSortedArrays(nums1, m, nums2, n) {
  // Copy only the first m elements
  let nums1Copy = nums1.slice(0, m);
  let p1 = 0;
  let p2 = 0;

  for (let i = 0; i < m + n; i++) {
    if (p2 >= n || (p1 < m && nums1Copy[p1] < nums2[p2])) {
      nums1[i] = nums1Copy[p1];
      p1++;
    } else {
      nums1[i] = nums2[p2];
      p2++;
    }
  }

  console.log(nums1);
}

mergeTwoSortedArrays([1, 2, 3, 0, 0, 0], 3, [2, 4, 5], 3);


// run sequential tasks 
// implement a function run sequentailly  tasks  that excutes an array of functions in sequence returning final result
async function runSequentially(tasks){
    let result = null;
    for(let task of tasks){
        result = await task(result);
    }  
    return result;
}

const tasks = [
    async () => 1,
    async (n) => n + 2,
    async (n) => n * 3
    ]

runSequentially(tasks).then((res)=>{
    console.log(res,'res')
})


// deep clone object recursive

function deepClone(obj){
    if(obj === null || typeof obj !== 'object'){
        return obj;
    }

    let clone = Array.isArray(obj) ? [] :  {};
    
    for(let key in obj){
       if(obj.hasOwnProperty(key)){
            clone[key] = deepClone(obj[key]);
       }
    }
  
   return clone;
}

const obj ={a:1, b:{ c:2 } }

let clone = deepClone(obj);
console.log(clone)


// async retries method call
function fetchWithRetry(fn,retries,delay){
    return new Promise((resolve,reject)=>{
        fn().then(resolve)
        .catch((err)=>{
            if(retries === 0) {
                return err;
            }
            else {
            setTimeout(()=>{
                fetchWithRetry(fn,retries-1,delay)
            },delay)
            
            }
        })
        
    })
}

function getDataFromServer(){
   return fetch('https://dummyjson.com/test')
    .then((res) => res.json());
}


fetchWithRetry(getDataFromServer,3,1000).then((res)=>{
    console.log(res)
})

// crate a custom currying function in javascript 

function sum(...args) {
    const res = args.reduce((a, b) => a + b, 0);
    const myFunc = (num) => {
        return sum(num, ...args);   // recursive call
    }
    myFunc.value = res;  // store result
    return myFunc;
}

console.log(sum(4, 6, 8, 10).value);  // 28
console.log(sum(4)(6)(8)(10).value);  // 28

function sum(...args){
   let total = args.reduce((acc,cur) => acc+ cur,0);
   
   return function next(...nextArgs){
       if(nextArgs.length === 0){
         return total;
       } 
       total += nextArgs.reduce((acc,cur)=> acc+ cur,0);
       return next
   }
    
}

console.log(sum(4)(6)(8)(10)())
// custom currying implementaion 


function maxAreaBrute(height) {
  let max = 0;
  for (let i = 0; i < height.length; i++) {
    for (let j = i + 1; j < height.length; j++) {
      const area = Math.min(height[i], height[j]) * (j - i);
      if (area > max) max = area;
    }
  }
  return max;
}

console.log(maxAreaBrute([1,8,6,2,5,4,8,3,7]))

// water tapping problem 
function maxArea(height){
    let left = 0;
    let right = height.length - 1;
    let maxArea = 0;
    while(left < right){
      const area = Math.min(height[left],height[right]) * (right- left);
      maxArea = Math.max(maxArea,area);
      if(height[left] < height[right]){
          left++
      }else{
          right--;
      }
    }
    return maxArea
}

let arr = [1,8,6,2,5,4,8,3,7];
console.log(maxArea(arr))


// Implment a * polygons 

//   *
//   * *
//  * * *
//   * * 
//    * 

// LRU cache 
class LRUCache {
    constructor(capacity){
        this.capacity = capacity;
        this.cache = new Map();
    }
    
    get(key){
        if(!this.cache.has(key)){
            return -1;
        }
        
        let value = this.cache.get(key);
        this.cache.delete(key);
        this.cache.set(key,value);
        return value;
    }
    
    put(key,value){
        if(this.cache.has(key)){
            this.cache.delete(key);
        }else if(this.cache.size === this.capacity){
            let lrukey = this.cache.keys().next().value;
            this.cache.delete(lrukey);
        }
         this.cache.set(key,value);
        
    }

}


const cache = new LRUCache(2);

console.log(cache.get(2));  // 2
cache.put(3, 3);
console.log(cache.get(2));  // -1


// memozation function cache data  and HOC func
function cacheFunc(fn){
    let cache = {};
    return function(...args){
        let cacheKey = args.join('')
        if(cacheKey in  cache){
            console.log("From cache data")
            return cache[cacheKey];
        }else{
            console.log('From calculation')
           let result = fn(...args);
           cache[cacheKey] = result;
           return result;
        }
        
    }
}

function add(...args){
    return args.reduce((a,b)=>a+b,0);
}

let cacheAdd = cacheFunc(add);

console.log(cacheAdd(10,20,30,40));
console.log(cacheAdd(10,20,30,40));

let obj1 = { name:'siva', age: 30 };
let obj2 = { name:'siva', age: 30 };
console.log(obj1 === obj2); // false;
console.log(obj1 == obj2); // false;

console.log('ab' + 'cd'); // abcd
console.log('ab' - 'cd'); // NAN

console.log(true || 'hello'); // true
console.log(true && 'hello'); // hello

// Here are 40 most asked DSA questions to clear your next interview

// ➤ 𝗔𝗿𝗿𝗮𝘆𝘀 𝗮𝗻𝗱 𝗦𝘁𝗿𝗶𝗻𝗴𝘀:
//  1. Find the maximum sum subarray.
//  2. Find all substrings that are palindromes.
//  3. Implement the "two sum" problem.
//  4. Implement Kadane's algorithm for maximum subarray sum.
//  5. Find the missing number in an array of integers.
//  6. Merge two sorted arrays into one sorted array.
//  7. Check if a string is a palindrome.
//  8. Find the first non-repeating character in a string.
//  9. Write a program to remove duplicates from a sorted array.

// ➤ 𝗟𝗶𝗻𝗸𝗲𝗱 𝗟𝗶𝘀𝘁𝘀:
//  10. Reverse a linked list.
//  11. Detect a cycle in a linked list.
//  12. Find the middle of a linked list.
//  13. Merge two sorted linked lists.
//  14. Implement a stack using linked list.
//  15. Find the intersection point of two linked lists.

// ➤ 𝗦𝘁𝗮𝗰𝗸𝘀 𝗮𝗻𝗱 𝗤𝘂𝗲𝘂𝗲𝘀:
//  16. Implement a stack using an array.
//  17. Implement a stack that supports push, pop, top, and retrieving the minimum element.
//  18. Implement a circular queue.
//  19. Design a max stack that supports push, pop, top, retrieve maximum element.
//  20. Design a queue using stacks.

// ➤ 𝗧𝗿𝗲𝗲𝘀 𝗮𝗻𝗱 𝗕𝗶𝗻𝗮𝗿𝘆 𝗦𝗲𝗮𝗿𝗰𝗵 𝗧𝗿𝗲𝗲𝘀:
//  21. Find the height of a binary tree.
//  22. Find the lowest common ancestor of two nodes in a binary tree.
//  23. Validate if a binary tree is a valid binary search tree.
//  24. Serialize and deserialize a binary tree.
//  25. Implement an inorder traversal of a binary tree.
//  26. Find the diameter of a binary tree.
//  27. Convert a binary tree to its mirror tree.

// ➤ 𝗚𝗿𝗮𝗽𝗵𝘀:
//  28. Implement depth-first search (DFS).
//  29. Implement breadth-first search (BFS).
//  30. Find the shortest path between two nodes in an unweighted graph.
//  31. Detect a cycle in an undirected graph using DFS.
//  32. Check if a graph is bipartite.
//  33. Find the number of connected components in an undirected graph.
//  34. Find bridges in a graph.

// ➤ 𝗦𝗼𝗿𝘁𝗶𝗻𝗴 𝗮𝗻𝗱 𝗦𝗲𝗮𝗿𝗰𝗵𝗶𝗻𝗴:
//  35. Implement (bubble, insertion, selection, merge) sort.
//  36. Implement quicksort.
//  37. Implement binary search.
//  38. Implement interpolation search.
//  39. Find the kth smallest element in an array.
//  40. Given an array of integers, count the number of inversions it has. An inversion occurs when two elements in the array are out of order.