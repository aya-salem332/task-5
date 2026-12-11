// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
function reverseString(str){
    let result ="";
    for (let i=str.length-1; i>=0; i--){
        result= result + str[i];
    }
    return result;
}
console.log(reverseString("javascript"));
console.log(reverseString("ahmad"));
console.log(reverseString("lara"));






// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
function palindromeCheck(str){
    let start =0;
    let end=str.length-1;
    while (start<end){
        if(str[start] !== str[end]){
            return false;
        }
        start++;
        end--;
    }
    return true;
}
console.log(palindromeCheck("madam"));
console.log(palindromeCheck("aya"));
console.log(palindromeCheck("tala"));






// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
function findMax(arr){
    let max =arr[0];
    for(let i=1; i< arr.length;i++){
        if(arr[i]>max){
            max=arr[i];
        }
    }
    return max;
}
console.log(findMax([1,0,4,7,88,9,70]));
console.log(findMax([6,5,4,-1,8,30,66]));
console.log(findMax([-3,-5,-9]));





// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
function factorialCalculation (n){
    if(n<0){
        return "factoreal is not defined for negative numpers";
    } 
    let result =1;
    for(let i=2; i<=n; i++){
        result=result*i;
    }
    return result;
}
console.log(factorialCalculation(6));
console.log(factorialCalculation(0));
console.log(factorialCalculation(-4));
console.log(factorialCalculation(100));







// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)
function primeNumber(number){
    if(number<=1){
        return false;
    }
    for(let i=2; i*i <=number;i++){
        if(number% i=== 0){
            return false;
        }
    }
    return true;
}
console.log(primeNumber(7));
console.log(primeNumber(10));
console.log(primeNumber(1));
console.log(primeNumber(13));
console.log(primeNumber(29));







// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
function contains (arr,value){
    for(let i=0; i<arr.length;i++){
        if(arr[i]===value){
            return true;
        }
    }
    return false
}
function removeDuplicates(arr){
    let result=[];
    for(let i=0;i<arr.length;i++){
        if(!contains(result,arr[i])){
            result[result.length]=arr[i];
        }
    }
    return result;
}
console.log(removeDuplicates([1,3.3,7,7,5,9,11,11]));
console.log(removeDuplicates(["a","a","s","z","aa","z","x","y"]));









// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function findMissingNumber(arr){
    for(let i=1; i<=100; i++){
        let found=false;
        for(let x=0; x<arr.length;x++){
            if(arr[x]===i){
                found=true
                break;
            }
        }
        if(!found){
            return i;
        }
    }
}
let h=[]
for(let i=1 ; i<=100;i++){
    if(i!==55)
    h[h.length]=i;
}
console.log(findMissingNumber(h));

let s=[]
for(let i=1 ; i<=99;i++){
    s[s.length]=i;
}
console.log(findMissingNumber(s));
let b=[]
for(let i=2 ; i<=100;i++){
    b[b.length]=i;
}
console.log(findMissingNumber(b));
let d=[]
for(let i=100 ; i>=1;i--){
    if(i!==40)
    d[d.length]=i;
}
console.log(findMissingNumber(d));








// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
function capitalizeWord(sentence){
    let result ="";
    let newWord= true;
    for(let i=0 ;i< sentence.length;i++){
        if(sentence[i]===" "){
            result=result +" ";
            newWord=true;
        }
        else if (newWord){
            result = result+sentence[i].toUpperCase();
            newWord= false;
        }
        else{
            result=result+sentence[i];
        }
    }
    return result;
}
console.log(capitalizeWord("hello world from javascript"));
console.log(capitalizeWord("front end"));








// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false
function anagramCheck(string1,string2){
    if(string1.length!==string2.length){
        return false;
    }
    for(let i=0 ; i<string1.length;i++){
        let counter1=0;
        let counter2=0
        for(let x=0; x <string1.length;x++){
            if(string1[x]===string1[i]){
                counter1 ++;
            }
        }
        for(let x=0; x <string2.length;x++){
            if(string2[x]===string1[i]){
                counter2 ++;
            }
        }
        if(counter1 !==counter2){
            return false;
        }
    }
    return true;
}
console.log(anagramCheck("listen","silent"));
console.log(anagramCheck("hello","world"));
console.log(anagramCheck("act","cat"));
console.log(anagramCheck("thing","night"));








// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
function chunkArray(arr,size){
    if(size<=0){
        return "size must be greater than zero"
    }
    let result =[];
    let Chunk =[];
    for(let i=0 ; i<arr.length ;i++){
        Chunk[Chunk.length]= arr[i];
        if (Chunk.length === size){
            result[result.length] = Chunk;
            Chunk=[];
        }
    }
    if(Chunk.length>0){
        result[result.length]=Chunk;
    }
    return result;
}
console.log(chunkArray([1,2,3,4,5,6,7],3));
console.log(chunkArray([1,2,3],6));
console.log(chunkArray([1,6,8],0));
console.log(chunkArray([1,2,3,4,5,6,7,8,9,11],3));










// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
function findPair(arr,target){
    for(let i=0;i<arr.length ;i++){
        for(let j=i+1;j<arr.length ;j++){
            if(arr[i]+arr[j]===target){
                return[arr[i],arr[j]];
            }
        }
    }
    return null;
}
console.log(findPair([10,2,7,8,3],10));
console.log(findPair([10,5,2],100));
console.log(findPair([2,6,8,9,33,35,0],35));
console.log(findPair([1,5,-3],2));









// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
function rotateToTheLeft(arr,n){
    if(n<0){
        return "n must be positive"
    }
    if(arr.length===0){
        return arr;
    }
    let shift=n%arr.length;
    let result=[];
    for(let i=shift ; i<arr.length ; i++){
        result[result.length]=arr[i];
    }
    for(let i=0;i<shift;i++){
        result[result.length]=arr[i];
    }
    return result;
}
console.log(rotateToTheLeft([1,2,3,4,5],2));
console.log(rotateToTheLeft([1,2,3,4,5],-2));
console.log(rotateToTheLeft([1,2,3,4,6,7,8],2));









// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

//من المسألة 6للتحق إذاالعنصر موجود  contains ملاحظة:استخدمت تابع
function findTheIntersection(arr1,arr2){
    let result=[];
    for(let i=0; i<arr1.length; i++){
        if(contains(arr2,arr1[i])&& !contains(result,arr1[i])){
            result[result.length]=arr1[i];
        }
    }
    return result;
}
console.log(findTheIntersection([1,2,3,4],[3,4,5,6]));
console.log(findTheIntersection([1,2,3],[3,4,5,6]));
console.log(findTheIntersection([1,2],[3,4,5,6]));










// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }
function countCharacterFrequency(str){
    let freq ={}
    for(let i=0 ; i<str.length ;i++){
        if (freq[str[i]]===undefined){
            let count =0;
            for(let j=0;j<str.length;j++){
                if(str[j]===str[i]){
                    count++;
                }
            }
            freq[str[i]]=count;
        }
    }
    return freq;
}
console.log(countCharacterFrequency("hello"));
console.log(countCharacterFrequency("aya"));
console.log(countCharacterFrequency("aaccbbn"));









// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]
function load(arr,result){
    for(let i=0;i<arr.length;i++){
        if(typeof arr[i]==="object"){
            load(arr[i],result)
        }
        else{
        result[result.length]=arr[i];
        }   
    }
}
function flatten(arr){
    let result=[];
    load(arr,result);
    return result
}
console.log(flatten([1,[2,3],[4,[5,6]]]));
console.log(flatten([9,[2,3,7,9],[88,[5,6,7],4]]));








// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"
function longesWord(sentence){
    let longest ="";
    let start=0;
    for (let i = 0; i <= sentence.length; i++) {
        if(i===sentence.length||sentence[i]===" "){
            let word=sentence.slice(start,i);
            if(word.length>longest.length){
                longest=word;
            }
            start=i+1;
        }
    }
    return longest;
}
console.log(longesWord("The quick brown fox jumped over the lazy dog"));
console.log(longesWord("cean javascript makes components"));








// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'
function findTheMostFrequentElement(arr){
    if(arr.length===0){
        return null;
    }
    let mostFreq =arr[0];
    let bestCount =0;
    for (let i = 0; i < arr.length; i++) {
        let count =0;
        for(let j =0;j<arr.length;j++){
            if(arr[j]===arr[i]){
                count++;
            }
        }
        if(count>bestCount){
            bestCount=count
            mostFreq=arr[i];
        }
    }
    return mostFreq;
}
console.log(findTheMostFrequentElement([1, 2, 3, 2, 2, 4, 5, 2]));
console.log(findTheMostFrequentElement(['a', 'b', 'c', 'a', 'b', 'a']));
console.log(findTheMostFrequentElement(['a', 'b', 'c', 'a', 'b', 'c']));
console.log(findTheMostFrequentElement([]));
console.log(findTheMostFrequentElement(['1', 1, '1',2,2]));







// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)
function sortObjectsByProperty(person){
    let arr=[];
    for (let i = 0; i < person.length; i++) {
        arr[i]=person[i];
    }
        for (let i = 0; i < arr.length-1; i++) {
            for (let j = 0; j < arr.length-1-i; j++) {
                if(arr[j].age>arr[j+1].age){
                    let temp = arr[j];
                    arr[j]=arr[j+1];
                    arr[j+1]=temp;
                }
            }
        }
    return arr;
    }
console.log(sortObjectsByProperty([{name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35}]));
console.log(sortObjectsByProperty([{name: "Alice", age: 40 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35},{name: "Alice", age: 40 }]));






// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)
function firstNonRepeatingCharacter(str){
    for (let i = 0; i < str.length; i++) {
        let count=0;
        for (let j = 0; j < str.length; j++) {
            if (str[j]===str[i]){
                count++;
            }
        }
        if(count===1){
            return str[i];
        }
    }
    return null;
}
console.log(firstNonRepeatingCharacter("swiss"));
console.log(firstNonRepeatingCharacter("aabbcc"));
console.log(firstNonRepeatingCharacter("eeessswo"));





// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

//  من المسألة 6للتحقق إذا العنصر موجودcontains ملاحظة:استخدمت تابع  
function SymmetricDifferenceOfTwoArrays(arr1,arr2){
    let result =[];
    for (let i = 0; i < arr1.length; i++) {
        if(!contains(arr2,arr1[i])){
            result[result.length]=arr1[i];
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        if(!contains(arr1,arr2[i])){
            result[result.length]=arr2[i];
        }
    }
    return result;
}
console.log(SymmetricDifferenceOfTwoArrays([1, 2, 3], [3, 4, 5]));
console.log(SymmetricDifferenceOfTwoArrays([1, 2, 3], [3, 2, 5]));
console.log(SymmetricDifferenceOfTwoArrays(["a", "n", "w"], ["w", "a", "n"]));
