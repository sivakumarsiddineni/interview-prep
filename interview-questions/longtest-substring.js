function lengthOfLongestSubstring(s) {
    let set = new Set();
    let left = 0;
    let maxLen = 0;

    for(let i=0;i<s.length;i++){
        if(set.has(s[i])){
          set.delete(s[left]);
          left++
        }
        set.add(s[i]);
        maxLen = Math.max(left,i-left+1);
    }
    return maxLen;
}

lengthOfLongestSubstring('abcabcdef')
// output : 6 
// Valid Parentheses

function maxValueFind(nums, k) {
    let windowSum = 0;

    // First window
    for (let i = 0; i < k; i++) {
        windowSum += nums[i];
    }

    let maxSum = windowSum;

    // Slide window
    for (let i = k; i < nums.length; i++) {
        windowSum = windowSum - nums[i - k] + nums[i];

        maxSum = Math.max(maxSum, windowSum);
    }

    return maxSum;
}

let array = [3, 4, -1, 2, 5, -3, 6];

console.log(maxValueFind(array, 3));


