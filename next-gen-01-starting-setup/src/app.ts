// // Code goes here!
// const userName = "Max";
// // userName = "Max";
// let age = 30;

// age = 29;

// function add(a: number, b: number) {
//   let result;
//   //   var result;
//   result = a + b;
//   return result;
// }

// if (age > 20) {
//   var isOld = true;
// }

// console.log(isOld);

// // console.log(result);

// const add = (a: number, b: number = 1) => {
//   return a + b;
// };

// const printOutput = (output: string | number) => {
//   console.log(output);
// };

// const button = document.querySelector("button");

// if (button) {
//   button.addEventListener("click", (event) => {
//     console.log(event);
//   });
// }

// printOutput(add(5));

// const hobbies = ["Sports", "Category"];

// const activeHobbies = ["Hiking", ...hobbies];

// activeHobbies.push(...hobbies);

// const person = {
//   firstName: "Max",
//   age: 30,
// };

// const copiedPerson = { ...person };

// const add = (...numbers: number[]) => {
//   return numbers.reduce((curResult, curValue) => {
//     return curResult + curValue;
//   }, 0);
// };

// const addedNumbers = add(5, 10, 2);
// console.log(addedNumbers);

// const hobby1 = hobbies[0];
// const hobby2 = hobbies[1];

// const [hobby1, hobby2, ...remainingHobbies] = hobbies;

// console.log(hobbies, hobby1, hobby2);

// const { firstName: userName, age } = person;

// console.log(userName, age);

type Admin = {
  name: string;
  privileges: string[];
};

type Employee = {
  name: string;
  startData: Date;
};

// interface ElevatedEmployee extends Employee, Admin {

// }

type ElevatedEmployee = Admin & Employee;

const e1: ElevatedEmployee = {
  name: "Max",
  privileges: ["created-server"],
  startData: new Date(),
};

type Combinable = string | number;
type Numeric = number | boolean;

type Universal = Combinable & Numeric;

function add(a: number, b: number): number;
function add(a: string, b: string): string;
function add(a: number, b: string): string;
function add(a: number, b: string): string;
function add(a: Combinable, b: Combinable) {
  if (typeof a === "string" || typeof b === "string") {
    return a.toString() + b.toString();
  }
  return a + b;
}

const result = add("Max", "Schwarz");
result.split(" ");

const fetchUserData = {
  id: "u1",
  name: "Max",
  // job: { title: "CEO", description: "My own company" },
};

console.log(fetchUserData?.job?.title);

const userInput = undefined;
const storedData = userInput ?? "DEFAULT";
console.log(storedData);

// type UnknownEmployee = Employee | Admin;

// function printEmployeeInformation(emp: UnknownEmployee) {
//   console.log("Name: " + emp.name);

//   if ("privileges" in emp) {
//     console.log("Privilages: " + emp.privileges);
//   }

//   if ("startDate" in emp) {
//     console.log("Start Date" + emp.startDate);
//   }
// }
// printEmployeeInformation({ name: "Zaid", startData: new Date() });

// class Car {
//   drive() {
//     console.log("Driving.....");
//   }
// }

// class Truck {
//   drive() {
//     console.log("Driving a truck.....");
//   }
//   loadCargo(amount: number) {
//     console.log("Loading cargo..." + amount);
//   }
// }

// type Vehicle = Car | Truck;

// const v1 = new Car();

// const v2 = new Truck();

// function useVehicle(vehicle: Vehicle) {
//   vehicle.drive();

//   if (vehicle instanceof Truck) {
//     vehicle.loadCargo(100);
//   }
// }

// useVehicle(v1);
// useVehicle(v2);

// interface Bird {
//   type: "bird";
//   flyingSpeed: number;
// }

// interface Horse {
//   type: "horse";
//   runningSpeed: number;
// }

// type Animal = Bird | Horse;

// function moveAnimal(animal: Animal) {
//   let speed;
//   switch (animal.type) {
//     case "bird":
//       speed = animal.flyingSpeed;
//       break;
//     case "horse":
//       speed = animal.runningSpeed;
//   }
//   console.log("Moving at speed: " + speed);
// }

// moveAnimal({ type: "bird", flyingSpeed: 10 });

// // const paraGraph = document.getElementById("message-output");

// // const userInputElement = <HTMLInputElement>document.getElementById("user-input")!;
// const userInputElement = document.getElementById(
//   "user-input"
// ) as HTMLInputElement;

// if (userInputElement) {
//   (userInputElement as HTMLInputElement).value = "Hi there!";
// }

// // {email:"not valid string"}
// interface ErrorContainer {
//   [prop: string]: string;
// }

// const errorBug: ErrorContainer = {
//   email: "not a valid email!",
//   username: "Must start with a capital character!",
// };
