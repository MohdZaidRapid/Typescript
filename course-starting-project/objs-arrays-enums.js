"use strict";
// const person: {
//   name: string;
//   age: number;
// } = {
// const person: {
//   name: string;
//   age: number;
//   hobbies: string[];
//   role: [number, string];
// } = {
//   name: "Zaid",
//   age: 30,
//   hobbies: ["Sports", "Cooking"],
//   // role: [2, "author"],
//   role: 0,
// };
var Role;
(function (Role) {
    Role[Role["ADMIN"] = 3] = "ADMIN";
    Role[Role["READ_ONLY"] = 4] = "READ_ONLY";
    Role[Role["AUTHOR"] = 5] = "AUTHOR";
})(Role || (Role = {}));
const ADMIN = 0;
const READ_ONLY = 1;
const AUTHOR = 2;
const person = {
    name: "Zaid",
    age: 20,
    hobbies: ["Sports", "Cooking"],
    role: Role.ADMIN,
};
// person.role.push("admin");
// person.role[1] = 10;
// person.role = [0, "admin"]; //tuple fixed length
let favouriteActivities;
favouriteActivities = ["Sports"];
console.log(person.name);
for (const hobby of person.hobbies) {
    console.log(hobby.toUpperCase());
    // console.log(hobby.map());  //// ERROR
}
if (person.role === Role.ADMIN) {
    console.log("is admin only");
}
