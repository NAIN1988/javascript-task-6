// //arrow functions
// alert("check console or answers (press f12)");
// alert("arrow functions");
// let n=prompt("enter a number to double it");
// const double=(doublen)=>{
//     return doublen*2;
// }
// console.log(double(n));

// let a=prompt("convert celsius to farheniet");
// const temp=(tempc)=>{
//     return tempc*9/5+32;
// }
// console.log(temp(a));

// let p=Number(prompt("give number to check postive"));
// const positive=(num)=>{
//     if(num>0){
//         return(num+" is positive");
//     }
//     else{
//         return(num+" is not positive");
//     }
// }
// console.log(positive(p));

// //anonymous function
// alert("anonymous function problems");

// let l = prompt("enter first number");
// let k = prompt("enter second number");
// const subtract=function(){
//     console.log(l-k);

// }
// subtract();

// const display=function(){
//     console.log("this is the display messege task");
// }
// display();

// let r=prompt("give the radius of circle");
// const area=function(){
//     console.log(3.142*r*r);
// }
// area();

// alert("IIFE problems");
// (function(){
// console.log(67);
// })();

// (function(para){
//     console.log("well played "+para)
// })("nain");

// (function(square){
// console.log("square of 6 is "+square*square);
// })(6);

// function outer(){
//     let count=0; 
//    return function innner(){
//     count++;
//     console.log(count);
//    }
// }
// const mycounter=outer();
// mycounter();
// mycounter();
// mycounter();


// function passwordmanager(){
// let password="";
// return {
//   set: function(newpass){
//     password=newpass;
//   },
//   get: function(){
//     return password;

//   }
// }
// }
// const myAccount=passwordmanager();
// myAccount.set("password1234");
// console.log(myAccount.get());
// console.log(myAccount.password);

function multiplier(x) {

  return function (y) {
    return x * y;
  };
}
const multiply = multiplier(210);
console.log(multiply(10));

function countdown(n) {
  if (n <= 0) {
    console.log("0");
    return;
  }
  console.log(n);
  countdown(n - 1);
}

countdown(5);



function power(base, expo) {
  if (expo === 0) {
    return 1;
  }
  return base * power(base, expo - 1);
}

console.log(power(3, 3));


function reverseString(str) {
  if (str === "") {
    return "";
  }
  return reverseString(str.substr(1)) + str[0];
}
console.log(reverseString("CAT"));
