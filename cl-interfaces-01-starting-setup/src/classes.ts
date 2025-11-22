// // Code goes here!
// abstract class Department {
//   static fiscalYear = 2020;
//   //   private name: string;
//   //   private employees: string[] = [];
//   protected employees: string[] = [];

//   constructor(protected readonly id: string, public name: string) {
//     // this.name = n;
//   }

//   static createEmployee(name: string) {
//     return { name: name };
//   }

//   abstract describe(this: Department): void;

//   addEmployee(employee: string) {
//     this.employees.push(employee);
//   }

//   printEmployeeInformation() {
//     console.log(this.employees.length);
//     console.log(this.employees);
//   }
// }

// class ITDepartment extends Department {
//   admins: string[];
//   constructor(id: string, admins: string[]) {
//     super(id, "IT");
//     this.admins = admins;
//   }

//   describe(): void {
//     console.log("IT department -ID " + this.id);
//   }
// }

// class AccountingDepartment extends Department {
//   private lastReport: string;
//   private static instance: AccountingDepartment;

//   get mostRecentReport() {
//     if (this.lastReport) {
//       return this.lastReport;
//     }

//     throw new Error("No Report found");
//   }

//   set mostRecentReport(value: string) {
//     if (!value) {
//       throw new Error("Please pass in valid value!");
//     }
//     this.addReports(value);
//   }

//   private constructor(id: string, private reports: string[]) {
//     super(id, "Accounting");
//     this.lastReport = reports[0];
//   }
//   static getInstance() {
//     if (AccountingDepartment.instance) {
//       return this.instance;
//     }
//     this.instance = new AccountingDepartment("d2", []);
//     return this.instance;
//   }

//   describe() {
//     console.log("Accounting department -ID:" + this.id);
//   }

//   addEmployee(name: string) {
//     if (name === "Max") {
//       return;
//     }
//     this.employees.push(name);
//   }

//   addReports(text: string) {
//     this.reports.push(text);
//     this.lastReport = text;
//   }

//   printReports() {
//     console.log(this.reports);
//   }
// }

// const employee1 = Department.createEmployee("Max");
// console.log(employee1, Department.fiscalYear);

// console.log(employee1);
// const it = new ITDepartment("d1", ["Max"]);

// // Math.pow();

// it.addEmployee("Max");
// it.addEmployee("Manu");

// // it.employees[2] = "Anna";

// it.describe();
// it.name = "NEW NAME";
// it.printEmployeeInformation();

// console.log(it);

// // const accounting = new AccountingDepartment("d2", []);

// const accounting = AccountingDepartment.getInstance();
// const accounting2 = AccountingDepartment.getInstance();

// console.log(accounting, accounting2);

// accounting.addReports("Initial report");
// console.log(accounting.mostRecentReport);
// accounting.describe();
// accounting.addReports("Something went wrong");

// accounting.addEmployee("Max");
// accounting.addEmployee("Manu");

// // accounting.printReports();
// // accounting.printEmployeeInformation();

// // const accountingCopy = { name: "DUMMY", describe: accounting.describe };

// // accountingCopy.describe();

// // console.log(accounting);

// interface AddFn {
//   (a: number, b: number): number;
// }

type AddFn = (a: number, b: number) => number;

let add: AddFn;

add = (n1: number, n2: number) => {
  return n1 + n2;
};

interface Named {
  readonly name?: string;
  outputName?: string;
}
interface Greetable extends Named {
  //   readonly name: string;
  //   age: number;
  greet(phrase: string): void;
}

class Person implements Greetable {
  name?: string;
  age = 30;

  constructor(n?: string) {
    if (n) {
      this.name = n;
    }
  }

  greet(phrase: string) {
    if (this.name) {
      console.log(phrase + " " + this.name);
    } else {
      console.log("Hi!");
    }
  }
}

let user1: Greetable;

user1 = new Person("Max");

user1.greet("Hi  there - I am");
console.log(user1);
