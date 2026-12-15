
function dailyTemperatures(arr){
    let n = arr.length;
    let length = new Array(n).fill(0);
    let stack = [];

    for(let i = 0; i < arr.length; i++){
        while(stack.length > 0 && arr[i] >  arr[stack[stack.length-1]]){
            let previousIndex  = stack.pop();
            length[previousIndex] = i - previousIndex;
        }
        stack.push(i)
    }
    return length;
}

console.log(dailyTemperatures([73,74,75,71,69,72,76,73]));

// [1, 1, 4, 2,1, 1, 0, 0]

// problem findKthLargest in array 

function findKthLargest(nums, k) {
  let heap = [];
  
  for(let data of nums){
      heap.push(data);
      heap.sort((a,b)=> a - b);
      
      if(heap.length > k){
          heap.shift();
      }
  }
   return heap[0];
}

let nums = [3, 2, 1, 5, 6, 4]
let k = 2
console.log(findKthLargest(nums,k))

function topKFrequent(nums, k) {
  let freqMap = new Map();
  
  for(let num of nums){
      freqMap.set(num, (freqMap.get(num) || 0) + 1);
  }
  
  let heap = [];
  
  for(let [num,freq] of freqMap){
      heap.push([num,freq]);
  }
  
  
  heap.sort((a,b)=> b[1] -a[1] );
  
 return heap.slice(0, k).map(x => x[0])
}

console.log(topKFrequent([1,1,1,2,2,3], 2));

// s questions
// 1) explain prototype in javascript ?
// 2) what are polyfill and explain real time use case ?
// 3) shallow copy and deep copy ? various ways to achieve deep copy ?
// 4) spread vs rest operator ? object destructing 
// 5) what are call back and Pure functions 

// angular questions 
// 1) What is the role of angular.json ?
// 2) What is JIT and AOT? Difference between them?
// 3) How can a singleton service be shared only among a few components?
// 4) Difference between @ViewChild and @ContentChild
// 5) What is Change Detection?
// 6) Difference between Promise and Observable
// 7) How to add dynamic fields in Reactive Forms
// 8) In Angular routing: When navigating from Com1 → Com2, how can we prevent the Back button from returning to Com1?
// 9) Demonstrate role-based routing (asked to wrote Pseudo code in notepad) 10) Demonstrate how Observable works (Pseudo code in notepad)  
// 11) How does Virtual Scroll improve performance?
// 12) How do you optimize Angular application performance?
// 13) What is Deferred Loading?
// 14) What are Dumb and Smart Components?
// 15) How can we use Signals for state management?
 
// js snippets  
// console.log("Start");
// setTimeout(() => {
//   console.log("Timeout");
// }, 0);
// Promise.resolve().then(() => {
//   console.log("Promise");
// });
// console.log("End");

// async function test() {
//   console.log(1);
//   await Promise.resolve().then(() => {
//     console.log('promise');
//   });
//   setTimeout(() => {
//     console.log('timeout');
//   }, 0);
//   console.log(2);
// }
// test();

// console.log("test".includes(""));
// console.log("abc".includes(""));
// console.log("".includes(""));
// console.log([] == false);
// console.log([] === false)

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