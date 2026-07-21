// let age = 18
// console.log(age)

// let str = "saira afzal";

// console.log(str [7]);
// console.log(str);

// // template literals
// let name = "Saira";
// let message = `Hello ${name}`;
// console.log(message);

// array
// console.log("karan\nkundra");
// console.log("nia\tsharma");

// let str = "school";
//  str = str . toLocaleUpperCase();
// console.log(str);

// let student = ["saira","alishbah","rukaiya","ali","jawan","pathan",];
// console.log(student);
// let mark = [87,99,100,55,77,88,66,65,];
// console.log(mark [6] = 55);

// for(let index = 0; index < student.length; index++){
//     console.log(student[index]);

// }

// let cities = ["karachi","punjab","multan","islamabad"];
// for( let city of cities){
//     console.log(city);
// }

// let num = [88,99,77,66,56,55,44,];
//  let sum = 0 ;
//  for(let val of num){
//     sum = sum + val;
//  }
//  let avg = sum / num.length
//  console.log(`avg num of the class = ${avg}`);
//  console.log(avg.toFixed(2));

//  let item = [880,9000,7800,700,66,550,];

//  for(let i = 0; i < item.length; i++){
//     let offer = item[i] / 10;
//     item[i] -= offer;
//  }
//  console.log(`get to 10% of = ${item}`);

//  let food = [ "biryani","tikka", "karahi","paneer","daal"];
//  food.push("chawal","roti");
//  console.log(food);

// let heroes = ["shahrukkhan","salmankhan","akhshykuman"];
// let actors = ["amirkhan","sunilkhan"];
// console.log(heroes);
// console.log(actors);
// let indien = heroes.concat(actors);
// console.log(indien);
// indien.unshift("arjit");

// let name = heroes.shift();
// console.log("delete",name);

// let companies = ["google","netflex","IMB","uber","indrive",];
// companies.shift();
// companies.splice(2,3,"khadi");
// companies.push("uber");


// // function
// function nik(){
//     console.log("hello saira");
// }

// nik();

// function greet(msg){ 
//     console.log(msg)
// }

// greet("i am larning js");

// function add(x,y){
//     console.log(x+y)
// }
// add(3,5);

// function multiple(s,f){
//     return s * f ;
// }

// let result =  multiple(5,7);
// console.log(result);


// const arrowmulti = ( a,f) => {
//     console.log(a*f);
// }

// arrowmulti(3,5);

// // foreachlop
// let = num [2,4,5,6,8];
// num.forEach((num) => {
// console.log(num * num)
// });

// let = num [2,4,5,6,8];
// num.map((val) => {
//   console.log(val)
// });

// let arr = [2 ,3,4,5,6,7,8];

// let evernum = arr.filter((val) => {
//    return val <6;
// })
// console.log(evernum);

// let h1 = document.querySelector("h1")
// console.dir(h1.innerText);
// h1.innerText = h1.innerText + "aptech learning centre"

// let box = document.querySelectorAll(".box");
// console.log(box);
// box[0].innerText = "this ia a div 1";
// box[1].innerText = "this ia a div 2";
// box[2].innerText = "this ia a div 3";/

// let div = document.querySelector("div");
// console.log(div);
// let id = div.getAttribute("id");
// console.log(id);
let newBtn = document.createElement("button");
newBtn.innerText = " Click me!";

newBtn.style.color = "white";
newBtn.style.background = "red";
newBtn.style.border = "1px solid black";

document.querySelector("body").prepend(newBtn);


let para = document.querySelector("p")
para.classList.add("newclass");