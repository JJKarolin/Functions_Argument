/////////////////////////With argument and With return(Simple Function,Function Expression,arrow Function)(Strings,Array,Object)////////////////////////
// String //
////1.Simple Function/////
function Str1()
{
    return console.log("Demo")
}
Str1();
const Str2 = function()
{
    return console.log("Demo1");
}
Str2();
const Str3 = () =>
{
    return console.log("Demo3");
}
Str3()
// Array //
////1.Simple Function/////
function Arr1()
{
    let ar = ["1","2","3","4","5"]
    return console.log(ar)
}
Arr1();
// Object //
function Obj()
{
    const Ob = {ProductID : 1,ProdName : "Bottle"} 
    console.log(Ob)
}
Obj();