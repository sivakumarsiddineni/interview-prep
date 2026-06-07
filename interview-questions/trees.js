
function maxDepth(root) {
    if (!root) {
        return 0;
    }

    let maxDepth = 0;

    let transversal = (cur, depth) => {
        maxDepth = Math.max(maxDepth, depth);
        cur.left && transversal(cur.left, depth + 1);
        cur.right && transversal(cur.right, depth + 1);
    }

    transversal(root, 1);

    return maxDepth
};

let root = [3, 9, 20, null, null, 15, 7];
console.log(maxDepth(root))

// Another way 
var maxDepth = function(root) {
    if(!root){
       return 0;
    }

    let maxLeft = maxDepth(root.left);
    let maxRight = maxDepth(root.right);

    return 1 + Math.max(maxLeft,maxRight);
};

// isIsomorphic in javascript 

function isIsomorphic(s, t) {
    if(t.length !== s.length){
       return false; 
    }
    
    let map1 = new Map();
    let map2 = new Map();
    
    for(let i=0; i < s.length; i++){
        if(
            (map1.has(s[i]) && map1.get(s[i]) !== t[i]) || 
            (map2.has(t[i]) && map2.get(t[i]) !== s[i])
          ){
            return false;
        }
        map1.set(s[i],t[i]);
        map2.set(t[i],s[i]);
    }
    
    return true;
}

console.log(isIsomorphic("dds", "add")); // false



function numJewelsInStones(jewels,stones){
    let set = new Set(jewels);
    let count = 0;

    for(let stone of stones){
        if(set.has(stone)){
           count++;
        }
    }
    return count;
}

console.log(numJewelsInStones("aA", "aAAbbbb")); // 3



var hasPathSum = function(root,target){
    if(!root) return false 
    
    let ans = false;
    
    const tranversal = (cur,sum) => {
        if(!cur) return;
        
        let newSum = sum + cur.val;
        
        if(!cur.left && !cur.right){
            if(newSum === target){
                ans = true;
            }
        }
        
        tranversal(cur.left,newSum);
        tranversal(cur.right,newSum);
    }
    
    tranversal(root,0);
    
    return ans;
}

const root = {
    val: 5,
    left: {
        val: 4,
        left: {
            val: 11,
            left: { val: 7, left: null, right: null },
            right: { val: 2, left: null, right: null }
        },
        right: null
    },
    right: {
        val: 8,
        left: {
            val: 13,
            left: null,
            right: null
        },
        right: {
            val: 4,
            left: null,
            right: {
                val: 1,
                left: null,
                right: null
            }
        }
    }
};

console.log(hasPathSum(root, 22));



// 1. Master core DSA topics like arrays, strings, hashmap, trees, graphs, sliding window, BFS/DFS etc.
// 2. Never code silently, keep communicating your thought process.
// 3. Write clean code with proper naming, modular logic, and edge case handling.
// 4. Know your resume deeply, every project or keyword can become a question.
// 5. Be strong in backend basics like APIs, DB indexing, caching, concurrency, queues.
// 6. Learn system design fundamentals, scaling, load balancer, cache, DB choice, rate limiting.
// 7. Prepare behavioral stories around ownership, conflict, failures, teamwork.
// 8. Ask clarifying questions before jumping into solutions.
// 9. Always discuss trade-offs, not just answers. Why this DB? Why async? Why cache?
// 10. If stuck, stay calm and recover logically, interviewers notice that too.

// What Was Expected:
// JavaScript Tasks:
//  • Solve a couple of problems involving:
//  • Array manipulation
//  • Asynchronous operations
//  • One task involved implementing retry logic for API calls with increasing delay (exponential backoff pattern)

// React Task:
//  • Build a weather widget that:
//  • Fetches data from a public API
//  • Displays relevant information
//  • Handles error scenarios (network issues, invalid responses)

// 𝗛𝗥 𝗦𝗰𝗿𝗲𝗲𝗻𝗶𝗻𝗴 𝗖𝗮𝗹𝗹
// This was an initial discussion to align expectations.

// Topics Covered:
//  • Background and experience
//  • Tech stack (JavaScript, React, TypeScript)
//  • Current projects
//  • Role expectations (UI quality, state management, performance)
//  • Compensation and notice period

// The HR also outlined the upcoming rounds:

// 𝗝𝗮𝘃𝗮𝗦𝗰𝗿𝗶𝗽𝘁 𝗥𝗼𝘂𝗻𝗱
// JavaScript + React Technical Round
// Hiring Manager Round
// Round 1: JavaScript + Practical Coding
// Duration: ~1 hour

// Topics Covered:
//  • Event loop and async behavior
//  • Closures and hoisting
//  • Differences between handling multiple asynchronous operations
//  • Advanced Discussion:
//  • Memory leaks in single-page applications and how to avoid them
//  • How async/await works internally

// Coding Task:
//  • Build a simple task management interface with:
//  • Add, delete, and mark-as-complete functionality
//  • Data persistence using browser storage

// What Was Evaluated:
//  • JavaScript fundamentals
//  • Understanding of async behavior
//  • Ability to build small functional applications


// Here are the fundamentals I would start with:

// ➤ LLM Basics
// ↬ Tokens
// ↬ Context Window
// ↬ Prompt Design
// ↬ System Prompts
// ↬ Temperature
// ↬ Top-p Sampling
// ↬ Structured Outputs
// ↬ JSON Mode
// ↬ Function Calling
// ↬ Tool Calling
// ↬ Agents
// ↬ Memory
// ↬ Guardrails
// ↬ Hallucinations
// ↬ Model Latency
// ↬ Model Routing
// ↬ Small vs Large Models
// ↬ Fine-tuning vs Prompting
// ↬ Open-source vs Closed Models

// Also, I’ve already created a system design fundamentals guide for senior and staff engineers who are preparing for interviews or want to go after better opportunities. 

// Check it out here: puneetpatwari.in

// ➤ RAG & Retrieval
// ↬ Embeddings
// ↬ Vector Search
// ↬ Vector Databases
// ↬ Chunking
// ↬ Chunk Overlap
// ↬ Metadata Filtering
// ↬ Hybrid Search
// ↬ Keyword Search
// ↬ Semantic Search
// ↬ Reranking
// ↬ Retrieval Recall
// ↬ Retrieval Precision
// ↬ Query Rewriting
// ↬ Document Freshness
// ↬ Permission-aware Retrieval
// ↬ Citation Grounding
// ↬ Evidence Selection
// ↬ Context Packing
// ↬ Missing Information Detection

// ➤ AI System Architecture
// ↬ API Gateway
// ↬ Request Routing
// ↬ Model Gateway
// ↬ Prompt Service
// ↬ Inference Service
// ↬ Retrieval Service
// ↬ Ranking Service
// ↬ Feature Store
// ↬ Offline Pipelines
// ↬ Online Serving
// ↬ Async Processing
// ↬ Queueing
// ↬ Streaming Responses
// ↬ Rate Limiting
// ↬ Fan-out/Fan-in
// ↬ Batch Inference
// ↬ Real-time Inference
// ↬ Human-in-the-loop Systems
// ↬ Fallback Workflows

// ➤ Cost & Performance
// ↬ Token Budgeting
// ↬ Prompt Compression
// ↬ Prompt Caching
// ↬ Semantic Caching
// ↬ Response Caching
// ↬ Batch Requests
// ↬ Model Quantization
// ↬ Distillation
// ↬ Latency Budgets
// ↬ Cold Starts
// ↬ GPU Utilization
// ↬ Throughput
// ↬ Cost per Query
// ↬ Cost per User
// ↬ Model Selection
// ↬ Inference Scaling
// ↬ Backpressure
// ↬ Load Shedding

// ➤ Evaluation & Quality
// ↬ Offline Evals
// ↬ Online Evals
// ↬ Golden Dataset
// ↬ Human Review
// ↬ LLM-as-Judge
// ↬ A/B Testing
// ↬ Regression Testing
// ↬ Answer Relevance
// ↬ Factual Accuracy
// ↬ Faithfulness
// ↬ Groundedness
// ↬ Toxicity Checks
// ↬ Safety Checks
// ↬ Drift Detection
// ↬ Feedback Loops
// ↬ Confidence Scoring
// ↬ Escalation Criteria
// ↬ Quality Monitoring

// ➤ Reliability & Security
// ↬ Timeouts
// ↬ Retries
// ↬ Circuit Breakers
// ↬ Failover
// ↬ Model Fallbacks
// ↬ Graceful Degradation
// ↬ Observability
// ↬ Tracing
// ↬ Prompt Logs
// ↬ Token Metrics
// ↬ Error Budgets
// ↬ PII Redaction
// ↬ Data Privacy
// ↬ Access Control
// ↬ Prompt Injection
// ↬ Jailbreak Defense
// ↬ Audit Logs
// ↬ Compliance