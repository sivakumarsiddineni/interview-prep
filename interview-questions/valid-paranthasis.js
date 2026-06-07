
    function isValid(s){
        
        let stack = [];
        let map = {
             '}':'{',
             ')':'(',
            ']':'['
        }
        
        for(let char of s){
            if(map[char]){
                let data = stack.pop();
                if(data !== map[char]){
                    return false;
                }
            }else{
                stack.push(char)
            }
            
        }
        
       return stack.length === 0;
    }
    
console.log(isValid("()"));        // true
console.log(isValid("()[]{}"));    // true
console.log(isValid("(]"));        // false
console.log(isValid("([)]"));      // false
console.log(isValid("{[]}"));      // true


// String prototypes in javascript


String.prototype.reverseMyString = function(){
    return this.split('').reverse().join('')
}


console.log("hello".reverseMyString());

// . Master core DSA topics like arrays, strings, hashmap, trees, graphs, sliding window, BFS/DFS etc.
// 2. Never code silently, keep communicating your thought process.
// 3. Write clean code with proper naming, modular logic, and edge case handling.
// 4. Know your resume deeply, every project or keyword can become a question.
// 5. Be strong in backend basics like APIs, DB indexing, caching, concurrency, queues.
// 6. Learn system design fundamentals, scaling, load balancer, cache, DB choice, rate limiting.
// 7. Prepare behavioral stories around ownership, conflict, failures, teamwork.
// 8. Ask clarifying questions before jumping into solutions.
// 9. Always discuss trade-offs, not just answers. Why this DB? Why async? Why cache?
// 10. If stuck, stay calm and recover logically, interviewers notice that too.