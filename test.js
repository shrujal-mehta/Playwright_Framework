import { sayBye, sayHello } from "./test2.js";
import { Demo } from "./Demo.js";

console.log("test");
let name= "Shrujal";
console.log(name);

const url = "www.google.com"
console.log(url);

name = "Kevin";
console.log(name);

// url = "www.facebook.com";
// console.log(url);
const obj = new Demo();
sayBye();
sayHello();
obj.login();