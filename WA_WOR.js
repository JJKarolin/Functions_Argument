/////////////////////////With argument and With out return(Simple Function,Function Expression,arrow Function)(Strings,Array,Object)////////////////////////
// String //
////1.Simple Function/////
function Hello(str1)
{
  console.log(str1)
}
Hello("Demo");
////2.Function Expression////
const Hello1 = function(str2)
{
    console.log(str2)
}
Hello1("Demo1");
////3.Arrow Function////
const Hello3 = (str3) => {
    console.log(str3)
}
Hello3("Demo3");
// Array //
////1.Simple Function/////
function Arr1(ar)
{
  console.log(ar);
}
Arr1(["A","B","C","D","E","F","G"].join(","));
////2.Function Expression////
const Arr2 = function(ar1)
{
  console.log(ar1)
}
Arr2(["1","2","3","4","5","6","7","8","9","10"].join())
////3.Arrow Function/////
const Arr3 = (ar3) => 
{
  console.log(ar3);
}
Arr3(["Blue","Green","Yellow","Black"]);
// Object //
////1.Simple Function/////
function Obj1(person)
{
  console.log(person);
}
let person = JSON.stringify({Name : "Demo",age : "20",City : "Chennai"})
Obj1(person);
////2.Function Expression////
const Obj2 = function(fruits)
{
  console.log(fruits);
}
let fruits = {Name : "Apple",Color : "Red"}
Obj2(fruits);
////3.Arrow Function/////
const Obj3 = (Students) =>
{
  Students.forEach(s =>  console.log(s.Name + "-" + s.Course))
}
let Students = [
  {Name : "Geetha",Course : "FSD"},
  {Name : "Malar", Course: "FSD"}
]
Obj3(Students)