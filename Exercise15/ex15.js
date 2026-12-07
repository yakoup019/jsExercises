let people = [
{name: "axmed", age: "19", city: "qardho"},
{name: "cali", age: "22", city: "bosaso"},
{name: "cismaan", age: "49", city: "lascano"}
]
console.log(" info aout people")
for (let onePerson of people){
  for (let a in onePerson){
    console.log(a + " : " + onePerson[a])
  }
}