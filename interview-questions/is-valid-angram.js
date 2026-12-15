function isAnagram(a, b) {
 if(a.length !== b.length){
     return false
 }
 
 let map = {};
 
 for(let data of a){
      map[data] = (data[a] || 0) +1;
 }
 
 for(let val of b){
     if(!map[val]){
         return false;
     }
 }

  return true;
}

console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("aab", "abc"));       // false


function oddNumbers(l,r){
    console.log(l,'lllll');
    console.log(r,'rrrr');
    let result = [];
    
    let start = (l % 2 === 0) ? l + 1 : l;
    console.log(start,'start');
    
    for(let i = start ; i <= r; i += 2){
        result.push(i);
    };
    
    return result;
}

console.log(oddNumbers(2, 5));   // [3, 5]
// console.log(oddNumbers(3, 9));   // [3, 5, 7, 9]
// console.log(oddNumbers(8, 12));  // [9, 11]
// console.log(oddNumbers(1, 1));   // [1]
// console.log(oddNumbers(2, 2));   // []