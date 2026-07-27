/*
    Reverse String

    Write a function that reverses a string. The input string is given as an array of characters s.
    You must do this by modifying the input array in-place with O(1) extra memory.

    Example 1:

    Input: s = ["h","e","l","l","o"]
    Output: ["o","l","l","e","h"]

    Example 2:

    Input: s = ["H","a","n","n","a","h"]
    Output: ["h","a","n","n","a","H"]
*/

function swapValue(arr,a,b){
    return [arr[a],arr[b]] = [arr[b],arr[a]];
}
function reverseString(s){
    let len = s.length;
    let half = Math.floor(len/2);
    for(let i = 0; i < half;i++){
        swapValue(s,i,len-1-i)
    }
    return s;
}
const outPut =  reverseString(["H","a","n","n","a","h"]);

console.log(outPut)