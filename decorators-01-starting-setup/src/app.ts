// function Logger(logString: string) {
//   console.log("LOGGER factory");

//   return function (constructor: Function) {
//     console.log(logString);
//     console.log(constructor);
//   };
// }

// function WithTemplate(template: string, hookId: string) {
//   console.log("LOGGER factory template");
//   return function <T extends { new (...args: any[]): { name: string } }>(
//     originalConstructor: T
//   ) {
//     return class extends originalConstructor {
//       constructor(..._: any[]) {
//         super();
//         console.log("Rendering template");
//         const hookEl = document.getElementById(hookId);
//         if (hookEl) {
//           hookEl.innerHTML = template;
//           hookEl.querySelector("h1")!.textContent = this.name;
//         }
//       }
//     };
//   };
// }

// @Logger("LOGGING - PERSON")
// @WithTemplate("<h1>My Person Object </h1>", "app")
// class Person {
//   name = "Max";

//   constructor() {
//     console.log("Creating person object....");
//   }
// }

// const pers = new Person();
// console.log(pers);

// function Log(target: any, propertyName: string) {
//   console.log("Property Decorator!");
//   console.log(target, propertyName);
// }

// function Log2(target: any, name: string, description: PropertyDescriptor) {
//   console.log("Access decorator");
//   console.log(target);
//   console.log(name);
//   console.log(description);
// }

// function Log4(target: any, name: string | Symbol, position: number) {
//   console.log("Parameter Decorator");
//   console.log(target);
//   console.log(name);
//   console.log(position);
// }

// function Log3(
//   target: any,
//   name: string | Symbol,
//   description: PropertyDescriptor
// ) {
//   console.log("Method decorator");
//   console.log(target);
//   console.log(name);
//   console.log(description);
// }

// class Product {
//   @Log
//   title: string;
//   private _price: number;

//   @Log2
//   set price(val: number) {
//     if (val > 0) {
//       this._price = val;
//     } else {
//       throw new Error("Invalid price - should be positive");
//     }
//   }

//   constructor(t: string, p: number) {
//     this.title = t;
//     this._price = p;
//   }
//   @Log3
//   getPRiceWithTax(tax: number) {
//     return this._price * (1 + tax);
//   }
// }

// const p1 = new Product("Book", 19);
// const p2 = new Product("Book 2", 29);

// function Autobind(
//   target: any,
//   methodName: string | Symbol,
//   descriptor: PropertyDescriptor
// ) {
//   const originalMehod = descriptor.value;
//   console.log("deszriptooe", originalMehod);
//   const adjdescriptor: PropertyDescriptor = {
//     configurable: true,
//     enumerable: false,
//     get() {
//       const boundFn = originalMehod.bind(this);
//       console.log("skdksjk", originalMehod);
//       return boundFn;
//     },
//   };
//   return adjdescriptor;
// }

// class Printer {
//   message = "This works!";
//   @Autobind
//   showMessage() {
//     console.log(this.message);
//   }
// }

// const p = new Printer();
// console.log(p);

// const button = document.querySelector("button")!;
// button.addEventListener("click", p.showMessage);

interface ValidateConfig {
  [property: string]: {
    [validateProp: string]: string[];
  };
}

const registeredValidators: ValidateConfig = {};

function Required(target: any, propName: string) {
  
  registeredValidators[target.constructor.name] = {
    ...registeredValidators[target.constructor.name],
    [propName]: ["required"],
  };
}

// function Required() {}

function PositiveNumber(target: any, propName: string) {
  registeredValidators[target.constructor.name] = {
    ...registeredValidators[target.constructor.name],
    [propName]: ["positive"],
  };
}

function validate(obj: any) {
  const objValidatorsCongif = registeredValidators[obj.constructor.name];
  if (!objValidatorsCongif) {
    return true;
  }
  let isValid = true;
  for (const prop in objValidatorsCongif) {
    for (const validator of objValidatorsCongif[prop]) {
      switch (validator) {
        case "required":
          isValid = isValid && !!obj[prop];
          break;
        case "positive":
          isValid = isValid && obj[prop] > 0;
          break;
      }
    }
  }
  return isValid;
}

class Course {
  @Required
  title: string;
  @PositiveNumber
  price: number;

  constructor(t: string, p: number) {
    this.title = t;
    this.price = p;
  }
}

const courseForm = document.querySelector("form")!;
courseForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const titleEl = document.getElementById("title") as HTMLInputElement;
  const priceEl = document.getElementById("price") as HTMLInputElement;

  const title = titleEl.value;
  const price = +priceEl.value;

  if (title.trim().length) {
  }

  const createdCourse = new Course(title, price);

  if (!validate(createdCourse)) {
    alert("Invalid input,please try again!");
    return;
  }
  console.log(createdCourse);
});
