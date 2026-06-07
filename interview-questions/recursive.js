const data = {
  name: "Siva",
  details: {
    age: 30,
    address: {
      city: "Hyderabad",
      area: {
        landmark: "Main Road",
        pincode: 500001
      }
    }
  }
};

// array flat infinity without this method
function recursiveIteration(arr){
    for (let data of arr){
         if(Array.isArray(data)){
          recursiveIteration(data)
          }else{
              console.log(data)
          }
    }
}
recursiveIteration([1,2,3,[4,5,6,[7,8,[10,11]]],9]);


function flattenObject(obj, parentKey = '', result = {}) {
  for (let key in obj) {
    const newKey = parentKey ? `${parentKey}.${key}` : key;
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      flattenObject(obj[key], newKey, result); // recursion
    } else {
      result[newKey] = obj[key];
    }
  }
  return result;
}

const flat = flattenObject(data);
console.log(flat);


//  Why does JavaScript use a single-threaded model?
// 2. Why does the event loop exist?
// 3. Why do microtasks execute before macrotasks?
// 4. Why can Promise chains block rendering?
// 5. Why does setTimeout not guarantee exact timing?
// 6. Why can long-running tasks freeze the UI?
// 7. Why does call stack overflow happen?
// 8. Why are closures powerful in JavaScript?
// 9. Why can stale closures create bugs?
// 10. Why does lexical scope matter?
// 11. Why does hoisting happen?
// 12. Why are variables hoisted differently with var, let, and const?
// 13. Why does temporal dead zone exist?
// 14. Why does this behave differently in arrow functions?
// 15. Why does bind change function context?
// 16. Why do functions behave like objects in JavaScript?
// 17. Why does prototype inheritance exist?
// 18. Why is **proto** different from prototype?
// 19. Why do arrays perform differently from objects?
// 20. Why are sparse arrays problematic?
// 21. Why does deep cloning become difficult in JavaScript?
// 22. Why can JSON.parse(JSON.stringify()) fail for cloning?
// 23. Why does reference equality matter?
// 24. Why does mutation create hidden bugs?
// 25. Why are immutable patterns important in frontend applications?
// 26. Why can memory leaks happen in JavaScript?
// 27. Why do detached DOM nodes leak memory?
// 28. Why can timers and intervals cause leaks?
// 29. Why does garbage collection not clean everything instantly?
// 30. Why does debounce improve performance?
// 31. Why is throttle useful for heavy events?
// 32. Why does async/await still use Promises internally?
// 33. Why can async functions create race conditions?
// 34. Why does Promise.all fail fast?
// 35. Why does Promise.allSettled behave differently?
// 36. Why are generators useful?
// 37. Why does optional chaining improve reliability?
// 38. Why can destructuring create undefined errors?
// 39. Why do floating-point precision issues happen?
// 40. Why is NaN not equal to itself?
// 41. Why does == behave differently from ===?
// 42. Why are type coercion bugs common in JavaScript?
// 43. Why does Object.freeze not create deep immutability?
// 44. Why can recursion become dangerous?
// 45. Why do synchronous loops block rendering?