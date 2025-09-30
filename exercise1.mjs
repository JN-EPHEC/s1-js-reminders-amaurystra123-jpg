const users = [
  { id: 1, name: "Alice", age: 28, specialty: "Marketing" },
  { id: 2, name: "Bob", age: 35, specialty: "Engineering" },
  { id: 3, name: "Charlie", age: 22, specialty: "Marketing" },
  { id: 4, name: "David", age: 42, specialty: "Engineering" },
  { id: 5, name: "Eve", age: 29, specialty: "Design" },
];
//1
//const userNames = users.map(user=>user.name)
//console.log(userNames);

const userName = users.map(Name)
function Name(element){
  return element.name;
}
console.log(userName);

//2
const engineer = users
.filter(user => user.specialty === "Engineering")
.map(user => user.id)
console.log(engineer);

//3
const total = users.reduce((accumulator, element)=>{
  return accumulator += element.age;
},0);

const averageAge = total/(users.length);
console.log(averageAge);

//4
const userDescriptions = users.map(element => `${element.name} is ${element.age} years old.` )
console.log(userDescriptions);
