let userInput: unknown;
let userName: string;

userInput = 5;
userInput = "Max";
if (typeof userInput === "string") {
  userName = userInput;
}
// kjkjk
function genrateError(message: string, code: number): never {
  throw { message: message, errorCode: code };
  //   while (true) {}
}

genrateError("An error occured!", 500);
// console.log(result);
