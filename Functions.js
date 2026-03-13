// agr ap chty k ap na koi line of code repeat krwana ha to usy function mn dal k call krwa skty hn br br 
// function MyFunction()
// {
//     console.log("hello");
// }
// MyFunction();

// function MyFunction(msg , n)
// {
//     // msg is a parameter
// // but string or number multiply ni ho skty to ya error da ga 

//     console.log(msg * n);
// }
// MyFunction("I love pakistan" , 100); argument 

// Create a function to calculate the sum of 2 number 

// function MyFunction(a ,b)
// {
//     // a and b act like local variable  and scope is block 
//     // let a = 5;
//     // let b =10;
//     console.log (a + b )
// }
// MyFunction(5,10);

                                                     //    Arrow Functions 
// compact way to write a function 

// const Arrowfunction = (a , b) => {
//     console.log (a * b);
// }; 

// function vowel(str){
// let count = 0;
// for(const char of str){
//     if(char === 'a' || char ==='e' || char==='i' || char ==='o' || char ==='u'){
//    count++
//     }

// }
//     console.log(count)

// }
// vowel("Noman")  

// function vowel(str) {

// let count = 0;
// // let found = "";

// for (const char of str) {

//     if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
//         count++;
//         // found += char + " ";
//     }

// }

// // console.log("Vowels:", found);
// console.log("Total vowels:", count);

// }

// vowel("Noman");


                                            //   Foreach 

// let arr = [1,2,3,4,5,6]    
// arr.forEach(function printvalue(val){
//     console.log(val);
// })  

// second way in arrow function 
// these 3 parameter use in foreach 

// arr.forEach((val , idx , arr)=>{
//     console.log(val , idx , arr)
// })

// Square of number 
// arr.forEach((num)=>{
//     console.log(num * num)
// })
                                            // MAP 
// MAP B array ki trha hi kam krta bus farq ya hota k ya hamin aik new array return krta ha 

//  let newarr =arr.map((val)=>{
//     return val*val
// })
//     console.log(newarr)

                                        // ARRAY FILTER 
// let a =arr.filter((val)=>{
//     return val %2===0
// })
// console.log(a)

// let arr = [94 , 67,93,52 ,99]
//  let a =arr.filter((val)=>{
//     return val > 90
// })
// console.log(a);

let n = prompt("Enter a number")
let arr=[]
for(let i=1 ;i <=n ;i++){
   arr[i-1]=i;
}
// console.log(arr)
let a =arr.reduce((prev , cur)=>{
    return prev+cur
})
console.log(a)

//                                                        // fictorial 
let b =arr.reduce((prev , cur)=>{
    return prev * cur
})
console.log(b)