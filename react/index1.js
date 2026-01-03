// let result = [];
// let nums = [2, 6, 8, 10, 11, 14, 21, 27];

// for (let i = 0; i < nums.length; i++) {
//   if (nums[i] % 2 == 0) {
//     result.push(nums[i] + 2);
//   } else {
//     result.push(nums[i] + 5);
//   }
// }

// console.log(result);



//2. foreach 
// let result = [];
// let nums = [2, 6, 8, 10, 11, 14, 21, 27];

// nums.forEach((num, index) => {
//   if (num % 2 == 0) {
//     result.push(num + 2);
//   } else {
//     result.push(num + 5);
//   }
// });

// console.log(result);


//3. find function




// let value ="Welcome";
// let result=Array.from(value)
// console.log(result);



//
// let nums = [2, 6, 8, 10, 11, 14, 21, 27];
// let result = nums.indexOf(10);
// console.log(result);

// let sum =0;
// nums.map((x)=>(sum+=x))
// console.log(sum);

// let x =nums.reduce((x,y)=>(x+y)){
//     nums.reverse();
//     console.log(nums);
// }

let fruit = ["apple", "banana", "mango"];
let nums = [1, 2, 3];

let combine = [fruit, nums];
console.log(combine);

let combined = [...fruit, ...nums];
console.log(combined);
