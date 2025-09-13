/////////////////////////With argument and With return(Simple Function,Function Expression,arrow Function)(Strings,Array,Object)////////////////////////
// String //
////1.Simple Function/////
function Str1(Name)
{
    return console.log(Name);
} 
Str1("Karolin");
////2.Function Expression////
const str2 = function(num,num2)
{
   return(console.log(`Addition : ${num + num2},Subtraction : ${num - num2},Multiple : ${num * num2},Division : ${num / num2}`)); 
}
str2(5,2);
////3.Arrow Function////
const str3 = (a,b) =>
{
   return(console.log(a + b))
}
str3(5,7);
// Array //
////1.Simple Function/////
function arr1(ar)
{
  return console.log(ar);
}
arr1(["a","b","c","d"]);
////2.Function Expression////
const numb = function(nm)
{
  return console.log(nm);
}
numb(["1","2","3","4","5","6","7","8","9","10"].reverse());
////3.Arrow Function/////
const fruits = (fr) =>
{
   return console.log(fr);
}
fruits(["Apple","Banana","Mango"].join(","));
// Object //
////1.Simple Function/////
function getPerson(person)
{
   return console.log(person.Name),console.log(person.LName);
}
let person = {Name : "Karolin",LName : "Joseph"};
getPerson(person)