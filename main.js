import { HashMap } from "./hashmap.js";
import { LinkedList } from "./linked-list.js";

const test = new HashMap();

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

// overwriting with no change on capacity
console.log(test.length());
test.set("lion", "golden");
console.log(test.length());
console.log(test.get("lion"));

// trigger growth functionality
test.set("moon", "silver");
console.log(test.length());

// test methods after growing
console.log(test.get("elephant"));
console.log(test.has("kite"));
console.log(test.keys());
console.log(test.values());
console.log(test.remove("lion"));
console.log(test.entries());
console.log(test.length());
