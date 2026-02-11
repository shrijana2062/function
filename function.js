//  Write a function that uses a `for` loop to print numbers from 1 to 10. 
//function printNumbers() {
//for (let i = 1; i <= 10; i++) {
//console.log(i);
//}
//}
//printNumbers();




//  Write a function that uses a `for` loop to calculate and return the sum of the first `n` natural numbers. 
// function sumOfNaturalNumbers(n) {
//   let sum = 0;

//   for (let i = 1; i <= n; i++) {
//     sum += i;
//   }

//   return sum;
// }

// console.log(sumOfNaturalNumbers(10)); 




// . Write a function that uses a `for` loop to print all even numbers between 1 and 20.
// function printEvenNumbers() {
//   for (let i = 1; i <= 20; i++) {
//     if (i % 2 === 0) {
//       console.log(i);
//     }
//   }
// }
// printEvenNumbers();




//  Write a function that uses a `for` loop to print all odd numbers between 1 and 20. 
// function printOddNumbers() {
//   for (let i = 1; i <= 20; i++) {
//     if (i % 2 !== 0) {
//       console.log(i);
//     }
//   }
// }
// printOddNumbers();



// Write a function that uses a `for` loop to calculate and return the factorial of a given number `n`. 
// function factorial(n) {
//   let result = 1;

//   for (let i = 1; i <= n; i++) {
//     result *= i;
//   }

//   return result;
// }
// console.log(factorial(5)); 
// console.log(factorial(0)); 




//  Write a function that uses a `for` loop to print the multiplication table of 5. 
// function multiplicationTableOf5() {
//   for (let i = 1; i <= 10; i++) {
//     console.log(`5 x ${i} = ${5 * i}`);
//   }
// }
// multiplicationTableOf5();




// Write a function that uses a `for` loop to print numbers from 10 to 1 in reverse order.
// function printReverseNumbers() {
//   for (let i = 10; i >= 1; i--) {
//     console.log(i);
//   }
// }
// printReverseNumbers();




// Write a function that uses a `for` loop to print all multiples of 3 between 1 and 30. 
// function printMultiplesOf3() {
//   for (let i = 1; i <= 30; i++) {
//     if (i % 3 === 0) {
//       console.log(i);
//     }
//   }
// }
// printMultiplesOf3();



//  Write a function that uses a `for` loop to print all numbers between 1 and 100 that are divisible by 5. 
// function printDivisibleBy5() {
//     for (let i = 1; i <= 100; i++) {
//         if (i % 5 === 0) {
//             console.log(i);
//         }
//     }
// }
// printDivisibleBy5();



// Write a function that uses a `for` loop to print the first 10 numbers in the Fibonacci sequence. 
// function printFibonacci() {
//     let n1 = 0, n2 = 1;  
//     console.log(n1);     
//     console.log(n2);     

//     for (let i = 3; i <= 10; i++) {
//         let next = n1 + n2;  
//         console.log(next);   
//         n1 = n2;            
//         n2 = next;          
//     }
// }
// printFibonacci();



// Write a function that uses a `for` loop to count and return the number of digits in a given positive 
// integer. 
// function countDigits(number) {
//     let count = 0;

//     for (let n = number; n > 0; n = Math.floor(n / 10)) {
//         count++;
//     }

//     return count;
// }
// let num = 123456;
// console.log("Number of digits:", countDigits(num)); 



//  Write a function that uses a `for` loop to print the square of each number from 1 to 10.
// function printSquares() {
//     for (let i = 1; i <= 10; i++) {
//         console.log(i * i);  
//     }
// }
// printSquares();




// Write a function that uses a `for` loop to calculate and return the sum of the squares of the first `n` 
// natural numbers. 
// function sumOfSquares(n) {
//     let sum = 0;
//     for (let i = 1; i <= n; i++) {
//         sum += i * i;  
//     }
//     return sum;
// }
// let n = 5;
// console.log("Sum of squares of first", n, "natural numbers is:", sumOfSquares(n));



// Write a function that uses a `for` loop to print the cube of each number from 1 to 10.
// function printCubes() {
//     for (let i = 1; i <= 10; i++) {
//         console.log(i ** 3);  
//     }
// }
// printCubes();



//  Write a function that uses a `for` loop to find and return the smallest number greater than 0 that is 
// divisible by both 3 and 4.
// function smallestDivisibleBy3And4() {
//     for (let i = 1; ; i++) {                  // Start from 1 and loop indefinitely
//         if (i % 3 === 0 && i % 4 === 0) {
//             return i;                         // Return the first number divisible by both 3 and 4
//         }
//     }
// }
// console.log("Smallest number divisible by both 3 and 4 is:", smallestDivisibleBy3And4());




// Write a function that uses a `for` loop to print the first 10 even numbers.
// function printFirst10EvenNumbers() {
//     for (let i = 1; i <= 10; i++) {
//         console.log(i * 2);  
//     }
// }
// printFirst10EvenNumbers();




// Write a function that uses a `for` loop to print all numbers from 1 to 100 that are divisible by both 2 
// and 5.
// function printDivisibleBy2And5() {
//     for (let i = 1; i <= 100; i++) {
//         if (i % 2 === 0 && i % 5 === 0) {
//             console.log(i);
//         }
//     }
// }
// printDivisibleBy2And5();




// Write a function that uses a `for` loop to calculate and return the sum of all multiples of 3 or 5 below 
// 100.
// function sumMultiplesOf3Or5() {
//     let sum = 0;
//     for (let i = 1; i < 100; i++) {
//         if (i % 3 === 0 || i % 5 === 0) {
//             sum += i;  // Add the number if it's a multiple of 3 or 5
//         }
//     }
//     return sum;
// }
// console.log("Sum of multiples of 3 or 5 below 100 is:", sumMultiplesOf3Or5());





// write a function that will take 1 number and that given number is even or odd.
// function checkEvenOdd(num) {
//   if (number % 2 === 0) {
//     console.log("even");
//   } else {
//     console.log("odd");
//   }
// }
// console.log(checkEvenOdd(10)); 
// console.log(checkEvenOdd(7));  




// write a function that will take 2 number and find the largest number form that.
// function findLargest(a, b) {
//   if (a > b) {
//     return a;
//   } else {
//     return b;
//   }
// }
// console.log(findLargest(100, 200)); 




// write a function that will print 1 to 100
// function printNumber() {
//   for (let i = 1; i <= 100; i++) {
//     console.log(i);
//   }
// }
// printNumber();




// write a function that print 1-n natural number 
// function printNaturalNumbers(n) {
//   for (let i = 1; i <= n; i++) {
//     console.log(i);
//   }
// }
// printNaturalNumbers(10);




// write a function that calculate the sum of 1-100
// function sumOneToHundred() {
//   let sum = 0;
//   for (let i = 1; i <= 100; i++) {
//     sum += i;
//   }
//   return sum;
// }
// console.log(sumOneToHundred());




// write a function that calculate the sum of even number from 1-100
// function sumEvenNumbers() {
//     let sum = 0;
//     for (let i = 2; i <= 100; i += 2) { 
//         sum += i;
//     }
//     return sum;
// }

// console.log(sumEvenNumbers()); 



// write a function that identify the given number is prime number or not
// function isprime(number){
//   let isprimeNumber = true;
//   for(let i = 2; i < number; i++){
//     if (number % i == 0){
//       isprimeNumber = false;
//       break;
//     }
//   }
//   if (isprimeNumber){
//     console.log('${number}is prime number.');
//   }else {
//     console.log('${number} is not a prime number.');
//   }
//   }



  //  Write a function that uses a `for` loop to print all multiples of 3 between 1 and 30.
  // function multiplesof3(){
  //   for(let i=1; i<=30; i++)
  //     if(i%3==0)
  //       console.log(i);
  // }
  // multiplesof3();




  