"use strict";
let userInput;
let userName;
userInput = 5;
userInput = "Max";
if (typeof userInput === "string") {
    userName = userInput;
}
// kjkjk
function genrateError(message, code) {
    throw { message: message, errorCode: code };
    //   while (true) {}
}
genrateError("An error occured!", 500);
// console.log(result);
