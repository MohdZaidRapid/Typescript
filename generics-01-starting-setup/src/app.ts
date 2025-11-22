// Code goes here!
// const names: Array<string> = [];
// // names[0].split(" ");

// const promise: Promise<string> = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve(1);
//   }, 2000);
// });

// promise.then((data) => {
// //   data.split(" ");
// });

function merge<T extends object, U extends object>(objA: T, objB: U) {
  return Object.assign({}, objA, objB);
}

const mergeObj = merge({ name: "Max", hobbies: ["Sports"] }, { age: 30 });
// const mergeObj2 = merge({ name: "Max" }, { age: 30 });

console.log(mergeObj);
// console.log(mergeObj.age); // ✅ No error
// console.log(mergeObj.name); // ✅ Still accessible

interface Lengthy {
  length: number;
}
function countAndPrint<T extends Lengthy>(element: T): [T, string] {
  let description = "Got no value.";

  if (element.length === 0) {
    description = "Got " + element.length + " elements.";
  } else if (element.length > 1) {
    description = "Got " + element.length + " elements.";
  }
  return [element, description];
}

console.log(countAndPrint(["Sports", "Cooking"]));

// function extractAndConvert<T extends object, U>(obj: T, key: U) {
//   return "Value: " + obj[key];
// }

// extractAndConvert({ name: "Max" }, "name");

class DataStorage {
  private data: (string | number | boolean)[] = [];

  addItem(item: string | number | boolean) {
    this.data.push(item);
  }

  removeItem(item: string | number | boolean) {
    if (this.data.indexOf(item) === -1) {
      return;
    }
    this.data.splice(this.data.indexOf(item), 1);
  }

  getItems() {
    return [...this.data];
  }
}

const textStorage = new DataStorage();

textStorage.addItem("Max");
textStorage.addItem("Manu");
textStorage.addItem("Max");

console.log(textStorage.getItems());

const numberStorage = new DataStorage();

// const objStorage = new DataStorage<object>();
// objStorage.addItem({ name: "Max" });
// objStorage.addItem({ name: "Manu" });

// objStorage.removeItem({ name: "Manu" });

// console.log(objStorage.getItems());

interface CourseGoal {
  title: string;
  description: string;
  completeUntil: Date;
}

function createCourseGoal(
  title: string,
  description: string,
  date: Date
): CourseGoal {
  let courseGoal: Partial<CourseGoal> = {};
  courseGoal.title = title;
  courseGoal.description = description;
  courseGoal.completeUntil = date;
  return courseGoal as CourseGoal;
}

const names: Readonly<string[]> = ["Max", "Sports"];
