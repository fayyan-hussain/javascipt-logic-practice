// ---------- // Maximum Number logic. // ---------- //

// let A=[10, 20, 30, 15]

// maxVal = Math.max(...A); 
// console.log(maxVal)
// _____________________________________

// numbers = [3, 7, 2, 8, 5];
// max = Math.max(...numbers);

// console.log(max)
// _____________________________________






// ---------- // Minimum Number logic. // ---------- //

// let A=[10, 20, 30, 15]

// maxVal = Math.min(...A); 
// console.log(maxVal)
// _____________________________________

// numbers = [3, 7, 2, 8, 5];
// max = Math.min(...numbers);

// console.log(max)
// _____________________________________


// function generatePassword(length = 12) 
// {  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
//   let password = "";
  
//   for (let i = 0; i < length; i++) {
//     let randomIndex = Math.floor(Math.random() * charset.length);
//     password += charset[randomIndex];
//   }
  
//   return password;
// }

// console.log(generatePassword(12));
// _____________________________________

// let targetTime = new Date("Tuesday, February 07, 2027, 18:23:00");

// function calculateTimeRemaining(targetTime) {
//     let now = new Date();
//     const diff = targetTime - now;

//     return {
//         Days: Math.floor(diff / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
//         minutes: Math.floor((diff / 1000 / 60) % 60),
//         seconds: Math.floor((diff / 1000) % 60)
//     };
// }

// console.log(calculateTimeRemaining(targetTime));

// _____________________________________

// let numbers = [3, 7, 2, 8, 5, 9, 0];
// let max = numbers[0]; 
// for (let i = 1; i < numbers.length; i++)
// { if (number[i] > max)
// { max = number[i];}}

// let numbers = [3, 7, 2, 8, 5, 9, 0];

// let max = numbers[0]; 

// for (let i = 1; i < numbers.length; i++) {
//     if (numbers[i] > max) {
//         max = numbers[i]; 
//     }
// }

// console.log(max);

// // __________________________________________________________ //

// let numbers = [3, 7, 2, 8, 5, 9, 0];

// let max = numbers[0]; // pehla element

// for (let i = 1; i < numbers.length; i++) {
//     if (numbers[i] > max) {
//         max = numbers[i]; // update max
//     }
// }

// console.log(max);

// // __________________________________________________________ //

// let numbers = [3, 7, 2, 8, 5, 9, 0];

// let max = -Infinity;
// let secondMax = -Infinity;

// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] > max) {
//         secondMax = max;      // purana max second ban gaya
//         max = numbers[i];     // naya max
//     } 
//     else if (numbers[i] > secondMax && numbers[i] !== max) {
//         secondMax = numbers[i];
//     }
// }

// console.log(secondMax);

// // __________________________________________________________ //

// let numbers = [3, 7, 2, 8, 5, 9, 0];

// let max = -Infinity;
// let secondMax = -Infinity;
// let thirdMax = -Infinity;

// for (let i = 0; i < numbers.length; i++) {
//     let num = numbers[i];

//     if (num > max) {
//         thirdMax = secondMax;
//         secondMax = max;
//         max = num;
//     } 
//     else if (num > secondMax && num !== max) {
//         thirdMax = secondMax;
//         secondMax = num;
//     } 
//     else if (num > thirdMax && num !== secondMax && num !== max) {
//         thirdMax = num;
//     }
// }

// console.log(thirdMax);

// // __________________________________________________________ //