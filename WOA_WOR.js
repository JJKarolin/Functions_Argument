/////////////////////////Without argument and Without return(Simple Function,Function Expression,arrow Function)(Strings,Array,Object)//////////////////////// 
//1.Strings// 
////1.Simple Function/////
function greet()
{
  console.log("Hellow World");
}
greet();
//2.Function Expression
const sayHi = function()
{
  console.log("Hi, there!");
}
sayHi();
//3.arrow function
const welcome = () => {
  console.log("Welcome!");
};
welcome();

///2.Array/////
////1.Simple Function/////
function showFruits()
{
  let fruits = ["Apple","Banana","Mango","Orange"];
  console.log("Fruits in the Basket");
  for(let fruit of fruits)
  {
    console.log(fruit);
  }
}
showFruits();
//2.Function Expression
const showNumbers = function()
{
  let numbers = [10,20,30,40,50];
  numbers.forEach(num => console.log(num))
};
showNumbers();
// 3.arrow Function
const showCol = () =>
{
   let Col = ["Red", "Green", "Blue"];
   console.log("Available Colours : ",Col);
}
showCol();
///3.Object////
////1.Simple Function/////
function showPerson()
{
   let person = {
    name : "Janani",
    age:"25",
    city : "PDKT"
   };
   console.log("Person Details : ");
   console.log("Name : ",person.name);
   console.log("Age : ",person.age);
   console.log("City :" ,person.city);
};
showPerson()
//2.Function Expression
const showCar = function()
{
  let Cars = {
    brand : "Toyota",
    model : "Innova",
    year : 2022
  };
  for(let key in Cars)
  {
    console.log(key + ":", Cars[key]);
  };
};
showCar()
//3.Arrow Function//
const showBook = () =>
{
  let book = {
    title : "Java Script",
    author : "Test",
    pages :  200
    
  }
  console.log("Book Info : ",book)
}
showBook();
////////////////////////////////////////////////////////////////////

 