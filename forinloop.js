const person = { name: "Madhu", age: 20, city: "Hyderabad" };

for (let key in person) {
  console.log(key + ": " + person[key]);
}