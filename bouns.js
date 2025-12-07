/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    let missValue;
    let values =[];
    for (let index = 1; index < 10000; index++) {
        values.push(index)
    }
    let missValues =values.filter(item => !arr.includes(item));

    missValue = missValues[k-1];

    console.log(missValues);
    
    return missValue;
};
let arr = [2,3,4,7,11];
console.log(findKthPositive(arr , 5));

