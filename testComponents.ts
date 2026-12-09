import { reverseString } from "./src/components/reverseStringComponet.ts";
import { checkForDuplicates } from "./src/components/chectDuplicateChars.ts";
import { duplicateOf } from "./src/components/chectDuplicateChars.ts";

const mystring = "The name of man";
const result = reverseString(mystring);
console.log(result);
const result2 = checkForDuplicates(mystring);
console.log(result2);

const count = duplicateOf(mystring);
console.log("The total no of duplicates is ", count)