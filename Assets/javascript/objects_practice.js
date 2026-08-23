let dog1 = {
  name: "Bruno",
  breed: "Lhasa",
  age: 10,
};
let dog2 = {
  name: "Sparky",
  breed: "German_Sherpherd",
  age: 9,
};
console.log(dog1.name);
dog1.age = 24;
console.log(dog1.age);

//Writing Methods into objects
let student = {
  name: "Amba",
  age: 15,
  greet: function () {
    return `Hello there my name is ${this.name}`;
  },
};
console.log(student.greet());
console.log(Object.keys(student));
console.log(Object.values(student));
let dangoteCement = {
  address: {
    country: "Nigeria",
    state: "Port_harcourt",
  },
  second: {
    country: "United states of America",
    state: "Los Angeles",
  },
  third: {
    country: "China",
    state: "Beijing",
  },
};
console.log(dangoteCement.address.country);
let products = [
  { id: "de_3456", name: "bar_soap", price: 250 },
  { id: "de_6783", name: "coke", price: 500 },
  { id: "de_1206", name: "bread", price: 350 },
];
console.log(products[0].name);
let obj1 = { a: 1, b: 2 };
let obj2 = { c: 3, f: 4 };
str = Object.assign({}, obj1, obj2);
console.log(str);
br = { ...obj1, ...obj2 };
console.log(br);

function list(dangoteCement) {
  console.log(Object.entries(dangoteCement));
}
list(dangoteCement);
