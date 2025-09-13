let fruits = ["Apple","Banana","Mango"];
let upper = fruits.map(f => f.toUpperCase());
console.log(upper);
 
let num = [1,2,3,4,5];
let double = num.map(n => n * 2);
for(let i = 1;i < num.length;i++)
{
    const res = i * 3
    console.log(`${i} X 3 = ${res}`)
}
console.log(double);

let Students = [{Name : "Geetha", Skill : "JS"},{Name : "Malar", Skill : "JS"}]
let Std = Students.map(s => s.Name);
console.log(Std)